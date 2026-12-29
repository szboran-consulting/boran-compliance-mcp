# Boran EU & Global E-Commerce Compliance MCP Server

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24939955.svg)](https://doi.org/10.5281/zenodo.24939955)
[![Listed in Awesome MCP Servers](https://sagargupta.online/awesome-mcp-servers/badge.svg)](https://github.com/Sagargupta16/awesome-mcp-servers)

[![MCP Protocol](https://img.shields.io/badge/MCP-2025--03--26-blue)](https://www.szboran.cn/en/tools/mcp/)
[![Endpoint](https://img.shields.io/badge/Streamable%20HTTP-Live-brightgreen)](https://www.szboran.cn/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![MCP Benchmark CI](https://github.com/szboran-consulting/boran-compliance-mcp/actions/workflows/benchmark-ci.yml/badge.svg)](https://github.com/szboran-consulting/boran-compliance-mcp/actions/workflows/benchmark-ci.yml)
[![Protocol Spec & Benchmark](https://img.shields.io/badge/Conformance-28%2F28%20PASS-success)](https://www.szboran.cn/en/tools/benchmark/)

Public, zero-auth, stateless **Model Context Protocol (MCP)** server by [Boran Consulting](https://www.szboran.cn/en/) exposing **13 compliance tools**, **4 structured regulatory resources**, and **3 compliance audit prompts** for Amazon EU/UK, Temu, TikTok Shop, OTTO, Cdiscount, and European hardware exporters.

- **Remote Streamable HTTP Endpoint**: `https://www.szboran.cn/mcp`
- **MCP Discovery & Official Registry Manifests**: [`/server.json`](https://www.szboran.cn/server.json) · [`/.well-known/mcp.json`](https://www.szboran.cn/.well-known/mcp.json) · [`/llms.txt`](https://www.szboran.cn/llms.txt)
- **Interactive Web Workbench & Playground**: [English MCP Docs](https://www.szboran.cn/en/tools/mcp/) · [中文接入页](https://www.szboran.cn/tools/mcp/) · [Deutsch](https://www.szboran.cn/de/tools/mcp/) · [Français](https://www.szboran.cn/fr/tools/mcp/)

---


## Glama MCP Server Directory

[![Boran Compliance MCP Server](https://glama.ai/mcp/servers/szboran-consulting/boran-compliance-mcp/badge)](https://glama.ai/mcp/servers/szboran-consulting/boran-compliance-mcp)

View our official listing on [Glama MCP Servers](https://glama.ai/mcp/servers/szboran-consulting/boran-compliance-mcp), where you can:

- Browse all 13 compliance tools, 4 JSON datasets, and 3 audit prompts and inspect the quality score
- Test the server online before installing using [MCP Inspector](https://glama.ai/mcp/inspector)

## Quick Connect

### Option 1: Remote Streamable HTTP (Recommended — Zero Install)

**Cursor / Antigravity / Windsurf / WorkBuddy (`mcp.json`)**:
```json
{
  "mcpServers": {
    "boran-compliance": {
      "url": "https://www.szboran.cn/mcp"
    }
  }
}
```

**Claude Code CLI**:
```bash
claude mcp add --transport http boran-compliance https://www.szboran.cn/mcp
```

### Option 2: Local `npx` Stdio Bridge (Claude Desktop & Stdio Clients)

```json
{
  "mcpServers": {
    "boran-compliance": {
      "command": "npx",
      "args": ["-y", "github:szboran-consulting/boran-compliance-mcp"]
    }
  }
}
```

---

## 13 Available MCP Tools

| Tool Name | Live / Authoritative Source | Interactive Web Equivalent |
|---|---|---|
| `verify_eu_vat` | Live European Commission **VIES** (EU 27 & XI) + UK GB Mod-97 | [EU VIES & UK VAT Checker](https://www.szboran.cn/en/tools/vat-check/) |
| `verify_eori` | Live **EU Customs EOS** & **UK HMRC** (1–5 batch) | [EU & UK EORI Validator](https://www.szboran.cn/en/tools/eori-check/) |
| `lookup_eu_epr` | Live **France ADEME SYDEREP** (310k+ IDUs) + Germany LUCID/EAR | [France ADEME & Germany EPR Checker](https://www.szboran.cn/en/tools/epr-check/) |
| `verify_france_company_siren` | Live **French Gov Open API** (`recherche-entreprises.api.gouv.fr`, GDPR PII-stripped) | [France Company Formation](https://www.szboran.cn/en/company/fr/) |
| `check_uk_cds_pva` | Live UK HMRC GB EORI + UK VAT alignment + 6-mo MPIVS | [UK CDS & PVA Readiness Checker](https://www.szboran.cn/en/tools/cds-check/) |
| `calculate_crossborder_vat` | 16-country VAT/JCT/GST standard rates + 8-country EU comparison | [16-Country VAT Calculator](https://www.szboran.cn/en/tools/vat-calculator/) |
| `check_eu_battery_passport_2027` | **Regulation (EU) 2023/1542** Art. 77 · DIN DKE SPEC 99100 · JTC 24 | [EU Battery Passport 2027 Checker](https://www.szboran.cn/en/battery-passport-checker/) |
| `check_eu_vat_epr_matrix` | 16 VAT + 25 EU EPR markets (rates, cycles, timelines) | [EU 25-Country VAT & EPR Checklist](https://www.szboran.cn/en/eu-vat-epr-checker/) |
| `check_gpsr_certifications` | **EU GPSR (EU) 2023/988**, UK RP, US Agent, Japan METI/PSE | [EU GPSR & Certification Checker](https://www.szboran.cn/en/tools/gpsr-cert-checker/) |
| `generate_gpsr_label_spec` | **EU GPSR Art. 9 & Art. 16(3)** multilingual packaging label builder | [EU GPSR Label Preview](https://www.szboran.cn/en/tools/gpsr-cert-checker/) |
| `diagnose_marketplace_compliance_error` | Amazon EU/UK, Temu, OTTO & Cdiscount rejection triage | [All 12 Compliance Tools](https://www.szboran.cn/en/tools/) |
| `suggest_trademark_nice_classes` | Nice Classification 1–45 + EUIPO/UKIPO/USPTO timelines | [Global Trademark Lookup](https://www.szboran.cn/en/tools/ip-lookup/) |
| `lookup_ip_company_marketplace` | 195-country trademarks, 8 patent offices, 13 company hubs, 15 EU marketplaces | [Company Matcher](https://www.szboran.cn/en/overseas-company-matcher/) · [Marketplaces](https://www.szboran.cn/en/tools/platform-checker/) |

## 4 MCP Resources & 3 Audit Prompts

- **Resources**: `boran://vat-16-countries`, `boran://epr-25-countries`, `boran://battery-passport-2027`, `boran://overseas-companies-13`
- **Prompts**: `amazon_eu_compliance_audit`, `eu_battery_passport_2027_assessment`, `france_company_setup_plan`

## Privacy & Legal Disclaimer

- **Stateless & GDPR-Safe**: The `/mcp` endpoint is completely stateless, logs zero user queries, and intentionally strips natural-person officer/director PII from open French corporate registry responses.
- **Informational Reference Only**: All tool responses and reference timelines are informational compliance aids and do not constitute formal legal, tax, or licensed attorney/CPA advice. All registrations, filings, and labeling remain subject to official government and marketplace review.

---

Maintained by [Boran Consulting](https://www.szboran.cn/en/) (Shenzhen · London · Paris) · [All 12 Compliance Tools](https://www.szboran.cn/en/tools/)

## Usage Tutorial & Ready-to-Copy Prompts

Full bilingual quickstart tutorial & live browser playground:
- **English Tutorial & Playground**: https://www.szboran.cn/en/tools/mcp/
- **中文使用教程与在线调试台**: https://www.szboran.cn/tools/mcp/

### 3-Minute Setup by Client
1. **Claude.ai / Claude Desktop**: `Settings → Connectors → Add custom connector` → URL `https://www.szboran.cn/mcp` (Auth: `None`).
2. **Cursor / Antigravity / Windsurf**: Add `{"mcpServers":{"boran-compliance":{"url":"https://www.szboran.cn/mcp"}}}` to `mcp.json` and reload.
3. **Claude Code CLI**: Run `claude mcp add --transport http boran-compliance https://www.szboran.cn/mcp`.
4. **Local Stdio Bridge**: `npx -y github:szboran-consulting/boran-compliance-mcp` (Node.js >= 18, zero dependencies).

### 4 Ready-to-Copy Prompts
- **VAT + EORI Pre-Shipment**: *"Verify EU VAT DE811115368 and Polish EORI PL526025027400000 live, and explain how to handle hidden German VIES trader names."*
- **2027 EU Battery Passport**: *"We export 2.5 kWh balcony solar ESS and 720 Wh e-bikes to Germany and France. Assess our Feb 18, 2027 EU Battery Passport scope, DIN DKE SPEC 99100 fields, and separate national Battery EPR obligations."*
- **France EPR + EU GPSR Label**: *"Look up France ADEME IDU FR427690_14IQYP live, and draft an EU GPSR packaging compliance label spec with EN/DE/FR safety warnings for a battery-powered portable fan."*
- **Marketplace Rejection + Trademark**: *"Amazon DE flagged VIES MS_UNAVAILABLE and a missing LUCID packaging number, and we also plan EUIPO/USPTO trademark filings for a portable power station. Diagnose the rejection and recommend Nice classes."*

---

## 中文简介（中国跨境电商卖家 · 欧盟/英国/美国/日本合规 MCP）

**柏然咨询跨境电商合规 MCP Server（`https://www.szboran.cn/mcp`）** 面向亚马逊欧洲站/英国站/美国站、Temu、TikTok Shop、速卖通、OTTO、Cdiscount 与中国硬件出口商，提供 **免注册、免 API Key** 的远程 Streamable HTTP MCP 接口（支持 **Claude、Cursor、Antigravity、Windsurf、腾讯 WorkBuddy、魔搭 ModelScope** 等主流客户端，亦可在官网每页一键带上下文问 **豆包 / WorkBuddy**）：

- **欧盟 VAT VIES 免费实时核验**（`verify_eu_vat`）：直连欧盟委员会 VIES 实时查 EU 27 + 北爱尔兰 XI 税号 + 英国 GB 格式校验
- **欧盟海关 EOS & 英国 HMRC EORI 批量免费查询**（`verify_eori`）：单次批量核验 1–5 个 EORI 清关编号
- **德国 EPR LUCID / Stiftung EAR & 法国 ADEME SYDEREP IDU 实时检索**（`lookup_eu_epr`）：直连 31 万+ 法国 ADEME 生产者数据库 + 德国包装法/WEEE 格式核验
- **2027 欧盟电池护照（(EU) 2023/1542 第 77 条）判定**（`check_eu_battery_passport_2027`）：精准区分 EV、LMT 电动自行车/滑板车、>2 kWh 阳台储能电池护照义务与各国电池法 EPR
- **法国公司 SIREN 工商公开查验（GDPR 脱敏）**（`verify_france_company_siren`）、**欧盟 GPSR 5 语包装标签生成**（`generate_gpsr_label_spec`）、**16 国 VAT 算税**、**195 国国际商标尼斯分类**与 **13 地海外公司（含美国 50 州 / 法国 SAS·SARL / 德国 GmbH / 英国公司）选型查询**

- 中文 MCP 产品主页与 3 分钟教程：https://www.szboran.cn/tools/mcp/
- 协议规范、28 向量基准测试与永久 DOI：https://www.szboran.cn/tools/benchmark/
- 魔搭 ModelScope MCP 广场：https://www.modelscope.cn/mcp/servers/junyu14/boran-compliance-mcp
- LobeHub MCP：https://lobehub.com/mcp/szboran-consulting-boran-compliance-mcp
- 精选中文跨境合规实操指南（[全站知识索引 `llms.txt`](https://www.szboran.cn/llms.txt)）：
  - [EN · Amazon Account Health Rating (AHR) Maintenance Guide](https://www.szboran.cn/en/guide/amazon-account-health-rating-ahr-compliance-maintenance-guide/)
  - [EN · GPSR Authorized Representative Agreement Review](https://www.szboran.cn/en/guide/eu-gpsr-authorized-rep-agreement-clause-review-guide/)
  - [EN · CE Notified Body NANDO Certificate Verification](https://www.szboran.cn/en/guide/eu-ce-notified-body-nando-verification-guide/)
  - [DE · Amazon Account Health Rating (AHR) Leitfaden](https://www.szboran.cn/de/guide/amazon-account-health-rating-ahr-compliance-maintenance-guide/)
  - [DE · GPSR-Bevollmächtigtenvertrag prüfen](https://www.szboran.cn/de/guide/eu-gpsr-authorized-rep-agreement-clause-review-guide/)
  - [DE · CE-Notified-Body in NANDO prüfen](https://www.szboran.cn/de/guide/eu-ce-notified-body-nando-verification-guide/)
  - [FR · Guide Amazon Account Health Rating (AHR)](https://www.szboran.cn/fr/guide/amazon-account-health-rating-ahr-compliance-maintenance-guide/)
  - [FR · Guide contrat représentant GPSR](https://www.szboran.cn/fr/guide/eu-gpsr-authorized-rep-agreement-clause-review-guide/)
  - [FR · Vérifier un organisme notifié NANDO](https://www.szboran.cn/fr/guide/eu-ce-notified-body-nando-verification-guide/)
  - [DE · EU-Batteriepass: Balkonkraftwerk und Heimspeicher](https://www.szboran.cn/de/guide/eu-battery-passport-balcony-solar-home-ess-scope-boundary-guide/)
  - [DE · US-Gesellschaft Jahrespflichten: 5472, BOI, Franchise](https://www.szboran.cn/de/guide/us-company-annual-compliance-5472-boi-franchise-tax-pitfalls-guide/)
  - [DE · Deutschland EPR-Trio: LUCID, WEEE (EAR) und BattG](https://www.szboran.cn/de/guide/germany-lucid-ear-battg-bundle-scope-boundary-guide/)
  - [FR · Passeport batterie UE : solaire balcon et ESS](https://www.szboran.cn/fr/guide/eu-battery-passport-balcony-solar-home-ess-scope-boundary-guide/)
  - [FR · Conformité annuelle société US : 5472 et BOI](https://www.szboran.cn/fr/guide/us-company-annual-compliance-5472-boi-franchise-tax-pitfalls-guide/)
  - [FR · Trio REP Allemagne : LUCID, WEEE et BattG](https://www.szboran.cn/fr/guide/germany-lucid-ear-battg-bundle-scope-boundary-guide/)
  - [DE · Tschechien, Schweden, Irland: USt-Prüfschreiben](https://www.szboran.cn/de/guide/czech-sweden-ireland-vat-audit-letter-response-guide/)
  - [DE · Deutschland LUCID-Mengenmeldung: Jahresmengen](https://www.szboran.cn/de/guide/germany-lucid-annual-volume-report-deviation-fix-guide/)
  - [DE · Frankreich REP: mehrere IDU (UIN) parallel führen](https://www.szboran.cn/de/guide/france-epr-multi-category-idu-consolidated-filing-guide/)
  - [DE · Amazon Pan-EU FBA: 7-Länder USt- und EPR-Liste](https://www.szboran.cn/de/guide/amazon-pan-eu-fba-7-country-vat-epr-launch-checklist-guide/)
  - [DE · EU-Batteriepass 2027: Geltungsbereich und Liste](https://www.szboran.cn/de/guide/eu-battery-passport-2027/)
  - [DE · EU-Batteriekennzeichnung: 24 Sprachen und QR 2027](https://www.szboran.cn/de/guide/eu-battery-passport-language-24-official-eu-matrix/)
  - [DE · 2026–2027 EU-Knoten: PPWR und Batteriepass](https://www.szboran.cn/de/guide/eu-2026-2027-ppwr-battery-passport-regulatory-deadlines/)
  - [DE · Notbeleuchtung und Rauchmelder: Batterie und CPR](https://www.szboran.cn/de/guide/emergency-exit-sign-fire-alarm-backup-battery-eu/)
  - [DE · EU-Batteriepass 2 kWh: Nennenergie und Linie](https://www.szboran.cn/de/guide/eu-battery-passport-2kwh-capacity-calculation-method/)
  - [DE · GS1 Digital Link QR für den Batteriepass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-gs1-digital-link-uri-qr-spec/)
  - [DE · EU-Batteriepass 2026 Q4: Bereitschaftsliste](https://www.szboran.cn/de/guide/eu-battery-passport-2026-q4-readiness-audit-checklist/)
  - [DE · EU-Batteriepass: Zelle, Modul oder Pack](https://www.szboran.cn/de/guide/eu-battery-passport-cell-vs-module-vs-pack-granularity/)
  - [DE · CE und durchgestrichene Tonne auf der Batterie](https://www.szboran.cn/de/guide/eu-battery-passport-ce-marking-crossed-out-bin-label/)
  - [DE · CO2-Bilanz Artikel 7: EV, LMT, Industrie](https://www.szboran.cn/de/guide/eu-battery-passport-carbon-footprint-ev-vs-lmt-vs-ind/)
  - [DE · EN 50604-1 für LMT-Batterien und Pass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-en-50604-lmt-ebike-battery-spec/)
  - [DE · Artikel 43: FBA und Unionslager](https://www.szboran.cn/de/guide/eu-battery-passport-fulfilment-service-provider-fba/)
  - [DE · CO2-Bilanz: LCA und Stückliste](https://www.szboran.cn/de/guide/eu-battery-passport-carbon-footprint-lca-bill-of-materials/)
  - [DE · Primärdaten gegen PEF in der CO2-Bilanz](https://www.szboran.cn/de/guide/eu-battery-passport-carbon-footprint-primary-vs-secondary/)
  - [DE · Leistungsklasse A bis E und Höchstwert](https://www.szboran.cn/de/guide/eu-battery-passport-carbon-performance-class-thresholds/)
  - [DE · Artikel 11: Schrauben und Klebstoff 2027](https://www.szboran.cn/de/guide/eu-battery-passport-article-11-fastener-adhesive-rules/)
  - [DE · Artikel 11: Feuchte und (EU) 2026/1770](https://www.szboran.cn/de/guide/eu-battery-passport-article-11-waterproof-ip-exemption/)
  - [DE · Sorgfalt: Kobalt, Lithium, Nickel, Graphit](https://www.szboran.cn/de/guide/eu-battery-passport-due-diligence-cobalt-lithium-nickel/)
  - [DE · Anhang XIII: öffentliche Schicht ohne Login](https://www.szboran.cn/de/guide/eu-battery-passport-annex-xiii-full-field-mapping-1/)
  - [DE · Artikel 14: BMS SoH und SoCE](https://www.szboran.cn/de/guide/eu-battery-passport-bms-soh-soce-dynamic-data-sync/)
  - [DE · EU-DoC Anhang IX für Batterien](https://www.szboran.cn/de/guide/eu-battery-passport-eu-doc-declaration-of-conformity/)
  - [DE · Anhang XIII: Stufen 2 bis 4 und Geheimnis](https://www.szboran.cn/de/guide/eu-battery-passport-annex-xiii-full-field-mapping-2/)
  - [DE · Pass-UID: GTIN, SGTIN, ISO/IEC 15459](https://www.szboran.cn/de/guide/eu-battery-passport-gs1-gtin-sgtin-uid-encoding/)
  - [DE · Anhang I, REACH und RoHS nicht mischen](https://www.szboran.cn/de/guide/eu-battery-passport-hazardous-substances-reach-rohs-link/)
  - [DE · Anhang XIII API: drei Stufen, RBAC](https://www.szboran.cn/de/guide/eu-battery-passport-annex-xiii-three-tier-rbac-api/)
  - [DE · BMS-API: SoH nur-lesen](https://www.szboran.cn/de/guide/eu-battery-passport-bms-read-only-api-security-spec/)
  - [DE · Pass-Backup: zehn Jahre, eigene Domain](https://www.szboran.cn/de/guide/eu-battery-passport-backup-copy-10-year-survival-rule/)
  - [DE · 2027 sechs Säulen: Klasse, QR, BMS, EPR](https://www.szboran.cn/de/guide/eu-battery-passport-2027-readiness-scorecard-guide/)
  - [DE · IATA SoC-Deckel 30 Prozent und Batteriepass](https://www.szboran.cn/de/guide/eu-battery-passport-air-freight-30-percent-soc-iata/)
  - [DE · Amazon-Portal: acht Märkte Batterie-EPR](https://www.szboran.cn/de/guide/eu-battery-passport-amazon-eu-compliance-portal-upload/)
  - [DE · DPP-Register nach (EU) 2026/1778: Zuständigkeit und Zoll](https://www.szboran.cn/de/guide/eu-battery-passport-dpp-registry-impl-reg-2026-1778-guide/)
  - [DE · Harmonisierte Normen nach (EU) 2026/1736: QR und Kennung](https://www.szboran.cn/de/guide/eu-battery-passport-harmonised-standards-impl-dec-2026-1736-guide/)
  - [DE · Batterie-Sorgfaltspflicht nach (EU) 2025/1561: 18. August 2027](https://www.szboran.cn/de/guide/eu-battery-passport-due-diligence-date-change-2025-1561-guide/)
  - [DE · QR 2027: alle Klassen, drei Scan-Ziele](https://www.szboran.cn/de/guide/eu-battery-qr-code-2027/)
  - [DE · eIDAS-Siegel am Batteriepass: QTSP und EUTL](https://www.szboran.cn/de/guide/eu-battery-passport-eidas-qualified-electronic-seal/)
  - [DE · DPP-Registerkennung und Zoll: CSW-CERTEX](https://www.szboran.cn/de/guide/eu-battery-passport-dpp-central-registry-customs-id/)
  - [DE · Amazon Hazmat und Batterieverordnung: zwei Schienen](https://www.szboran.cn/de/guide/eu-battery-passport-amazon-hazmat-dangerous-goods/)
  - [DE · Demontagehandbuch Anhang XIII: berechtigte Schicht](https://www.szboran.cn/de/guide/eu-battery-passport-disassembly-manual-for-repairers/)
  - [DE · JSON-LD API Artikel 78: eigene Domain, vier Stufen](https://www.szboran.cn/de/guide/eu-battery-passport-json-ld-api-data-exchange-spec/)
  - [DE · Händler Art. 42–43: Vorverkauf und Eigenmarke](https://www.szboran.cn/de/guide/eu-battery-passport-distributor-retailer-obligations/)
  - [DE · Einführer Art. 41: acht Prüfungen](https://www.szboran.cn/de/guide/eu-battery-passport-eu-importer-verification-duties/)
  - [DE · Altbatterien: Verwerter und Pass-Status](https://www.szboran.cn/de/guide/eu-battery-passport-end-of-life-recycler-handover/)
  - [DE · Industrie-Batterien: Rücknahme nach Artikel 61](https://www.szboran.cn/de/guide/eu-battery-passport-extended-producer-takeback-b2b/)
  - [DE · Stiftung EAR: BattDG und fünf Klassen](https://www.szboran.cn/de/guide/eu-battery-passport-germany-ear-battg-transition/)
  - [DE · Frankreich Batterie-REP: Screlec, Corepile, IDU](https://www.szboran.cn/de/guide/eu-battery-passport-france-screlec-corepile-idu/)
  - [DE · Italien Batterie-EPR: Registro Pile, CDCNPA und Jahresmeldung](https://www.szboran.cn/de/guide/eu-battery-passport-italy-cdc-pile-battery-register/)
  - [DE · EU-Exportverbot Batterie-Schwarzmasse: (EU) 2025/934 und WSR](https://www.szboran.cn/de/guide/eu-battery-passport-black-mass-waste-shipment-rules/)
  - [DE · EU-Batteriepass im B2B-Vertrag: FOB, DDP, Artikel 44 und EPR](https://www.szboran.cn/de/guide/eu-battery-passport-b2b-contract-compliance-addendum/)
  - [DE · Österreich Batterie-EPR: EDM, Apostille und Quartalsfenster](https://www.szboran.cn/de/guide/eu-battery-passport-austria-edm-notarized-ar-battery/)
  - [DE · Amazon Pan-EU Batterie-EPR: 7 Länder, Pass und QR 2027](https://www.szboran.cn/de/guide/eu-battery-passport-amazon-pan-eu-fba-7-country-sync/)
  - [DE · EU-Konformitätserklärung Batterie: Anhang IX zehn Angaben](https://www.szboran.cn/de/guide/eu-battery-passport-eu-doc-template-clause-by-clause/)
  - [DE · Deutsche Abmahnung: Batterie, WEEE, GPSR und UWG § 3a](https://www.szboran.cn/de/guide/eu-battery-passport-german-abmahnung-competitor-risk/)
  - [DE · CE-Kennzeichnung Batterie: 5 mm und NB-Nummer](https://www.szboran.cn/de/guide/eu-battery-passport-ce-marking-size-5mm-placement/)
  - [DE · Blei-Säure, NiMH und Knopfzellen: 0,01 Prozent Blei](https://www.szboran.cn/de/guide/eu-battery-passport-lead-acid-nimh-button-rules/)
  - [DE · Konformitätsbewertung Batterie: Modul A, D1 oder G](https://www.szboran.cn/de/guide/eu-battery-passport-module-a-vs-d1-vs-g-selection/)
  - [DE · Durchgestrichene Tonne Anhang VI: 3 Prozent und Cd/Pb](https://www.szboran.cn/de/guide/eu-battery-passport-crossed-out-wheeled-bin-annex-vi/)
  - [DE · IEC 62133-2, 62619 und 62620: tragbar und industriell](https://www.szboran.cn/de/guide/eu-battery-passport-iec-62619-62620-62133-standards/)
  - [DE · Anhang IV: Kapazitäts- und Leistungsabnahme, RTE](https://www.szboran.cn/de/guide/eu-battery-passport-capacity-fade-power-fade-annex-iv/)
  - [DE · Sorgfalt 2027: Artikel 48, OECD fünf Teile, KMU](https://www.szboran.cn/de/guide/eu-battery-passport-due-diligence-oecd-5-phase-audit/)
  - [DE · Stücklistenwechsel: neue Modell-ID, CE und UN 38.3](https://www.szboran.cn/de/guide/eu-battery-passport-bom-change-re-certification-rules/)
  - [DE · Catena-X und BatteryPass V4: JSON-LD-Datenmodell 2027](https://www.szboran.cn/de/guide/eu-battery-passport-catena-x-batterypass-json-schema/)
  - [DE · HS 8507.60 gegen 8507.80: Lithium, Natrium, Zoll und Pass](https://www.szboran.cn/de/guide/eu-battery-passport-customs-hs-8507-60-vs-8507-80/)
  - [DE · Battery Pass V4 gegen Kommissionsmodell: Datenkatalog 2027](https://www.szboran.cn/de/guide/eu-battery-passport-battery-pass-consortium-v4-guide/)
  - [DE · Catena-X EDC und BPN: OEM-Zulieferer und Batteriepass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-catena-x-edc-connector-b2b-oem/)
  - [DE · LFP, NMC und LTO: Kohlenstoff, Rezyklat und Sicherheit 2027](https://www.szboran.cn/de/guide/eu-battery-passport-lfp-vs-nmc-vs-lto-compliance/)
  - [DE · CSW-CERTEX 2027: Zoll, QR und Batteriepass an der Grenze](https://www.szboran.cn/de/guide/eu-battery-passport-customs-csw-certex-clearance-check/)
  - [DE · Lebenszyklus des Batteriepasses: Schreibrechte, Sperrfelder, Prüfung 2027](https://www.szboran.cn/de/guide/eu-battery-passport-digital-twin-data-lifecycle-ops/)
  - [DE · Betriebsgeheimnisse im Batteriepass: Stufen, NDA, Zellzulieferer 2027](https://www.szboran.cn/de/guide/eu-battery-passport-cell-supplier-nda-trade-secret/)
  - [DE · Vierteljährliche Batteriepass-Prüfung: fünf Teams, Zollstopp 2027](https://www.szboran.cn/de/guide/eu-battery-passport-internal-audit-quarterly-checklist/)
  - [DE · China-Europa-Bahn: RID-Regeln, Zoll in Małaszewicze und Duisburg, Batteriepass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-china-europe-railway-rid-rules/)
  - [DE · EU-Batteriepass-Rückverfolgbarkeit: IQC-Barcode am Pack und Zellchargen](https://www.szboran.cn/de/guide/eu-battery-passport-incoming-qc-cell-batch-trace/)
  - [DE · EU-Batteriepass-Eigentum: Kontrolle im Alleinvertrieb sichern](https://www.szboran.cn/de/guide/eu-battery-passport-distributor-exclusivity-data-rights/)
  - [DE · EU-Batteriepass 2027: Kategorien, 25-Länder-EPR und Rollenkarte](https://www.szboran.cn/de/guide/eu-battery-passport-500-matrix-master-navigation-map/)
  - [DE · Agrardrohnen-Akkus: Industrie vs tragbar, Pass und EPR 2027](https://www.szboran.cn/de/guide/eu-battery-passport-agricultural-drone-smart-pack/)
  - [DE · Batteriepass bei Miete und BaaS: Inverkehrbringen ohne Eigentumsübergang](https://www.szboran.cn/de/guide/eu-battery-passport-b2b-leasing-subscription-model/)
  - [DE · Batteriespeicher-Versicherung: Artikel 12, Feuerakten und Pass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-battery-storage-fire-insurance/)
  - [DE · Lastenrad-Flotten: Artikel 85, LMT-Pass und Post-Ausschreibungen 2027](https://www.szboran.cn/de/guide/eu-battery-passport-cargo-e-bike-fleet-postal-eu/)
  - [DE · Kühlkette und Medizinkühlung: Industriepass, WEEE Kat. 1 und 10 Jahre Akte](https://www.szboran.cn/de/guide/eu-battery-passport-cold-chain-reefer-container-pack/)
  - [DE · Kälte-LFP-Speicher: Anhang IV RTE, −30 °C und Pass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-cold-climate-arctic-lfp-ess/)
  - [DE · Bodenreiniger-Akkus: Industriepass, Feuchte und EPR 2027](https://www.szboran.cn/de/guide/eu-battery-passport-commercial-floor-scrubber-pack/)
  - [DE · Dropshipping-Batterien: GPSR, Pass und Haftung 2027](https://www.szboran.cn/de/guide/eu-battery-passport-cross-border-dropshipping-liability/)
  - [DE · Zoll und Batteriepass: EORI, Register-ID und DDP 2027](https://www.szboran.cn/de/guide/eu-battery-passport-customs-broker-ddp-clearance-pack/)
  - [DE · Lastenrad-LMT: EN 15194, Doppelpack und Pass 2027](https://www.szboran.cn/de/guide/eu-battery-passport-electric-cargo-bike-lmt-compliance/)
  - [DE · Wechselakku L1e/L3e: 25 kg, LMT gegen EV 2027](https://www.szboran.cn/de/guide/eu-battery-passport-electric-motorcycle-swappable/)
  - [FR · Lettres TVA Tchéquie, Suède, Irlande](https://www.szboran.cn/fr/guide/czech-sweden-ireland-vat-audit-letter-response-guide/)
  - [FR · LUCID Allemagne : déclaration annuelle des quantités](https://www.szboran.cn/fr/guide/germany-lucid-annual-volume-report-deviation-fix-guide/)
  - [FR · REP France : plusieurs IDU (UIN) en parallèle](https://www.szboran.cn/fr/guide/france-epr-multi-category-idu-consolidated-filing-guide/)
  - [FR · Amazon Pan-EU FBA : liste TVA et REP 7 pays](https://www.szboran.cn/fr/guide/amazon-pan-eu-fba-7-country-vat-epr-launch-checklist-guide/)
  - [FR · Passeport batterie UE 2027 : périmètre et liste](https://www.szboran.cn/fr/guide/eu-battery-passport-2027/)
  - [FR · Étiquetage batterie UE : 24 langues et QR 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-language-24-official-eu-matrix/)
  - [FR · Jalons UE 2026–2027 : PPWR et passeport batterie](https://www.szboran.cn/fr/guide/eu-2026-2027-ppwr-battery-passport-regulatory-deadlines/)
  - [FR · Éclairage de secours et détecteurs : batterie et RPC](https://www.szboran.cn/fr/guide/emergency-exit-sign-fire-alarm-backup-battery-eu/)
  - [FR · Passeport batterie 2 kWh : énergie nominale](https://www.szboran.cn/fr/guide/eu-battery-passport-2kwh-capacity-calculation-method/)
  - [FR · QR GS1 Digital Link pour le passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-gs1-digital-link-uri-qr-spec/)
  - [FR · Passeport batterie 2026 T4 : liste de préparation](https://www.szboran.cn/fr/guide/eu-battery-passport-2026-q4-readiness-audit-checklist/)
  - [FR · Passeport batterie : cellule, module ou pack](https://www.szboran.cn/fr/guide/eu-battery-passport-cell-vs-module-vs-pack-granularity/)
  - [FR · CE et poubelle barrée sur la batterie](https://www.szboran.cn/fr/guide/eu-battery-passport-ce-marking-crossed-out-bin-label/)
  - [FR · Empreinte carbone article 7 : EV, LMT, industrie](https://www.szboran.cn/fr/guide/eu-battery-passport-carbon-footprint-ev-vs-lmt-vs-ind/)
  - [FR · EN 50604-1 pour batteries LMT et passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-en-50604-lmt-ebike-battery-spec/)
  - [FR · Article 43 : FBA et entrepôts de l'Union](https://www.szboran.cn/fr/guide/eu-battery-passport-fulfilment-service-provider-fba/)
  - [FR · Empreinte carbone : ACV et nomenclature](https://www.szboran.cn/fr/guide/eu-battery-passport-carbon-footprint-lca-bill-of-materials/)
  - [FR · Données primaires contre PEF](https://www.szboran.cn/fr/guide/eu-battery-passport-carbon-footprint-primary-vs-secondary/)
  - [FR · Classes A à E et plafond carbone](https://www.szboran.cn/fr/guide/eu-battery-passport-carbon-performance-class-thresholds/)
  - [FR · Article 11 : vis et colle 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-article-11-fastener-adhesive-rules/)
  - [FR · Article 11 : humidité et (UE) 2026/1770](https://www.szboran.cn/fr/guide/eu-battery-passport-article-11-waterproof-ip-exemption/)
  - [FR · Vigilance : cobalt, lithium, nickel, graphite](https://www.szboran.cn/fr/guide/eu-battery-passport-due-diligence-cobalt-lithium-nickel/)
  - [FR · Annexe XIII : couche publique sans compte](https://www.szboran.cn/fr/guide/eu-battery-passport-annex-xiii-full-field-mapping-1/)
  - [FR · Article 14 : BMS SoH et SoCE](https://www.szboran.cn/fr/guide/eu-battery-passport-bms-soh-soce-dynamic-data-sync/)
  - [FR · DoC UE annexe IX pour batteries](https://www.szboran.cn/fr/guide/eu-battery-passport-eu-doc-declaration-of-conformity/)
  - [FR · Annexe XIII : paliers 2 à 4 et secret](https://www.szboran.cn/fr/guide/eu-battery-passport-annex-xiii-full-field-mapping-2/)
  - [FR · UID passeport : GTIN, SGTIN, ISO/IEC 15459](https://www.szboran.cn/fr/guide/eu-battery-passport-gs1-gtin-sgtin-uid-encoding/)
  - [FR · Annexe I, REACH et RoHS à ne pas mêler](https://www.szboran.cn/fr/guide/eu-battery-passport-hazardous-substances-reach-rohs-link/)
  - [FR · API annexe XIII : trois paliers, RBAC](https://www.szboran.cn/fr/guide/eu-battery-passport-annex-xiii-three-tier-rbac-api/)
  - [FR · API BMS : SoH lecture seule](https://www.szboran.cn/fr/guide/eu-battery-passport-bms-read-only-api-security-spec/)
  - [FR · Sauvegarde passeport : dix ans, domaine propre](https://www.szboran.cn/fr/guide/eu-battery-passport-backup-copy-10-year-survival-rule/)
  - [FR · 2027 six piliers : classe, QR, BMS, REP](https://www.szboran.cn/fr/guide/eu-battery-passport-2027-readiness-scorecard-guide/)
  - [FR · Plafond SoC IATA 30 pour cent et passeport](https://www.szboran.cn/fr/guide/eu-battery-passport-air-freight-30-percent-soc-iata/)
  - [FR · Portail Amazon : huit marchés REP batteries](https://www.szboran.cn/fr/guide/eu-battery-passport-amazon-eu-compliance-portal-upload/)
  - [FR · Registre DPP selon (UE) 2026/1778 : qui enregistre et douane](https://www.szboran.cn/fr/guide/eu-battery-passport-dpp-registry-impl-reg-2026-1778-guide/)
  - [FR · Normes harmonisées selon (UE) 2026/1736 : QR et identifiant](https://www.szboran.cn/fr/guide/eu-battery-passport-harmonised-standards-impl-dec-2026-1736-guide/)
  - [FR · Devoir de vigilance selon (UE) 2025/1561 : 18 août 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-due-diligence-date-change-2025-1561-guide/)
  - [FR · QR 2027 : toutes les classes, trois cibles](https://www.szboran.cn/fr/guide/eu-battery-qr-code-2027/)
  - [FR · Cachet eIDAS du passeport : QTSP et EUTL](https://www.szboran.cn/fr/guide/eu-battery-passport-eidas-qualified-electronic-seal/)
  - [FR · Identifiant registre DPP et douane : CSW-CERTEX](https://www.szboran.cn/fr/guide/eu-battery-passport-dpp-central-registry-customs-id/)
  - [FR · Amazon Hazmat et règlement batteries : deux voies](https://www.szboran.cn/fr/guide/eu-battery-passport-amazon-hazmat-dangerous-goods/)
  - [FR · Manuel de démontage annexe XIII : couche légitime](https://www.szboran.cn/fr/guide/eu-battery-passport-disassembly-manual-for-repairers/)
  - [FR · API JSON-LD article 78 : domaine propre, quatre paliers](https://www.szboran.cn/fr/guide/eu-battery-passport-json-ld-api-data-exchange-spec/)
  - [FR · Distributeurs art. 42–43 : vente et marque propre](https://www.szboran.cn/fr/guide/eu-battery-passport-distributor-retailer-obligations/)
  - [FR · Importateur art. 41 : huit contrôles](https://www.szboran.cn/fr/guide/eu-battery-passport-eu-importer-verification-duties/)
  - [FR · Fin de vie : recycleur et statut du passeport](https://www.szboran.cn/fr/guide/eu-battery-passport-end-of-life-recycler-handover/)
  - [FR · Batteries industrielles : reprise selon l'article 61](https://www.szboran.cn/fr/guide/eu-battery-passport-extended-producer-takeback-b2b/)
  - [FR · Stiftung EAR : BattDG et cinq classes](https://www.szboran.cn/fr/guide/eu-battery-passport-germany-ear-battg-transition/)
  - [FR · France REP batteries : Screlec, Corepile, IDU](https://www.szboran.cn/fr/guide/eu-battery-passport-france-screlec-corepile-idu/)
  - [FR · Italie REP batteries : Registro Pile, CDCNPA et déclaration](https://www.szboran.cn/fr/guide/eu-battery-passport-italy-cdc-pile-battery-register/)
  - [FR · Masse noire batteries UE : (UE) 2025/934 et règlement WSR](https://www.szboran.cn/fr/guide/eu-battery-passport-black-mass-waste-shipment-rules/)
  - [FR · Contrat B2B passeport batterie : FOB, DDP, article 44 et REP](https://www.szboran.cn/fr/guide/eu-battery-passport-b2b-contract-compliance-addendum/)
  - [FR · Autriche REP batteries : EDM, apostille et fenêtres trimestrielles](https://www.szboran.cn/fr/guide/eu-battery-passport-austria-edm-notarized-ar-battery/)
  - [FR · Amazon Pan-EU REP batteries : synchro 7 pays, passeport et QR](https://www.szboran.cn/fr/guide/eu-battery-passport-amazon-pan-eu-fba-7-country-sync/)
  - [FR · Déclaration UE de conformité batteries : annexe IX dix mentions](https://www.szboran.cn/fr/guide/eu-battery-passport-eu-doc-template-clause-by-clause/)
  - [FR · Abmahnung allemande : batteries, DEEE, GPSR et UWG § 3a](https://www.szboran.cn/fr/guide/eu-battery-passport-german-abmahnung-competitor-risk/)
  - [FR · Marquage CE batteries : 5 mm et numéro ON](https://www.szboran.cn/fr/guide/eu-battery-passport-ce-marking-size-5mm-placement/)
  - [FR · Plomb-acide, NiMH et boutons : 0,01 pour cent de plomb](https://www.szboran.cn/fr/guide/eu-battery-passport-lead-acid-nimh-button-rules/)
  - [FR · Évaluation de la conformité : module A, D1 ou G](https://www.szboran.cn/fr/guide/eu-battery-passport-module-a-vs-d1-vs-g-selection/)
  - [FR · Poubelle barrée annexe VI : 3 pour cent et Cd/Pb](https://www.szboran.cn/fr/guide/eu-battery-passport-crossed-out-wheeled-bin-annex-vi/)
  - [FR · IEC 62133-2, 62619 et 62620 : portable et industriel](https://www.szboran.cn/fr/guide/eu-battery-passport-iec-62619-62620-62133-standards/)
  - [FR · Annexe IV : perte de capacité, de puissance et RTE](https://www.szboran.cn/fr/guide/eu-battery-passport-capacity-fade-power-fade-annex-iv/)
  - [FR · Diligence 2027 : article 48, OECD cinq volets, PME](https://www.szboran.cn/fr/guide/eu-battery-passport-due-diligence-oecd-5-phase-audit/)
  - [FR · Changement de nomenclature : nouvel identifiant, CE et UN 38.3](https://www.szboran.cn/fr/guide/eu-battery-passport-bom-change-re-certification-rules/)
  - [FR · Catena-X et BatteryPass V4 : modèle JSON-LD 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-catena-x-batterypass-json-schema/)
  - [FR · SH 8507.60 contre 8507.80 : lithium, sodium, douane et passeport](https://www.szboran.cn/fr/guide/eu-battery-passport-customs-hs-8507-60-vs-8507-80/)
  - [FR · Battery Pass V4 contre le modèle Commission : catalogue 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-battery-pass-consortium-v4-guide/)
  - [FR · Catena-X EDC et BPN : fournisseurs OEM et passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-catena-x-edc-connector-b2b-oem/)
  - [FR · LFP, NMC et LTO : carbone, recyclé et sécurité 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-lfp-vs-nmc-vs-lto-compliance/)
  - [FR · CSW-CERTEX 2027 : douane, QR et passeport à la frontière](https://www.szboran.cn/fr/guide/eu-battery-passport-customs-csw-certex-clearance-check/)
  - [FR · Cycle de vie du passeport batterie : droits d'écriture et champs verrouillés 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-digital-twin-data-lifecycle-ops/)
  - [FR · Secrets d'affaires du passeport : accès par palier et NDA 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-cell-supplier-nda-trade-secret/)
  - [FR · Contrôle trimestriel du passeport : cinq équipes, retenue douanière 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-internal-audit-quarterly-checklist/)
  - [FR · Rail Chine-Europe : règles RID, douane à Małaszewicze et Duisburg, passeport batterie 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-china-europe-railway-rid-rules/)
  - [FR · Traçabilité du passeport batterie : IQC pack et sérialisation des lots](https://www.szboran.cn/fr/guide/eu-battery-passport-incoming-qc-cell-batch-trace/)
  - [FR · Propriété du passeport batterie : garder le contrôle face au distributeur exclusif](https://www.szboran.cn/fr/guide/eu-battery-passport-distributor-exclusivity-data-rights/)
  - [FR · Passeport batterie 2027 : catégories, REP 25 pays et carte des rôles](https://www.szboran.cn/fr/guide/eu-battery-passport-500-matrix-master-navigation-map/)
  - [FR · Batteries drones agricoles : industriel vs portable, passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-agricultural-drone-smart-pack/)
  - [FR · Passeport batterie en location BaaS : mise sur le marché sans transfert](https://www.szboran.cn/fr/guide/eu-battery-passport-b2b-leasing-subscription-model/)
  - [FR · Assurance stockage batterie : article 12, dossiers incendie et passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-battery-storage-fire-insurance/)
  - [FR · Vélos cargo en flotte : article 85, passeport LMT et appels d’offres 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-cargo-e-bike-fleet-postal-eu/)
  - [FR · Chaîne du froid et frigos médicaux : passeport industriel, DEEE cat. 1 et dossier 10 ans](https://www.szboran.cn/fr/guide/eu-battery-passport-cold-chain-reefer-container-pack/)
  - [FR · Stockage LFP froid : annexe IV RTE, −30 °C et passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-cold-climate-arctic-lfp-ess/)
  - [FR · Batteries autolaveuses : passeport industriel, humidité et REP 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-commercial-floor-scrubber-pack/)
  - [FR · Dropshipping batteries : GPSR, passeport et responsabilité 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-cross-border-dropshipping-liability/)
  - [FR · Douane et passeport batterie : EORI, identifiant registre et DDP 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-customs-broker-ddp-clearance-pack/)
  - [FR · Vélos cargo LMT : EN 15194, double pack et passeport 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-electric-cargo-bike-lmt-compliance/)
  - [FR · Packs interchangeables L1e/L3e : 25 kg, LMT et EV 2027](https://www.szboran.cn/fr/guide/eu-battery-passport-electric-motorcycle-swappable/)
  - [EN · EU Battery Passport: Balcony Solar & Home ESS Scope](https://www.szboran.cn/en/guide/eu-battery-passport-balcony-solar-home-ess-scope-boundary-guide/)
  - [EN · US Company Annual Compliance: 5472, BOI & Franchise Tax](https://www.szboran.cn/en/guide/us-company-annual-compliance-5472-boi-franchise-tax-pitfalls-guide/)
  - [EN · Germany EPR Trio: LUCID Packaging, EAR WEEE & BattG](https://www.szboran.cn/en/guide/germany-lucid-ear-battg-bundle-scope-boundary-guide/)
  - [亚马逊欧洲站 AHR 账户健康低分预警与 KYC 受益人复审申诉材料清单](https://www.szboran.cn/guide/amazon-eu-ahr-low-score-warning-and-kyc-ubo-reverification-sop/)
  - [亚马逊美国站 TRO 临时限制令与 APEX 专利中性评估应对：举证材料与和解抗辩边界](https://www.szboran.cn/guide/amazon-us-tro-restraining-order-and-apex-patent-response-sop/)
  - [奥地利 VAT 注册、OSS 远程销售边界与本地仓清关申报实操](https://www.szboran.cn/guide/austria-vat-oss-boundary-and-local-warehouse-clearance-sop/)
  - [汽摩配件与车载电子出海欧美：E-mark、电池WEEE与品牌合规](https://www.szboran.cn/guide/auto-moto-parts-car-electronics-emark-weee-ip-safety-guide/)
  - [美妆个护与护肤包材出海欧美：CPNP、微塑料、PPWR与Prop 65](https://www.szboran.cn/guide/beauty-skincare-packaging-eu-cpnp-microplastics-ppwr-prop65/)
  - [蓝牙耳机与智能穿戴出海欧美：CE RED、FCC ID、WEEE、电池法与 CRA 清单](https://www.szboran.cn/guide/bluetooth-earbuds-smart-wearables-eu-us-red-fcc-weee-cra-sop/)
  - [法国 Cdiscount 与西葡 Worten 本土店入驻清单：主体、VAT 与 EPR 核验](https://www.szboran.cn/guide/cdiscount-france-and-worten-iberia-local-store-onboarding-sop/)
  - [跨境电商9610/9710/9810/1210对照：通关、海外仓与退税边界](https://www.szboran.cn/guide/cross-border-9610-9710-9810-1210-customs-warehouse-rebate/)
  - [捷克 VAT 注册、中欧仓调拨与 Control Statement 核对清单](https://www.szboran.cn/guide/czech-vat-cee-warehouse-transfer-and-kh-control-checklist/)
  - [罗马尼亚 eMAG 与德国 OTTO 本土店入驻要求：主体、退货仓与产品合规清单](https://www.szboran.cn/guide/emag-romania-and-otto-germany-local-store-entry-compliance-sop/)
  - [欧盟便携式电池第 11 条可拆卸与可替换要求（2027-02-18）结构自查清单](https://www.szboran.cn/guide/eu-battery-reg-article-11-portable-battery-removability-2027-design-audit/)
  - [欧盟 EPREL 能效数据库登记实操：灯具、家电与显示器标签二维码核验](https://www.szboran.cn/guide/eu-eprel-energy-database-lighting-appliances-displays-qr-verification-sop/)
  - [欧盟 GPSR 消费品召回通知与 Safety Business Gateway 事故上报 SOP](https://www.szboran.cn/guide/eu-gpsr-product-recall-notice-and-safety-business-gateway-incident-sop/)
  - [欧盟 IOSS 一站式进口申报边界、中介指定与月度申报核对清单](https://www.szboran.cn/guide/eu-ioss-direct-parcel-boundary-intermediary-monthly-checklist/)
  - [欧盟PPWR包装法规(EU) 2025/40时间轴：减量、可回收与空隙率](https://www.szboran.cn/guide/eu-ppwr-2025-40-timeline-minimization-recyclability-void/)
  - [欧盟 RCD 与英国注册外观设计专利：防跟卖快审确权与维权应对](https://www.szboran.cn/guide/eu-rcd-euipo-uk-registered-design-anti-hijack-enforcement/)
  - [欧盟USB-C通用充电法规2026笔记本节点：包装图标与自查清单](https://www.szboran.cn/guide/eu-usbc-common-charger-2026-04-28-laptop-pictogram-audit/)
  - [法国纺织鞋包 EPR（Refashion）与未售出商品销毁禁令（AGEC）合规清单](https://www.szboran.cn/guide/france-refashion-textile-epr-and-agec-unsold-destruction-ban-checklist/)
  - [法国玩具、运动休闲与园艺 DIY（Ecomaison/Ecologic）EPR 分类与 IDU 绑定实操](https://www.szboran.cn/guide/france-toys-sports-diy-garden-ecomaison-ecologic-idu-binding-sop/)
  - [德国 EAR 电池法（BattG）与欧盟电池法规衔接：授权代表与月度台账申报](https://www.szboran.cn/guide/germany-ear-battg-eu-battery-regulation-ar-appointment-and-reporting/)
  - [德国一次性塑料基金（EWKFonds/DIVID）登记、品类判定与年度净重申报实操](https://www.szboran.cn/guide/germany-ewkfonds-divid-portal-registration-net-weight-filing-sop/)
  - [德国 GmbH 与 UG 注册条件、公证开户及首年工商税务清单](https://www.szboran.cn/guide/germany-gmbh-ug-setup-notary-bank-first-year-tax-checklist/)
  - [香港有限公司注册、NAR1 周年申报、利得税与收款 KYC 实操](https://www.szboran.cn/guide/hong-kong-limited-nar1-profits-tax-cross-border-bank-kyc/)
  - [意大利 VAT 税局 VIES 激活与非欧盟财务代表实操清单](https://www.szboran.cn/guide/italy-vat-agenzia-delle-entrate-vies-fiscal-rep-checklist/)
  - [日本 JCT 适格发票登记、进项抵扣与 ACP 税务管理人核对清单](https://www.szboran.cn/guide/japan-jct-qualified-invoice-input-credit-acp-checklist/)
  - [日本 JPO 与韩国 KIPO 商标审查周期、驳回复审与亚太品牌布局](https://www.szboran.cn/guide/japan-jpo-korea-kipo-trademark-examination-refusal-apac-moat/)
  - [日本 METI 备案与 PSE 菱形圆形标志及亚马逊日本站审核实操](https://www.szboran.cn/guide/japan-meti-pse-diamond-circle-importer-amazon-jp-audit/)
  - [儿童益智玩具与毛绒玩具出海欧美：CE EN 71、美国 CPC 与法国玩具 EPR 清单](https://www.szboran.cn/guide/kids-educational-plush-toys-eu-us-en71-cpc-efiling-fr-epr-sop/)
  - [厨房小家电与咖啡机出海欧美：LFGB/DGCCRF、EPREL 与维修权合规清单](https://www.szboran.cn/guide/kitchen-appliances-coffee-makers-eu-us-fcm-eprel-repair-sop/)
  - [锂电池 UN38.3、MSDS 与跌落报告：亚马逊危险品审查与清关](https://www.szboran.cn/guide/lithium-battery-un383-msds-drop-test-amazon-hazmat-customs/)
  - [墨西哥 RFC 税号注册、亚马逊 16% 增值税代扣与 CFDI 发票清单](https://www.szboran.cn/guide/mexico-rfc-amazon-16-percent-iva-withholding-cfdi-checklist/)
  - [荷兰与比利时（Fost Plus/Bebat）包装法、WEEE 与电池 EPR 对照](https://www.szboran.cn/guide/netherlands-belgium-fost-plus-bebat-packaging-weee-battery-guide/)
  - [荷兰 BV 注册、KvK 登记与欧盟进口递延 Art.23 本土落地要点](https://www.szboran.cn/guide/netherlands-bv-kvk-registration-art23-import-deferment-ops/)
  - [境外直接投资ODI备案与欧美子公司设立前置衔接及外汇清单](https://www.szboran.cn/guide/odi-filing-eu-us-subsidiary-pre-link-and-fx-compliance/)
  - [户外灯具与室内 LED 照明出海欧美：EPREL 能源标签、WEEE 与北美 UL/FCC 清单](https://www.szboran.cn/guide/outdoor-indoor-led-lighting-eu-us-eprel-weee-ul-fcc-sop/)
  - [宠物智能喂食器与牵引用品出海欧美：CE/FCC、GPSR与EPR核对](https://www.szboran.cn/guide/pet-smart-feeder-leash-eu-us-ce-fcc-gpsr-epr-handbook/)
  - [跨境综试区海外仓与品牌出海政策申报：适用主体与材料清单](https://www.szboran.cn/guide/pilot-zone-overseas-warehouse-brand-policy-application-kit/)
  - [波兰 Sp. z o.o. 设立、KRS 登记与中欧本土仓储主体运维指南](https://www.szboran.cn/guide/poland-sp-zoo-krs-registration-cee-warehouse-entity-ops/)
  - [户外露营电源与便携储能出海欧美：2 kWh 电池护照、UN38.3 与工业电池登记](https://www.szboran.cn/guide/portable-power-station-camping-ess-eu-us-battery-passport-sop/)
  - [RCEP与双边自贸协定原产地证书CO申领及关税减免实操清单](https://www.szboran.cn/guide/rcep-bilateral-fta-certificate-of-origin-tariff-checklist/)
  - [西班牙包装法（MITECO/Ecoembes）电池 WEEE 与 VAT 依赖清单](https://www.szboran.cn/guide/spain-epr-miteco-ecoembes-weee-battery-vat-dependency-checklist/)
  - [西班牙 VAT（NIF/ROI）跨国免税资格与亚马逊发票核对指南](https://www.szboran.cn/guide/spain-vat-nif-roi-intra-eu-exemption-amazon-invoice-guide/)
  - [TikTok Shop 欧洲五国本土店入驻审核、VAT 绑定与 GPSR 标签实操指南](https://www.szboran.cn/guide/tiktok-shop-eu-uk-local-store-entity-vat-gpsr-onboarding-sop/)
  - [1039市场采购与0110一般贸易、9810海外仓收结汇合规对比](https://www.szboran.cn/guide/trade-1039-vs-0110-general-vs-9810-fx-settlement-compare/)
  - [土耳其授权代表（土代）与 TAREKS 进口安全核查：标签与备案要点](https://www.szboran.cn/guide/turkey-authorized-rep-tareks-import-safety-label-and-filing-checklist/)
  - [阿联酋与沙特中东 VAT 门槛、TRN 核验与亚马逊中东站申报指南](https://www.szboran.cn/guide/uae-saudi-middle-east-vat-trn-verification-amazon-filing-guide/)
  - [英国授权代表（英代 UKRP）与 UKCA 标志无限期认可规则下的标签与 DoC 清单](https://www.szboran.cn/guide/uk-authorized-rep-ukrp-ukca-indefinite-ce-label-and-doc-checklist/)
  - [英国商标 UKIPO 公告异议答辩、共存同意书与品牌备案修复](https://www.szboran.cn/guide/uk-ukipo-trademark-opposition-coexistence-amazon-uk-brand-fix/)
  - [美国授权代表（美代）与 FCC SDoC / FCC ID 无线认证适用边界及标签规范](https://www.szboran.cn/guide/us-authorized-agent-fcc-sdoc-vs-fcc-id-wireless-boundary-and-label-sop/)
  - [美国特拉华、怀俄明与纽约州 LLC/C-Corp 选州及 5472 运维](https://www.szboran.cn/guide/us-delaware-wyoming-new-york-llc-ccorp-ein-form-5472-ops/)
- [EN · Czech, Sweden & Ireland VAT Audit Letters: Response Guide](https://www.szboran.cn/en/guide/czech-sweden-ireland-vat-audit-letter-response-guide/)
- [EN · Germany LUCID Annual Volume Report (Mengenmeldung) & Reconciliation](https://www.szboran.cn/en/guide/germany-lucid-annual-volume-report-deviation-fix-guide/)
- [EN · France EPR Multi-Category IDU (UIN) Management & Filing](https://www.szboran.cn/en/guide/france-epr-multi-category-idu-consolidated-filing-guide/)
- [欧盟 VAT（VIES）与 EORI 在线实时查号及跨境合规 MCP 实操](https://www.szboran.cn/guide/eu-vat-vies-eori-free-check-and-compliance-mcp-guide/)
- [德国包装法 LUCID / WEEE 与法国 ADEME IDU EPR 在线查询与注册避坑](https://www.szboran.cn/guide/germany-epr-lucid-france-ademe-free-check-and-register-guide/)
- [2027 欧盟电池护照（(EU) 2023/1542）强制范围、合规路径与服务商选型](https://www.szboran.cn/guide/eu-battery-passport-2027-requirements-and-service-providers-guide/)
- [电池护照登记系统实施条例 (EU) 2026/1778：谁去登记、和报关单怎么衔接](https://www.szboran.cn/guide/eu-battery-passport-dpp-registry-impl-reg-2026-1778-guide/)
- [欧盟《网络韧性法案》（CRA (EU) 2024/2847）：联网硬件分档、2026-09-11 上报与 2027-12-11 全面适用](https://www.szboran.cn/guide/eu-cyber-resilience-act-cra-2024-2847-connected-product-compliance-guide/)
- [欧盟《数据法案》（Data Act (EU) 2023/2854）：联网产品数据可获取设计、售前告知与第三方共享](https://www.szboran.cn/guide/eu-data-act-2023-2854-connected-product-data-access-guide/)
- [欧盟强迫劳动产品禁令（(EU) 2024/3015）：投放/出口禁令、远程销售、调查与海关扣留](https://www.szboran.cn/guide/eu-forced-labour-regulation-2024-3015-product-ban-guide/)
- [跨境电商 9610、9710、9810 与 1210 海关监管模式对比及出口退税合规条件](https://www.szboran.cn/guide/china-cross-border-9610-9710-9810-1210-customs-tax-rebate-guide/)
- [欧代、英代、美代与土耳其代表边界对照：法域隔离、标签要素与平台备案实操](https://www.szboran.cn/guide/eu-gpsr-uk-rp-us-agent-turkiye-rep-scope-comparison-guide/)
- [跨境电商海外仓政策备案与欧洲本地 VAT、EPR 合规衔接实操指南](https://www.szboran.cn/guide/china-overseas-warehouse-filing-policy-and-eu-vat-epr-compliance-link/)
- [亚马逊欧洲泛欧计划七国仓储触发 VAT 与 EPR 同步核对清单](https://www.szboran.cn/guide/amazon-eu-pan-eu-fba-7-country-inventory-and-vat-triggers/)
- [东南亚三国（新加坡、马来西亚、泰国）电商税务、认证与商标对照](https://www.szboran.cn/guide/asean-singapore-malaysia-thailand-ecommerce-vat-ip-guide/)
- [出口信用保险对跨境电商海外仓与 B2B 出海企业的投保支持口径](https://www.szboran.cn/guide/china-export-credit-insurance-sinosure-cross-border-guide/)
- [海外知识产权纠纷应对指导中心机制：跨境侵权与 TRO 援助路径](https://www.szboran.cn/guide/china-overseas-ip-dispute-guidance-center-support-guide/)
- [上海、南京与无锡跨境电商综试区海外仓与品牌出海扶持申报口径](https://www.szboran.cn/guide/china-shanghai-nanjing-wuxi-cross-border-ecommerce-policy/)
- [欧盟压力设备指令（PED）与防爆指令（ATEX）工业品准入清单](https://www.szboran.cn/guide/eu-atex-and-pressure-equipment-ped-industrial-goods-guide/)
- [欧盟电池护照 2027 独立维修方 BMS 健康数据读取与接口规范](https://www.szboran.cn/guide/eu-battery-passport-2027-state-of-health-bms-access-sop/)
- [欧盟 CE RED 无线电设备指令（2014/53/EU）测试项与 DoC 核对](https://www.szboran.cn/guide/eu-ce-red-2014-53-eu-radio-frequency-and-doc-checklist/)
- [欧盟数字产品护照（DPP）2026–2030 落地路线图：电池、纺织与电子](https://www.szboran.cn/guide/eu-digital-product-passport-dpp-2026-2030-roadmap-guide/)
- [欧盟反洗绿指令 (EU) 2024/825 于 2026-09 适用：环保宣称合规清单](https://www.szboran.cn/guide/eu-empowering-consumers-greenwashing-2024-825-2026-guide/)
- [欧盟与英国 EORI 编号清关报错排查：抬头、税号绑定与更正](https://www.szboran.cn/guide/eu-eori-number-customs-clearance-mismatch-and-fix-sop/)
- [欧盟商标（EUIPO）十年续展节点与五年真实使用证据留存清单](https://www.szboran.cn/guide/eu-euipo-trademark-renewal-10-year-and-genuine-use-proof/)
- [欧盟 GPSR 产品批次号、序列号与六面包装追溯信息印制清单](https://www.szboran.cn/guide/eu-gpsr-traceability-batch-serial-number-and-label-sop/)
- [欧盟 PPWR 食品接触包装 PFAS 限用条款：厨具与食品包装排查](https://www.szboran.cn/guide/eu-ppwr-2026-pfas-food-contact-packaging-ban-countdown/)
- [欧盟 REACH 附件 XVII 铅、镉、镍限值排查：饰品与五金配件](https://www.szboran.cn/guide/eu-reach-annex-xvii-heavy-metals-cadmium-lead-jewelry-sop/)
- [法国公司年度财务报表（Bilan）、税务申报包与商事法院归档](https://www.szboran.cn/guide/france-company-accounting-annual-bilan-and-liasse-fiscale/)
- [法国包装 EPR 户用（Citeo）与工业商用包装边界区分实操](https://www.szboran.cn/guide/france-epr-packaging-household-vs-b2b-industrial-boundary/)
- [法国 Triman 标志与 Info-tri 分类引导排版规范：包装与品类](https://www.szboran.cn/guide/france-epr-triman-and-info-tri-sorting-label-placement-sop/)
- [法国 VAT 欧盟内部交易汇总申报（DEB/EMEBI）与 TVA 勾稽](https://www.szboran.cn/guide/france-vat-des-deb-intracommunity-statement-and-tva-sop/)
- [德国 EAR WEEE 年度破产担保更新、投放重量补报与品牌维护](https://www.szboran.cn/guide/germany-ear-weee-insolvency-guarantee-and-annual-update/)
- [德国 GmbH 变更法定代表人、地址与商事登记簿（HRB）公证](https://www.szboran.cn/guide/germany-gmbh-geschaeftsfuehrer-change-and-handelsregister/)
- [德国 LUCID 包装法双轨系统年度参与审核与完整声明（VE）](https://www.szboran.cn/guide/germany-lucid-packaging-system-participation-audit-sop/)
- [德国 VAT 月报转季报条件、年度汇总申报与退税核对实操](https://www.szboran.cn/guide/germany-vat-ustva-monthly-vs-quarterly-filing-shift-guide/)
- [中国香港公司银行账户年度 KYC 复审与业务单据留存防冻结](https://www.szboran.cn/guide/hong-kong-company-bank-account-compliance-review-kyc-sop/)
- [水族水泵与室内水培种植箱出海欧美手册：IPX8 防水、LVD 与 EPREL](https://www.szboran.cn/guide/industry-handbook-aquarium-pump-grow-tent-hydroponic-eu/)
- [蓝牙音箱与条形音响出海欧美手册：USB-C、RED、FCC ID 与电池法](https://www.szboran.cn/guide/industry-handbook-bluetooth-speaker-soundbar-eu-us-guide/)
- [车载压缩机冰箱与露营冷柜出海欧美手册：F-Gas、EPREL 与 EMC](https://www.szboran.cn/guide/industry-handbook-camping-fridge-portable-cooler-eu-us/)
- [电热水壶、烤面包机与破壁机出海欧美手册：LFGB、LVD 与 WEEE](https://www.szboran.cn/guide/industry-handbook-electric-kettle-toaster-blender-eu-us/)
- [电竞椅与人体工学办公椅出海欧美手册：EN 1335、阻燃与法国家具 EPR](https://www.szboran.cn/guide/industry-handbook-gaming-chair-ergonomic-office-eu-us/)
- [卷发棒与直发梳出海欧美合规手册：LVD 温升、UL 859、WEEE 与欧代](https://www.szboran.cn/guide/industry-handbook-hair-curler-straightener-styling-eu-us/)
- [儿童平衡车与滑板车出海欧美手册：EN 71、ASTM F963 与 CPC](https://www.szboran.cn/guide/industry-handbook-kids-balance-bike-scooter-eu-us-guide/)
- [智能窗帘电机与电动百叶出海欧美手册：LVD、RED、CRA 与 UL](https://www.szboran.cn/guide/industry-handbook-smart-curtain-motor-blinds-eu-us-guide/)
- [意大利 VAT 季度 LIPE 汇总与跨境发票电子报送实操清单](https://www.szboran.cn/guide/italy-vat-esterometro-and-lipe-quarterly-filing-checklist/)
- [日本食品卫生法厨具水杯进口备案、材质检测与海关申报清单](https://www.szboran.cn/guide/japan-food-sanitation-act-kitchenware-import-filing-sop/)
- [墨西哥（IMPI）与巴西（INPI）商标注册周期、宣誓与美客多备案](https://www.szboran.cn/guide/mexico-impi-and-brazil-inpi-trademark-latam-brand-guide/)
- [荷兰 VAT（BTW）季度申报、ICP 欧盟汇总与清关进项抵扣](https://www.szboran.cn/guide/netherlands-vat-btw-quarterly-filing-and-icp-return-guide/)
- [波兰 VAT JPK_V7M 月报更正申报与主动纠错说明（Czynny Żal）](https://www.szboran.cn/guide/poland-vat-jpk-v7m-error-correction-and-active-factor-sop/)
- [SHEIN 欧美平台卖家入驻合规清单：欧代、EPR、纺织标与 CPC](https://www.szboran.cn/guide/shein-eu-us-marketplace-compliance-cpc-ce-and-epr-guide/)
- [西班牙 ROI 欧盟税号激活审查：仓库证明与实地核查应对](https://www.szboran.cn/guide/spain-vat-roi-vies-intra-eu-activation-audit-checklist/)
- [Temu 欧洲站 GPSR 负责人信息绑定、标签实拍与审核驳回修复](https://www.szboran.cn/guide/temu-eu-gpsr-responsible-person-and-product-safety-audit/)
- [跨境硬件海外专利布局：巴黎公约 6/12 个月优先权与 PCT 对比](https://www.szboran.cn/guide/uk-eu-us-patent-pct-and-paris-convention-priority-guide/)
- [英国一般产品安全法规（GPSR 2005）与英代 UKRP 事故通报](https://www.szboran.cn/guide/uk-gpsr-2005-product-safety-and-ukrp-incident-reporting/)
- [英国 Ltd 公司主动注销（DS01）条件、清税与银行销户实操](https://www.szboran.cn/guide/uk-ltd-company-strike-off-ds01-closure-and-tax-clearance/)
- [英国产品监管与计量新政追踪：电商平台连带责任与锂电安全趋势](https://www.szboran.cn/guide/uk-product-regulation-and-metrology-act-marketplace-rules/)
- [英国 HMRC 税局稽查信与 VAT 抽查核验回复：材料举证清单](https://www.szboran.cn/guide/uk-vat-hmrc-compliance-check-letter-response-evidence-sop/)
- [英国 WEEE 与电池生产者延伸责任登记、季报与授权代表清单](https://www.szboran.cn/guide/uk-weee-and-battery-producer-compliance-scheme-guide/)
- [美国加州、得州与科罗拉多州 LLC 年审、特许税与报税对比](https://www.szboran.cn/guide/us-california-texas-colorado-llc-annual-filing-comparison/)
- [美国 CPC 儿童产品持久性追踪标签（CPSIA 103）与测试实验室清单](https://www.szboran.cn/guide/us-cpc-children-product-tracking-label-cpsia-section-103/)
- [美国意向商标（1b）提交使用宣誓（SOU）与延期办理实操清单](https://www.szboran.cn/guide/us-uspto-trademark-statement-of-use-sou-extension-guide/)
- [Wayfair 欧美家居平台入驻合规：主体要求、防火标、UL 与 EUDR](https://www.szboran.cn/guide/wayfair-eu-uk-us-furniture-home-compliance-and-entity-sop/)
