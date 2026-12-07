# Boran Compliance MCP Protocol Specification (v1.2.0)

- **Endpoint**: `https://www.szboran.cn/mcp`
- **Transport**: Streamable HTTP (JSON-RPC 2.0) · MCP Protocol `2025-03-26` · Zero-dependency stdio bridge (`bin/cli.mjs`)
- **Authentication**: None (public read-only, CORS `*`)
- **Official MCP Registry ID**: `io.github.szboran-consulting/boran-compliance-mcp`
- **Web Protocol Spec & Benchmark**: https://www.szboran.cn/en/tools/benchmark/

## Normative References
- `CELEX:32023R1542` — Regulation (EU) 2023/1542 Article 77 & Annex XIII (EU Digital Battery Passport, mandatory Feb 18, 2027)
- `CELEX:32023R0988` — Regulation (EU) 2023/988 Article 9 & Article 16(3) (EU General Product Safety Regulation)
- `DIN DKE SPEC 99100` & `CEN-CENELEC JTC 24` (`EN 18216–EN 18223`)
- `ISO/IEC 15459` & `ISO/IEC 18004` / GS1 Digital Link
- `37 CFR 2.11` (USPTO non-US domiciled applicant counsel requirement)

## Privacy & Statelessness Contract
- Zero persistent storage of user-submitted VAT numbers, EORI numbers, or SKU parameters.
- `verify_france_company_siren` enforces a strict GDPR projection stripping all natural-person officer (`dirigeants`) fields.
- Every tool and resource response embeds `legalDisclaimer`.

## Reproducible Benchmark
Run all 28 verification vectors against the live production endpoint:

```bash
node benchmark/run.mjs
```
