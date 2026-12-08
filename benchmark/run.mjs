import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ENDPOINT = process.env.BORAN_MCP_URL || 'https://www.szboran.cn/mcp';

async function rpc(method, params) {
  const t0 = performance.now();
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: Math.floor(Math.random() * 1e6), method, ...(params ? { params } : {}) }),
  });
  const ms = Math.round(performance.now() - t0);
  const json = await res.json();
  let parsed = json.result;
  if (parsed?.content?.[0]?.text) {
    try { parsed = JSON.parse(parsed.content[0].text); } catch {}
  }
  return { status: res.status, ms, raw: json, data: parsed };
}

function pct(arr, p) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))] || 0;
}

const results = {
  benchmarkName: 'Boran EU & Global Compliance MCP Reproducible Benchmark',
  version: '1.0.0',
  runAt: new Date().toISOString(),
  endpoint: ENDPOINT,
  protocolVersion: '2025-03-26',
  suites: {},
};

// Suite A: 12 EU Battery Passport 2027 deterministic scope vectors (Regulation (EU) 2023/1542 Art. 77)
const batteryVectors = [
  { id: 'BP-01', args: { category: 'ev', capacityKwh: 75 }, expectRequired: true },
  { id: 'BP-02', args: { category: 'lmt_ebike', capacityKwh: 0.5 }, expectRequired: true },
  { id: 'BP-03', args: { category: 'lmt_ebike', capacityKwh: 0.72 }, expectRequired: true },
  { id: 'BP-04', args: { category: 'lmt_escooter', capacityKwh: 0.36 }, expectRequired: true },
  { id: 'BP-05', args: { category: 'industrial_gt_2kwh', capacityKwh: 2.5 }, expectRequired: true },
  { id: 'BP-06', args: { category: 'industrial_gt_2kwh', capacityKwh: 5.12 }, expectRequired: true },
  { id: 'BP-07', args: { category: 'industrial_gt_2kwh', capacityKwh: 10.24 }, expectRequired: true },
  { id: 'BP-08', args: { category: 'industrial_lte_2kwh', capacityKwh: 1.5 }, expectRequired: false },
  { id: 'BP-09', args: { category: 'industrial_lte_2kwh', capacityKwh: 2.0 }, expectRequired: false },
  { id: 'BP-10', args: { category: 'portable', capacityKwh: 0.1 }, expectRequired: false },
  { id: 'BP-11', args: { category: 'portable', capacityKwh: 0.05 }, expectRequired: false },
  { id: 'BP-12', args: { category: 'sli', capacityKwh: 0.8 }, expectRequired: false },
];

const suiteA = [];
for (const v of batteryVectors) {
  const r = await rpc('tools/call', { name: 'check_eu_battery_passport_2027', arguments: v.args });
  const actual = Boolean(r.data?.batteryPassportMandatory ?? r.data?.mandatory ?? r.data?.passportRequired);
  suiteA.push({ id: v.id, expected: v.expectRequired, actual, pass: actual === v.expectRequired, ms: r.ms });
}
results.suites.batteryPassport2027 = {
  total: suiteA.length,
  passed: suiteA.filter((x) => x.pass).length,
  p50Ms: pct(suiteA.map((x) => x.ms), 50),
  p95Ms: pct(suiteA.map((x) => x.ms), 95),
  cases: suiteA,
};

// Suite B: 10 Deterministic Tax, EPR Format, GPSR Label, Error Diagnosis & Nice Class vectors
const detVectors = [
  { id: 'TAX-DE', tool: 'calculate_crossborder_vat', args: { countryCode: 'DE', amount: 119, mode: 'gross_to_net' }, check: (d) => Math.abs(Number(d?.netAmount ?? d?.net) - 100) < 0.05 },
  { id: 'TAX-FR', tool: 'calculate_crossborder_vat', args: { countryCode: 'FR', amount: 120, mode: 'gross_to_net' }, check: (d) => Math.abs(Number(d?.netAmount ?? d?.net) - 100) < 0.05 },
  { id: 'TAX-UK', tool: 'calculate_crossborder_vat', args: { countryCode: 'UK', amount: 100, mode: 'net_to_gross' }, check: (d) => Math.abs(Number(d?.grossAmount ?? d?.gross) - 120) < 0.05 },
  { id: 'EPR-LUCID-OK', tool: 'lookup_eu_epr', args: { registry: 'de-lucid', term: 'DE1234567890123' }, check: (d) => d?.formatValid === true },
  { id: 'EPR-LUCID-BAD', tool: 'lookup_eu_epr', args: { registry: 'de-lucid', term: 'DE12345' }, check: (d) => d?.formatValid === false },
  { id: 'EPR-EAR-OK', tool: 'lookup_eu_epr', args: { registry: 'de-ear', term: 'DE12345678' }, check: (d) => d?.formatValid === true },
  { id: 'GPSR-GAP', tool: 'generate_gpsr_label_spec', args: { productName: 'Portable LED Fan', isElectronic: true, hasBattery: true, languages: ['EN', 'DE', 'FR'] }, check: (d) => Array.isArray(d?.complianceGapsDetected) && d.complianceGapsDetected.length >= 2 },
  { id: 'ERR-VIES', tool: 'diagnose_marketplace_compliance_error', args: { errorText: 'VIES MS_UNAVAILABLE', marketplace: 'Amazon DE' }, check: (d) => JSON.stringify(d).toLowerCase().includes('vies') },
  { id: 'NICE-ESS', tool: 'suggest_trademark_nice_classes', args: { productDescription: 'portable solar power station 2kWh' }, check: (d) => JSON.stringify(d).includes('Class 9') },
  { id: 'NICE-EBIKE', tool: 'suggest_trademark_nice_classes', args: { productDescription: 'electric bike 720Wh' }, check: (d) => JSON.stringify(d).includes('Class 12') },
];

