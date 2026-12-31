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
- [亚马逊欧洲站 VCS 税费计算：B2B 零税率与跨国发票核对清单](https://www.szboran.cn/guide/amazon-eu-vat-calculation-service-vcs-b2b-zero-rate-audit/)
- [亚马逊美国站 APEX 专利评估应诉：现有技术证据与不侵权抗辩](https://www.szboran.cn/guide/amazon-us-apex-neutral-patent-evaluation-defense-prior-art/)
- [儿童自行车、滑板车与头盔出海欧美：EN71、EN1078与CPC](https://www.szboran.cn/guide/children-bicycle-helmet-scooter-eu-us-en71-en1078-cpsc-cpc/)
- [跨境电商9710 B2B直接出口备案、通关申报与退税核销清单](https://www.szboran.cn/guide/china-cross-border-ecommerce-9710-b2b-export-customs-tax-sop/)
- [出口管制两用物项合规筛查、许可申领与高风险硬件核查清单](https://www.szboran.cn/guide/china-export-control-dual-use-items-license-screening-guide/)
- [深杭甬跨境电商海外仓与独立站官方扶持条件及单证留档清单](https://www.szboran.cn/guide/china-shenzhen-hangzhou-ningbo-overseas-warehouse-policy-map/)
- [磨豆机、制冰机与原汁机出海欧美：LFGB、LVD与WEEE清单](https://www.szboran.cn/guide/coffee-grinder-ice-maker-juicer-eu-us-fcm-lfgb-lvd-erp-weee/)
- [电动滑板车与平衡车出海欧美：EN 17128、UL 2272 与 LMT 护照](https://www.szboran.cn/guide/electric-scooter-hoverboard-eu-us-en17128-ul2272-lmt-passport/)
- [欧盟电池护照 2027 中央登记号与海关单窗 CSW-CERTEX 衔接](https://www.szboran.cn/guide/eu-battery-passport-2027-customs-csw-certex-declaration-sop/)
- [欧盟新电池法健康状态（SoH）与预期寿命参数只读展示核对](https://www.szboran.cn/guide/eu-battery-reg-2023-1542-state-of-health-expected-lifetime-map/)
- [欧盟新电池法废旧电池回收率目标与非欧盟卖家授权代表义务](https://www.szboran.cn/guide/eu-battery-reg-2023-1542-waste-collection-targets-producer-ar/)
- [欧盟数据法案(EU)2023/2854联网产品数据接口与售前告知](https://www.szboran.cn/guide/eu-data-act-2023-2854-iot-connected-device-user-data-access/)
- [欧盟零毁林法规EUDR：木制家居、纸品与橡胶制品尽调声明清单](https://www.szboran.cn/guide/eu-deforestation-regulation-eudr-wood-rubber-paper-due-diligence/)
- [欧盟 GPSR 包装安全警示与说明书 24 种官方语言对照矩阵](https://www.szboran.cn/guide/eu-gpsr-packaging-warning-24-official-languages-matrix-guide/)
- [欧盟新产品责任指令(EU)2024/2853：软件、欧代与履约商追责](https://www.szboran.cn/guide/eu-product-liability-directive-2024-2853-software-fulfillment/)
- [欧盟 REACH 附件 XVII 纺织与首饰镍镉铅限制排查清单](https://www.szboran.cn/guide/eu-reach-annex-xvii-restricted-substances-textile-jewelry-sop/)
- [欧盟 RED 指令射频、EMC 与 SAR 电磁辐射测试报告核验清单](https://www.szboran.cn/guide/eu-red-2014-53-eu-sar-emc-rf-test-report-audit-checklist/)
- [欧盟商标 EUIPO 优先权、在先权与脱欧克隆英国标维护](https://www.szboran.cn/guide/euipo-trademark-seniority-claim-conversion-brexit-clone-guide/)
- [法国Fnac Darty与Boulanger家电入驻：主体、VAT与IDU](https://www.szboran.cn/guide/fnac-darty-boulanger-france-electronics-onboarding-epr-vat/)
- [法国家具、玩具、DIY 与运动休闲多 PRO 机构年报合并排查](https://www.szboran.cn/guide/france-epr-furniture-toys-diy-sport-multi-pro-annual-audit/)
- [法国 SAS 年度财务决算 Bilan、企业所得税与留档清单](https://www.szboran.cn/guide/france-sas-accounting-bilan-liasse-fiscale-is-annual-filing/)
- [法国 2026–2027 强制电子发票（PDP/PA）B2B 过渡与接收准备](https://www.szboran.cn/guide/france-vat-e-invoicing-2026-2027-ppf-pdp-b2b-mandate-prep/)
- [德国 WEEE（EAR）破产担保年度续保、重量核定与防断档清单](https://www.szboran.cn/guide/germany-epr-ear-weee-insolvency-guarantee-annual-renewal-sop/)
- [德国 GmbH ELSTER 报税、联邦公报年报披露与留档清单](https://www.szboran.cn/guide/germany-gmbh-elster-annual-financial-statements-bundesanzeiger/)
- [德国 VAT 与 OSS 注销退税、终期申报与留底核查清单](https://www.szboran.cn/guide/germany-vat-moss-oss-deregistration-final-return-audit-sop/)
- [2027全球跨境电商合规年度排期总图：欧美英日税、环保与认证](https://www.szboran.cn/guide/global-2027-cross-border-ecommerce-compliance-roadmap-matrix/)
- [香港公司 NAR1 周年申报、商业登记证续期与审计清单](https://www.szboran.cn/guide/hong-kong-company-nar1-annual-return-br-renewal-audit-sop/)
- [爱尔兰 VAT ROS 双月报、进口递延（PA）与 EORI 核对指南](https://www.szboran.cn/guide/ireland-vat-ros-bi-monthly-return-postponed-accounting-guide/)
- [意大利 VAT 反向征收与分账支付 B2B 发票税率代码核对清单](https://www.szboran.cn/guide/italy-vat-split-payment-reverse-charge-b2b-invoice-rules-sop/)
- [日本 JCT 合格发票发行商注册、T 税号核验与亚马逊同步](https://www.szboran.cn/guide/japan-jct-qualified-invoice-issuer-registration-amazon-jp-sop/)
- [韩国 KC 安全认证、KCC 电磁兼容与电池进口合规清单](https://www.szboran.cn/guide/korea-kc-kcc-battery-supplier-conformity-mark-import-guide/)
- [激光雕刻机与 3D 打印机出海欧美：IEC 60825、机械指令与 FDA](https://www.szboran.cn/guide/laser-engraver-3d-printer-eu-us-iec60825-machinery-fda-lvd/)
- [按摩椅、足疗机与 TENS 理疗仪出海欧美：MDR、FDA 与 LVD 清单](https://www.szboran.cn/guide/massage-chair-foot-massager-tens-eu-us-mdr-fda-lvd-emc-weee/)
- [西葡 Miravia 与 Worten 入驻：主体、VAT 与 EPR 清单](https://www.szboran.cn/guide/miravia-worten-iberian-spain-portugal-entity-vat-epr-guide/)
- [户外太阳能安防摄像头出海欧美：RED网安、CRA与FCC清单](https://www.szboran.cn/guide/outdoor-solar-security-camera-eu-us-red-en18031-cra-ip66-fcc/)
- [波兰 BDO 包装、WEEE 与电池主体变更及新增品类清单](https://www.szboran.cn/guide/poland-epr-bdo-packaging-weee-battery-entity-change-update/)
- [便携储能电源磷酸铁锂出海欧美：UN38.3、UL 2743 与电池护照](https://www.szboran.cn/guide/portable-power-station-lifepo4-eu-us-un383-ul2743-battery-pass/)
- [智能手表、运动手环与智能戒指出海欧美：RED 网安、SAR 与 FCC](https://www.szboran.cn/guide/smart-watch-fitness-band-ring-eu-us-red-en18031-sar-fcc-rohs/)
- [西班牙 VeriFactu 防篡改开票软件新规 2026–2027 跨境排查](https://www.szboran.cn/guide/spain-vat-verifactu-invoicing-software-2026-2027-seller-guide/)
- [北欧三国瑞典、丹麦、挪威包装、WEEE 与电池 EPR 对照](https://www.szboran.cn/guide/sweden-denmark-norway-nordic-epr-packaging-weee-battery-map/)
- [瑞士非欧盟邮包进口增值税与欧盟 IOSS 隔离清关核查清单](https://www.szboran.cn/guide/switzerland-vat-ioss-non-eu-import-parcel-duty-clearance-sop/)
- [英国食品接触材料 FCM 合规声明、迁移测试与标签核对清单](https://www.szboran.cn/guide/uk-fcm-food-contact-materials-ukca-doc-migration-testing-sop/)
- [英国 Ltd 休眠账与活跃企税边界、小微财报申报清单](https://www.szboran.cn/guide/uk-ltd-dormant-vs-active-corporation-tax-hmrc-micro-entity/)
- [英国专利 UKIPO 与欧洲单一专利 UP/UPC 出海布局对照](https://www.szboran.cn/guide/uk-patent-ukipo-vs-epo-unitary-patent-upc-cross-border-guide/)
- [英国 VAT 差额征税：二手与翻新消费电子适用边界指南](https://www.szboran.cn/guide/uk-vat-margin-scheme-secondhand-refurbished-electronics-guide/)
- [美国 DOE 与加州 CEC 能效登记：充电器、适配器与小家电](https://www.szboran.cn/guide/us-doe-cec-energy-efficiency-charger-adapter-appliance-guide/)
- [美国 FDA I/II 类医疗器械工厂注册、列名与 510(k) 边界](https://www.szboran.cn/guide/us-fda-medical-device-class-i-ii-510k-establishment-listing/)
- [美国德州与佛州 LLC 特许税、年报截止日与销售税对照](https://www.szboran.cn/guide/us-texas-florida-llc-franchise-tax-annual-report-sales-tax/)
- [美国商标第 5–6 年 Section 8 与 Section 15 宣誓清单](https://www.szboran.cn/guide/uspto-trademark-section-8-15-incontestability-declaration-sop/)
- [Wayfair 欧美家居平台入驻：主体资质、产品责任险与 EDI 对接](https://www.szboran.cn/guide/wayfair-us-eu-supplier-onboarding-us-entity-insurance-edi/)

