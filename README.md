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
- [EN · Czech, Sweden & Ireland VAT Audit Letters: Response Guide](https://www.szboran.cn/en/guide/czech-sweden-ireland-vat-audit-letter-response-guide/)
- [EN · Germany LUCID Annual Volume Report (Mengenmeldung) & Reconciliation](https://www.szboran.cn/en/guide/germany-lucid-annual-volume-report-deviation-fix-guide/)
- [EN · France EPR Multi-Category IDU (UIN) Management & Filing](https://www.szboran.cn/en/guide/france-epr-multi-category-idu-consolidated-filing-guide/)
  - [欧盟 VAT（VIES）与 EORI 在线实时查号及 MCP 实操](https://www.szboran.cn/guide/eu-vat-vies-eori-free-check-and-compliance-mcp-guide/)
  - [德国 LUCID / WEEE 与法国 ADEME IDU EPR 查询注册避坑](https://www.szboran.cn/guide/germany-epr-lucid-france-ademe-free-check-and-register-guide/)
  - [2027 欧盟电池护照（(EU) 2023/1542）适用范围与合规路径](https://www.szboran.cn/guide/eu-battery-passport-2027-requirements-and-service-providers-guide/)
  - [欧盟 GPSR 欧代合规与五语包装标签自查实操](https://www.szboran.cn/guide/eu-gpsr-authorized-representative-5-language-label-checklist-guide/)
  - [欧盟 OSS / IOSS 区别与亚马逊对账实操](https://www.szboran.cn/guide/eu-oss-ioss-vat-threshold-and-marketplace-reconciliation-guide/) · [欧洲波兰先发 VAT 与 EORI 起盘实操](https://www.szboran.cn/guide/pan-eu-poland-first-vat-and-eori-launch-playbook-guide/) · [英国 VAT / GB EORI 与 CDS/PVA 递延清关](https://www.szboran.cn/guide/uk-cds-pva-import-vat-and-gb-eori-self-check-guide/)
  - [法国 SAS/SARL 与美国 50 州公司对照](https://www.szboran.cn/guide/france-sas-and-us-company-registration-guide-for-chinese-sellers/) · [香港/英国/德国/波兰公司选型对照](https://www.szboran.cn/guide/hk-uk-germany-poland-overseas-company-comparison-guide/) · [美国商标 USPTO 与品牌备案](https://www.szboran.cn/guide/us-trademark-uspto-registration-and-amazon-brand-registry-guide/) · [欧美英日外观专利与防跟卖](https://www.szboran.cn/guide/eu-us-uk-jp-design-patent-timeline-and-brand-protection-guide/)
  - [德国 VAT 申报与 ZM 汇总实操](https://www.szboran.cn/guide/germany-vat-filing-zm-and-late-return-remediation-guide/) · [德国一次性塑料法 EWKFonds vs LUCID](https://www.szboran.cn/guide/germany-single-use-plastics-ewkfonds-vs-lucid-guide/) · [德国 WEEE 月报与电池法实操](https://www.szboran.cn/guide/germany-weee-ear-and-battg-monthly-filing-guide/) · [法国 11 类 EPR 与 IDU 指南](https://www.szboran.cn/guide/france-epr-citeo-weee-refashion-idu-compliance-guide/)
  - [意大利 VAT 22% 与 3 年期保函 VIES 激活](https://www.szboran.cn/guide/italy-vat-22-percent-3-year-guarantee-and-vies-activation-guide/) · [西班牙 ROI 海牙与法国 VAT 实操](https://www.szboran.cn/guide/spain-roi-hague-apostille-and-france-vat-fiscal-rep-guide/) · [奥地利按季 EPR 与波兰 BDO 授权代表](https://www.szboran.cn/guide/austria-quarterly-epr-and-poland-bdo-ar-compliance-guide/) · [欧洲 25 国 EPR 周期矩阵](https://www.szboran.cn/guide/eu-epr-25-countries-packaging-weee-battery-compliance-matrix-guide/)
  - [日本 JCT 10% 与 METI/PSE 备案](https://www.szboran.cn/guide/japan-jct-10-percent-and-meti-pse-compliance-guide/) · [阿联酋/沙特/墨西哥 VAT 与 RFC 合规](https://www.szboran.cn/guide/uae-saudi-mexico-vat-rfc-cross-border-compliance-guide/) · [美国公司 EIN/ITIN/5472 申报](https://www.szboran.cn/guide/us-company-c-corp-llc-ein-itin-5472-compliance-guide/) · [德国 GmbH 与英国 Ltd 对比](https://www.szboran.cn/guide/germany-gmbh-vs-uk-ltd-company-registration-and-local-vat-guide/) · [欧盟 EUIPO vs 英国 UKIPO 商标](https://www.szboran.cn/guide/eu-euipo-vs-uk-ukipo-trademark-registration-comparison-guide/)
  - [波兰 VAT 23% 与波兰公司实操](https://www.szboran.cn/guide/poland-vat-23-jpk-v7m-and-sp-zoo-company-guide/) · [荷兰 VAT 21%、1 周 EORI 与 CV 公司](https://www.szboran.cn/guide/netherlands-vat-21-eori-1-week-and-cv-company-guide/) · [亚马逊欧美英站合规全清单](https://www.szboran.cn/guide/amazon-eu-uk-us-seller-onboarding-compliance-checklist-guide/) · [Temu 与 TikTok Shop 欧美站合规准入](https://www.szboran.cn/guide/temu-and-tiktok-shop-eu-us-compliance-onboarding-guide/)
  - [美国 50 州公司选州对比](https://www.szboran.cn/guide/us-50-states-company-co-de-wy-ca-ny-tx-comparison-guide/) · [法国公司水电社保与 TVA 运维](https://www.szboran.cn/guide/france-company-sas-sarl-utility-bill-urssaf-tva-maintenance-guide/) · [欧洲 7 大本土平台入驻对照](https://www.szboran.cn/guide/europe-local-marketplaces-otto-allegro-cdiscount-bol-emag-guide/) · [全球 9 大主力市场商标周期对照](https://www.szboran.cn/guide/global-major-markets-trademark-timeline-and-cert-comparison-guide/)
  - [香港公司注册、开户与审计实操](https://www.szboran.cn/guide/hong-kong-company-registration-audit-and-cross-border-holding-guide/) · [捷克/瑞典/爱尔兰/奥地利 VAT 指南](https://www.szboran.cn/guide/czech-sweden-ireland-vat-rate-timeline-and-filing-guide/) · [7 地海外外观与发明专利全对照](https://www.szboran.cn/guide/overseas-patent-design-and-invention-us-eu-uk-jp-protection-guide/) · [欧美英产品认证、EPREL 与申诉指南](https://www.szboran.cn/guide/eu-ce-ukca-eprel-and-us-fcc-cpc-ul-certification-appeal-guide/)
  - [电池护照阳台光伏与户储边界判定](https://www.szboran.cn/guide/eu-battery-passport-balcony-solar-home-ess-scope-boundary-guide/) · [美国公司年审 5472/BOI/特许税避坑](https://www.szboran.cn/guide/us-company-annual-compliance-5472-boi-franchise-tax-pitfalls-guide/) · [德国 LUCID/EAR/BattG 三证边界](https://www.szboran.cn/guide/germany-lucid-ear-battg-bundle-scope-boundary-guide/) · [亚马逊泛欧 FBA 7 国落地清单](https://www.szboran.cn/guide/amazon-pan-eu-fba-7-country-vat-epr-launch-checklist-guide/)
  - [捷瑞典爱 VAT 稽查信件应对](https://www.szboran.cn/guide/czech-sweden-ireland-vat-audit-letter-response-guide/) · [德国 LUCID 年度数量申报与偏差补救](https://www.szboran.cn/guide/germany-lucid-annual-volume-report-deviation-fix-guide/) · [法国 EPR 多类目 IDU 并行管理](https://www.szboran.cn/guide/france-epr-multi-category-idu-consolidated-filing-guide/)
  - [亚马逊账户健康 AHR 合规维护](https://www.szboran.cn/guide/amazon-account-health-rating-ahr-compliance-maintenance-guide/) · [GPSR 欧代协议条款审查](https://www.szboran.cn/guide/eu-gpsr-authorized-rep-agreement-clause-review-guide/) · [CE 公告机构 NANDO 核验](https://www.szboran.cn/guide/eu-ce-notified-body-nando-verification-guide/)
  - [欧盟 USB-C 统一充电接口新规 (EU) 2022/2380 实操：13 类设备、笔记本 2026-04-28 节点与充电器分售标签](https://www.szboran.cn/guide/eu-usb-c-common-charger-directive-2022-2380-compliance-guide/)
  - [欧盟网络韧性法案 CRA (EU) 2024/2847 实操：联网硬件分档、2026-09-11 漏洞上报与 2027-12-11 全面适用清单](https://www.szboran.cn/guide/eu-cyber-resilience-act-cra-2024-2847-connected-product-compliance-guide/)
  - [欧盟数据法案 Data Act (EU) 2023/2854 实操：联网产品 2026-09-12 数据可获取设计、售前告知与第三方共享清单](https://www.szboran.cn/guide/eu-data-act-2023-2854-connected-product-data-access-guide/)
  - [欧盟强迫劳动产品禁令 (EU) 2024/3015 实操：投放与远程销售、调查时限与海关扣留清单](https://www.szboran.cn/guide/eu-forced-labour-regulation-2024-3015-product-ban-guide/)
  - [欧盟企业可持续尽职调查指令 CSDDD (EU) 2024/1760 实操：现行门槛、活动链、识别评估与金钱罚则清单](https://www.szboran.cn/guide/eu-csddd-2024-1760-corporate-sustainability-due-diligence-guide/)
  - [美国 CPSC eFiling 实操：进口 GCC/CPC 证书数据、PGA Message Set 与 2026-07-08 节点](https://www.szboran.cn/guide/us-cpsc-efiling-gcc-pga-message-set-guide/)
  - [PFAS 限制总表：法国 2025-188、欧盟 PFHxA（(EU) 2024/2462）与投放节点](https://www.szboran.cn/guide/eu-france-pfas-2025-188-pfhxa-2024-2462-guide/)
  - [欧盟建筑产品新法规 (EU) 2024/3110 实操：性能声明、CE 与数字产品护照](https://www.szboran.cn/guide/eu-cpr-2024-3110-construction-products-dopc-dpp-guide/)
  - [欧盟维修权指令 (EU) 2024/1799 实操：附件 II、制造商维修义务与信息表](https://www.szboran.cn/guide/eu-right-to-repair-2024-1799-annex-ii-guide/)
  - [欧盟 NIS2 (EU) 2022/2555 实操：关键/重要实体、制造业附件 II 与事件通报时限](https://www.szboran.cn/guide/eu-nis2-2022-2555-essential-important-entities-guide/)
  - [欧盟人工智能法案 (EU) 2024/1689 实操：产品内嵌高风险 AI、附件 I 节点与透明度](https://www.szboran.cn/guide/eu-ai-act-2024-1689-high-risk-product-annex-i-guide/)
  - [欧盟关键原材料法规 CRMA (EU) 2024/1252 实操：战略原材料、2030 基准与大公司供应链风险准备](https://www.szboran.cn/guide/eu-critical-raw-materials-act-2024-1252-strategic-supply-guide/)
  - [美国 UFLPA 实操：可反驳推定、实体清单与 CBP 扣留材料](https://www.szboran.cn/guide/us-uflpa-cbp-entity-list-detention-guide/)
  - [欧盟企业可持续报告指令 CSRD (EU) 2022/2464 实操：现行门槛、价值链信息上限与供应商问卷](https://www.szboran.cn/guide/eu-csrd-2022-2464-sustainability-reporting-supplier-guide/)
  - [欧盟网络安全法 (EU) 2019/881 实操：EUCC 认证、自愿框架与和 CRA 的分工](https://www.szboran.cn/guide/eu-cybersecurity-act-2019-881-eucc-certification-guide/)
  - [德国供应链尽职调查法 LkSG 实操：现行效力、BAFA 实务与供应商问卷](https://www.szboran.cn/guide/de-lksg-supply-chain-due-diligence-supplier-guide/)
  - [加拿大 S-211 实操：供应链报告、进口禁止与供应商问卷](https://www.szboran.cn/guide/ca-s211-forced-labour-supply-chains-report-guide/)
  - [欧盟微塑料限制 (EU) 2023/2055 实操：有意添加的合成聚合物微颗粒与分阶段投放节点](https://www.szboran.cn/guide/eu-reach-microplastics-2023-2055-restriction-guide/)
  - [英国现代奴隶制法 2015 第 54 条实操：年度声明、首页链接与董事会批准](https://www.szboran.cn/guide/uk-modern-slavery-act-2015-s54-statement-guide/)
  - [挪威透明度法 Åpenhetsloven 实操：尽职调查、6 月 30 日公开说明与信息公开请求](https://www.szboran.cn/guide/no-apenhetsloven-transparency-act-supplier-guide/)
  - [美国雷斯法案实操：植物产品进口申报、APHIS 声明与应有注意](https://www.szboran.cn/guide/us-lacey-act-plant-product-import-declaration-guide/)
  - [澳大利亚现代奴隶制法 2018 实操：报告实体、六个月内交声明与登记册](https://www.szboran.cn/guide/au-modern-slavery-act-2018-statement-guide/)
  - [加州供应链透明度法 SB 657 实操：零售商与制造商网站五项披露](https://www.szboran.cn/guide/us-ca-sb657-supply-chain-transparency-act-guide/)
  - [法国 2017 企业尽职调查法实操：vigilance 计划、员工门槛与民事救济](https://www.szboran.cn/guide/fr-devoir-de-vigilance-2017-due-diligence-guide/)
  - [法国 AGEC 未售出非食品销毁禁令实操：L. 541-15-8、捐赠回收路径与 ESPR 分工](https://www.szboran.cn/guide/fr-agec-unsold-nonfood-destruction-ban-guide/)
  - [CITES 濒危物种贸易实操：附录 I/II/III、进出口许可证与中国濒管办](https://www.szboran.cn/guide/cites-endangered-species-trade-permit-guide/)
  - [澳大利亚非法采伐禁止法实操：进口尽职调查、2024 年规则与书面系统](https://www.szboran.cn/guide/au-illegal-logging-prohibition-act-import-guide/)
  - [日本清洁木材法实操：第1种事业者合法性确认、记录保存与 2025-04-01 改正](https://www.szboran.cn/guide/jp-clean-wood-act-legality-confirmation-guide/)
  - [英国 UKTR 实操：大不列颠木材投放尽职调查与森林风险商品咨询边界](https://www.szboran.cn/guide/uk-timber-regulation-uktr-due-diligence-guide/)
  - [瑞士 VSoTr 实操：冲突地区 3TG、童工尽职调查与债法典报告义务](https://www.szboran.cn/guide/ch-vsotr-conflict-minerals-child-labour-guide/)
  - [日本化审法实操：新化学物质申报、官报整理编号与 2025-04-01 样式](https://www.szboran.cn/guide/jp-cscl-chemical-substances-control-law-guide/)
  - [韩国 K-REACH 实操：1 吨注册、新物质申报与境内代理人](https://www.szboran.cn/guide/kr-k-reach-chemical-registration-or-guide/)
  - [瑞士债法典 964a–c 实操：非财务报告、气候信息披露与 TCFD 推定](https://www.szboran.cn/guide/ch-co-964a-nonfinancial-climate-report-guide/)
  - [土耳其 KKDIK 实操：分档注册、土耳其境内代理人与 2026 年 12 月延期窗口](https://www.szboran.cn/guide/tr-kkdik-chemical-registration-or-guide/)
  - [加拿大 CCPSA 实操：第 14 条事件报告、两日通报与十日书面报告](https://www.szboran.cn/guide/ca-ccpsa-consumer-product-incident-reporting-guide/)
  - [加州 SB 253 / SB 261 实操：范围 1·2 披露、范围 3 与财务风险报告的法院边界](https://www.szboran.cn/guide/us-ca-sb253-sb261-climate-disclosure-guide/)
  - [新加坡资源可持续法实操：包装申报、3R 计划与饮料容器押金标识](https://www.szboran.cn/guide/sg-rsa-packaging-reporting-3r-plan-guide/)
  - [日本供应链尊重人权指南实操：政策承诺、影响识别与 2023 年实务参考资料](https://www.szboran.cn/guide/jp-meti-human-rights-due-diligence-guidelines-guide/)
  - [印度 BIS 强制认证实操：质量管制令、ISI 标志、CRS 与境外制造商授权代表](https://www.szboran.cn/guide/in-bis-compulsory-certification-qco-fmcs-guide/)
  - [台湾 BSMI 商品检验实操：验证登录、符合性声明与检验标识](https://www.szboran.cn/guide/tw-bsmi-commodity-inspection-rpc-guide/)
  - [印尼 SNI 强制认证实操：自愿与强制、SPPT 与 SNI 标志](https://www.szboran.cn/guide/id-sni-compulsory-certification-sppt-guide/)
  - [越南商品标示政令实操：越语强制项、责任主体与原产地写法](https://www.szboran.cn/guide/vn-decree-43-goods-labeling-origin-guide/)
  - [马来西亚电器核准实操：能源委员会 CoA、SIRIM-ST 标识与受管制清单](https://www.szboran.cn/guide/my-st-sirim-electrical-coa-label-guide/)
  - [泰国 TISI 强制标准实操：第 20、21 条许可与工业标准标志](https://www.szboran.cn/guide/th-tisi-compulsory-standard-license-guide/)
  - [菲律宾 ICC 进口商品清关实操：强制 PNS、BPS 与 PS 许可证](https://www.szboran.cn/guide/ph-bps-icc-import-commodity-clearance-guide/)
  - [南非 NRCS 强制规范实操：VC 清单、授权书 LoA 与境内申请人](https://www.szboran.cn/guide/za-nrcs-compulsory-specification-loa-guide/)
  - [印度 FSSAI 食品进口实操：中央许可、FICS 清关与无异议证明](https://www.szboran.cn/guide/in-fssai-food-import-license-fics-guide/)
  - [智利 SEC 电气安全认证实操：DS 298、试验协议与 SEC 标志](https://www.szboran.cn/guide/cl-sec-electrical-safety-certification-guide/)
  - [新加坡家电 SAFETY Mark 实操：受管制货品、注册供应商与符合性证书](https://www.szboran.cn/guide/sg-controlled-goods-safety-mark-guide/)
  - [日本家庭用品品质表示法实操：指定品目、日文表示事项与表示者](https://www.szboran.cn/guide/jp-household-goods-quality-labeling-act-guide/)
  - [哥伦比亚 RETIE 实操：产品符合性证书、装置检查与 ONAC 认可机构](https://www.szboran.cn/guide/co-retie-electrical-product-conformity-guide/)
  - [阿根廷低压电气安全实操：第 16/2025 号决议、符合性声明与认可认证机构](https://www.szboran.cn/guide/ar-electrical-safety-res-16-2025-iram-guide/)
  - [以色列官方标准实操：1953 年标准法、进口组别与 SI 标志](https://www.szboran.cn/guide/il-sii-official-standards-import-groups-guide/)
  - [埃及 GOEIC 进口符合性实操：工厂登记、检查证书与第 43 号部令](https://www.szboran.cn/guide/eg-goeic-factory-registration-coi-guide/)
  - [墨西哥 NOM-ENER 能效实操：CONUEE、符合性评价与能效标签](https://www.szboran.cn/guide/mx-nom-ener-energy-efficiency-label-guide/)
  - [阿联酋 ECAS 实操：MoIAT 符合性证书、管制品类与当地持证人](https://www.szboran.cn/guide/uae-ecas-moiat-conformity-guide/)
  - [尼日利亚 SONCAP 实操：产品证书、装运符合性与海关放行](https://www.szboran.cn/guide/ng-soncap-product-certificate-import-guide/)
  - [肯尼亚 KEBS PVoC 实操：装运前符合性、路径 A/B/C 与符合性证书](https://www.szboran.cn/guide/ke-kebs-pvoc-certificate-of-conformity-guide/)
  - [巴西 INMETRO 家电实操：第 148/2022 号部令、OCP 与符合性标志](https://www.szboran.cn/guide/br-inmetro-household-appliance-portaria-148-guide/)
  - [秘鲁电气产品实操：技术规程、INACAL 认可机构与能效标签](https://www.szboran.cn/guide/pe-electrical-technical-regulation-inacal-guide/)
  - [摩洛哥 Cم（CMIM）实操：第 24-09 号法律、低压电气与符合性标志](https://www.szboran.cn/guide/ma-cmim-law-24-09-electrical-conformity-guide/)
  - [加纳 GSA EASYPASS 实操：装运前符合性、路径 A/B/C 与符合性证书](https://www.szboran.cn/guide/gh-gsa-easypass-pvoc-conformity-guide/)
  - [坦桑尼亚 TBS PVoC 实操：装运前符合性、路径 A/B/C 与符合性证书](https://www.szboran.cn/guide/tz-tbs-pvoc-certificate-of-conformity-guide/)
  - [乌干达 UNBS PVoC 实操：装运前符合性、路径 A/B/C/D 与符合性证书](https://www.szboran.cn/guide/ug-unbs-pvoc-certificate-of-conformity-guide/)
  - [科特迪瓦 VOC 实操：装运前符合性、第 2016-1152 号政令与符合性证书](https://www.szboran.cn/guide/ci-voc-certificate-of-conformity-guide/)
  - [突尼斯 INNORPI 实操：2009 年第 38 号法律、NT 标志与进口电气符合性](https://www.szboran.cn/guide/tn-innorpi-nt-electrical-conformity-guide/)
- [阿尔及利亚 IANOR 实操：第 17-62 号政令、「ج م」符合性标志与电气产品](https://www.szboran.cn/guide/dz-ianor-mj-electrical-conformity-guide/)
- [巴西 ANATEL 实操：第 715/2019 号决议、指定认证机构与电信产品核准](https://www.szboran.cn/guide/br-anatel-homologation-telecom-guide/)
- [埃塞俄比亚 ESA/IES 实操：强制标准、ECAE 装运前符合性与符合性证书](https://www.szboran.cn/guide/et-esa-ecae-pvoc-certificate-of-conformity-guide/)
- [卢旺达 RSB 实操：第 50/2013 号法律、S-Mark 与强制标准](https://www.szboran.cn/guide/rw-rsb-smark-electrical-conformity-guide/)
- [赞比亚 ZABS/ZCSA 实操：第 4/2017 号标准法、强制标准与符合性标志](https://www.szboran.cn/guide/zm-zabs-zcsa-compulsory-standards-guide/)
- [喀麦隆 ANOR 实操：PECAE 装运前符合性、第 2015/1875 号政令与符合性证书](https://www.szboran.cn/guide/cm-anor-pecae-certificate-of-conformity-guide/)
- [塞内加尔 ASN 实操：第 2002-746 号政令、NS-Qualité 与进口符合性](https://www.szboran.cn/guide/sn-asn-ns-qualite-electrical-conformity-guide/)
- [博茨瓦纳 BOBS 实操：强制标准条例 SCSR、符合性证书与标准标志](https://www.szboran.cn/guide/bw-bobs-scsr-compulsory-standards-guide/)
- [莫桑比克 INNOQ 实操：PAC 符合性评价、第 8/2022 号政令与符合性证书](https://www.szboran.cn/guide/mz-innoq-pac-certificate-of-conformity-guide/)
- [刚果(金) OCC 实操：装运前核验、第 003/2017 号部令与核验证明](https://www.szboran.cn/guide/cd-occ-pcae-certificate-of-conformity-guide/)
- [加蓬 AGANOR 实操：PROGEC 符合性评价、第 0227/2014 号政令与符合性证书](https://www.szboran.cn/guide/ga-aganor-progec-certificate-of-conformity-guide/)
- [安哥拉 INIQ 实操：第 95/21 号总统令、原 IANORQ 与电气产品符合性](https://www.szboran.cn/guide/ao-iniq-ianorq-electrical-conformity-guide/)
- [纳米比亚 NSI 实操：第 18/2005 号标准法、符合性标志与强制标准](https://www.szboran.cn/guide/na-nsi-standards-mark-electrical-conformity-guide/)
- [马拉维 MBS 实操：强制标准、进口质量监测与批次符合性证书](https://www.szboran.cn/guide/mw-mbs-iqms-import-quality-certificate-guide/)
- [津巴布韦 SAZ 实操：CBCA 装运前符合性、第 35/2024 号法定文告与符合性证书](https://www.szboran.cn/guide/zw-saz-cbca-certificate-of-conformity-guide/)
- [欧盟《网络韧性法案》（CRA (EU) 2024/2847）：联网硬件分档、2026-09-11 上报与 2027-12-11 全面适用](https://www.szboran.cn/guide/eu-cyber-resilience-act-cra-2024-2847-connected-product-compliance-guide/)
- [欧盟《数据法案》（Data Act (EU) 2023/2854）：联网产品数据可获取设计、售前告知与第三方共享](https://www.szboran.cn/guide/eu-data-act-2023-2854-connected-product-data-access-guide/)
- [欧盟强迫劳动产品禁令（(EU) 2024/3015）：投放/出口禁令、远程销售、调查与海关扣留](https://www.szboran.cn/guide/eu-forced-labour-regulation-2024-3015-product-ban-guide/)
- [欧盟企业可持续尽职调查指令（CSDDD (EU) 2024/1760）：现行合并文本门槛、活动链与合规边界](https://www.szboran.cn/guide/eu-csddd-2024-1760-corporate-sustainability-due-diligence-guide/)
- [跨境电商 9610、9710、9810 与 1210 海关监管模式对比及出口退税合规条件](https://www.szboran.cn/guide/china-cross-border-9610-9710-9810-1210-customs-tax-rebate-guide/)
- [欧代、英代、美代与土耳其代表边界对照：法域隔离、标签要素与平台备案实操](https://www.szboran.cn/guide/eu-gpsr-uk-rp-us-agent-turkiye-rep-scope-comparison-guide/)
- [跨境电商海外仓政策备案与欧洲本地 VAT、EPR 合规衔接实操指南](https://www.szboran.cn/guide/china-overseas-warehouse-filing-policy-and-eu-vat-epr-compliance-link/)