const suiteB = [];
for (const v of detVectors) {
  const r = await rpc('tools/call', { name: v.tool, arguments: v.args });
  suiteB.push({ id: v.id, tool: v.tool, pass: Boolean(v.check(r.data)), hasDisclaimer: Boolean(r.data?.legalDisclaimer), ms: r.ms });
}
results.suites.deterministicCompliance = {
  total: suiteB.length,
  passed: suiteB.filter((x) => x.pass).length,
  disclaimerCoverage: `${suiteB.filter((x) => x.hasDisclaimer).length}/${suiteB.length}`,
  p50Ms: pct(suiteB.map((x) => x.ms), 50),
  p95Ms: pct(suiteB.map((x) => x.ms), 95),
  cases: suiteB,
};

// Suite C: 6 Protocol Discovery & Live Official Upstream API probes
const protoProbes = [
  { id: 'MCP-INIT', method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'boran-bench', version: '1.0' } }, check: (r) => r.status === 200 && Boolean(r.raw?.result?.serverInfo?.version) },
  { id: 'MCP-TOOLS', method: 'tools/list', check: (r) => Array.isArray(r.raw?.result?.tools) && r.raw.result.tools.length === 13 },
  { id: 'MCP-RES', method: 'resources/list', check: (r) => Array.isArray(r.raw?.result?.resources) && r.raw.result.resources.length === 4 },
  { id: 'MCP-PRM', method: 'prompts/list', check: (r) => Array.isArray(r.raw?.result?.prompts) && r.raw.result.prompts.length === 3 },
  { id: 'LIVE-VIES', method: 'tools/call', params: { name: 'verify_eu_vat', arguments: { countryCode: 'DE', vatNumber: '811115368' } }, check: (r) => r.status === 200 && Boolean(r.data?.legalDisclaimer) },
  { id: 'LIVE-ADEME', method: 'tools/call', params: { name: 'lookup_eu_epr', arguments: { registry: 'fr', term: 'FR427690_14IQYP' } }, check: (r) => r.status === 200 && Boolean(r.data?.legalDisclaimer) },
];

const suiteC = [];
for (const p of protoProbes) {
  const r = await rpc(p.method, p.params);
  suiteC.push({ id: p.id, status: r.status, pass: Boolean(p.check(r)), ms: r.ms });
}
results.suites.protocolAndLiveEdge = {
  total: suiteC.length,
  passed: suiteC.filter((x) => x.pass).length,
  p50Ms: pct(suiteC.map((x) => x.ms), 50),
  p95Ms: pct(suiteC.map((x) => x.ms), 95),
  cases: suiteC,
};

const outDir = join(tmpdir(), 'boran-bench');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'results-latest.json'), JSON.stringify(results, null, 2));
console.log(JSON.stringify({
  suiteA: { passed: results.suites.batteryPassport2027.passed, total: results.suites.batteryPassport2027.total, p50Ms: results.suites.batteryPassport2027.p50Ms, p95Ms: results.suites.batteryPassport2027.p95Ms },
  suiteB: { passed: results.suites.deterministicCompliance.passed, total: results.suites.deterministicCompliance.total, disclaimerCoverage: results.suites.deterministicCompliance.disclaimerCoverage, p50Ms: results.suites.deterministicCompliance.p50Ms, p95Ms: results.suites.deterministicCompliance.p95Ms },
  suiteC: { passed: results.suites.protocolAndLiveEdge.passed, total: results.suites.protocolAndLiveEdge.total, p50Ms: results.suites.protocolAndLiveEdge.p50Ms, p95Ms: results.suites.protocolAndLiveEdge.p95Ms },
}, null, 2));

const allPassed =
  results.suites.batteryPassport2027.passed === results.suites.batteryPassport2027.total &&
  results.suites.deterministicCompliance.passed === results.suites.deterministicCompliance.total &&
  results.suites.protocolAndLiveEdge.passed === results.suites.protocolAndLiveEdge.total;
if (!allPassed) process.exit(1);
