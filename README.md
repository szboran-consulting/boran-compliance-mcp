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
- [速卖通欧洲本地仓店铺合规核查：欧代标签、包装法与电池法避坑](https://www.szboran.cn/guide/aliexpress-eu-local-warehouse-gpsr-and-epr-audit-checklist/)
- [澳大利亚 RCM 与 EESS 电气认证中文指南：本地责任供应商核验要点](https://www.szboran.cn/guide/australia-rcm-eess-acma-electrical-and-wireless-seller-guide/)
- [奥地利 EPR 按季下号节点、授权代表公证与包装/WEEE 并行清单](https://www.szboran.cn/guide/austria-epr-quarterly-grant-packaging-weee-and-ar-notary-guide/)
- [比利时 VAT 境外卖家注册、税务代表与安特卫普清关递延实操](https://www.szboran.cn/guide/belgium-vat-foreign-seller-fiscal-rep-and-antwerp-clearance/)
- [巴西市场准入中文指南：INPI 商标、ANATEL 无线与 INMETRO 认证](https://www.szboran.cn/guide/brazil-inpi-trademark-anatel-inmetro-latam-entry-zh-guide/)
- [加拿大商标（CIPO）注册周期、审查意见与亚马逊加拿大站备案指南](https://www.szboran.cn/guide/canada-cipo-trademark-registration-timeline-and-amazon-ca/)
- [加拿大 GST/HST 与非居民进口商（NRI）清关税务中文实操指南](https://www.szboran.cn/guide/canada-gst-hst-nri-importer-and-amazon-ca-compliance-zh-guide/)
- [厦门与苏州跨境电商综试区海外仓建设与品牌出海扶持申报口径](https://www.szboran.cn/guide/china-xiamen-suzhou-cross-border-ecommerce-overseas-policy/)
- [韩国 Coupang 本土店入驻合规清单：韩国公司、KC 认证与商标备案](https://www.szboran.cn/guide/coupang-korea-local-store-kc-cert-and-entity-entry-guide/)
- [波兰与捷克中欧仓 VAT 同步申报：跨国调拨清单与税局问询应对](https://www.szboran.cn/guide/czech-poland-cee-vat-inventory-sync-and-audit-response-guide/)
- [欧盟新电池法三大类别判定实操：便携、LMT 与工业电池对照表](https://www.szboran.cn/guide/eu-battery-passport-portable-vs-lmt-vs-industrial-test-table/)
- [欧盟 CE EMC 电磁兼容（2014/30/EU）技术卷宗与符合性声明清单](https://www.szboran.cn/guide/eu-ce-emc-2014-30-eu-technical-file-and-doc-audit-checklist/)
- [欧盟商标（EUIPO）公告期遭遇异议怎么应对？共存协议与答辩清单](https://www.szboran.cn/guide/eu-euipo-trademark-opposition-and-letter-of-consent-guide/)
- [欧盟 GPSR 24 国语言说明书与安全警示对照：分站投放清单](https://www.szboran.cn/guide/eu-gpsr-24-official-languages-manual-translation-matrix/)
- [欧盟微塑料限制法规 (EU) 2023/2055 过渡期时间表：美妆与玩具核对](https://www.szboran.cn/guide/eu-microplastics-2023-2055-glitter-cosmetics-toys-timeline/)
- [北欧四国（瑞典、芬兰、挪威、丹麦）包装与 WEEE 环保登记对比](https://www.szboran.cn/guide/eu-nordic-epr-sweden-finland-norway-denmark-packaging-weee/)
- [欧盟 OSS 季度申报退货冲红与跨期更正实操：漏报补救清单](https://www.szboran.cn/guide/eu-oss-quarterly-return-credit-note-and-correction-guide/)
- [法国 PFAS 限制法案（2025-188）与欧盟 PFHxA 新规：服装厨具排查清单](https://www.szboran.cn/guide/eu-pfas-restriction-france-2025-188-textile-cookware-guide/)
- [欧盟维修权指令 (EU) 2024/1799 与法国可维修性指数落地时间表](https://www.szboran.cn/guide/eu-right-to-repair-2024-1799-and-france-repairability-index/)
- [欧盟 RoHS、REACH SVHC 与 SCIP 数据库通报：跨境硬件供应链自查](https://www.szboran.cn/guide/eu-rohs-reach-svhc-scip-database-reporting-for-sellers/)
- [法国公司注册后首年运维日历：CFE 地方税、TVA、URSSAF 与年报](https://www.szboran.cn/guide/france-company-urssaf-cfe-tva-first-year-maintenance-calendar/)
- [法国软装家具 EPR（Ecomaison/Valdelia）IDU 登记与年报清单](https://www.szboran.cn/guide/france-epr-furniture-eco-mobilier-valdelia-idu-filing-guide/)
- [德国电池法（BattG）Stiftung EAR 品牌变更、容量增项与年度申报](https://www.szboran.cn/guide/germany-battery-law-battg-stiftung-ear-brand-change-sop/)
- [德国 VAT 与欧盟 B2B 汇总申报（ZM）实操：跨国调拨核对清单](https://www.szboran.cn/guide/germany-vat-moss-to-oss-transition-and-b2b-ec-sales-list/)
- [空气净化器与加湿器出海欧美手册：LVD/EMC、EPREL、WEEE 与 FCC](https://www.szboran.cn/guide/industry-handbook-air-purifier-humidifier-hepa-eu-us-guide/)
- [扫地机器人与无线吸尘器出海欧美手册：CRA 联网安全、电池法与 WEEE](https://www.szboran.cn/guide/industry-handbook-cordless-vacuum-robot-mop-eu-us-guide/)
- [消费级无人机与航拍玩具出海欧美手册：欧盟 C0/C1 标、RED 与 CPC](https://www.szboran.cn/guide/industry-handbook-drone-rc-toy-camera-eu-us-compliance/)
- [电动牙刷与冲牙器出海欧美合规手册：防水电池、FDA、CE 与 WEEE](https://www.szboran.cn/guide/industry-handbook-electric-toothbrush-water-flosser-eu-us/)
- [电动升降桌与实木家具出海欧美手册：EUDR 零毁林、法国 Eco-mobilier 与 UL](https://www.szboran.cn/guide/industry-handbook-furniture-standing-desk-eu-eudr-us-guide/)
- [锂电链锯与割草机出海欧美合规手册：新机械法规 2023/1230、噪声与电池法](https://www.szboran.cn/guide/industry-handbook-garden-chainsaw-lawnmower-eu-us-guide/)
- [露营帐篷与户外睡袋出海欧美合规手册：法国 ASL、阻燃标与 PFAS](https://www.szboran.cn/guide/industry-handbook-outdoor-tent-sleeping-bag-camping-eu-us/)
- [瑜伽垫与居家健身器材出海欧美手册：REACH 邻苯、法国 ASL 与 GPSR](https://www.szboran.cn/guide/industry-handbook-yoga-mat-resistance-band-fitness-eu-us/)
- [爱尔兰 VAT 注册、进口递延与英欧双仓分流申报实操清单](https://www.szboran.cn/guide/ireland-vat-postponed-accounting-and-amazon-uk-eu-split-guide/)
- [意大利 SRL 本土公司注册实操：PEC 邮箱、商事登记与税号衔接](https://www.szboran.cn/guide/italy-srl-company-formation-pec-camera-di-commercio-guide/)
- [德国与中欧 Kaufland 平台入驻实操：VAT、LUCID 与合规审核清单](https://www.szboran.cn/guide/kaufland-germany-cee-marketplace-vat-lucid-and-ean-entry/)
- [马来西亚 Sdn Bhd 公司注册与 SSM 查册指南：东南亚出海主体参考](https://www.szboran.cn/guide/malaysia-sdn-bhd-ssm-company-search-and-ecommerce-setup/)
- [荷兰进口 VAT 递延（Art. 23）与鹿特丹清关：非欧盟主体实操边界](https://www.szboran.cn/guide/netherlands-art23-import-vat-deferment-and-eori-clearance-guide/)
- [荷兰 BV 本土公司注册流程：公证设立、KvK 登记与 BTW 激活](https://www.szboran.cn/guide/netherlands-bv-company-formation-kvk-notary-and-btw-guide/)
- [波兰 BDO 环保号共用授权代表机制、适用品类与年度申报边界](https://www.szboran.cn/guide/poland-bdo-epr-shared-ar-number-and-annual-report-checklist/)
- [瑞典与北欧商标怎么选？单一国注册与欧盟商标 EUIPO 保护边界对比](https://www.szboran.cn/guide/sweden-and-nordic-trademark-national-vs-euipo-selection-guide/)
- [瑞士 VAT 跨境电商登记条件、税务代表委任与非欧盟清关清单](https://www.szboran.cn/guide/switzerland-vat-fiscal-rep-and-postal-customs-clearance-guide/)
- [Temu 欧洲半托管合规核对清单：欧代标签、包装法与本地仓要求](https://www.szboran.cn/guide/temu-eu-semi-managed-gpsr-epr-and-local-warehouse-checklist/)
- [英国 CBAM 2027 碳边境机制前瞻：适用行业与欧盟 CBAM 差异对照](https://www.szboran.cn/guide/uk-cbam-2027-carbon-border-mechanism-eu-comparison-guide/)
- [英国包装 EPR 小型生产者门槛判断、数据留存与 RAM 分级实操](https://www.szboran.cn/guide/uk-epr-packaging-ram-data-reporting-and-small-producer-rules/)
- [英国 Ltd 公司新规：ECCTA 董事身份核验、确认陈述书与地址合规](https://www.szboran.cn/guide/uk-ltd-confirmation-statement-eccta-identity-verification/)
- [英国 VAT 逾期记分制与 HMRC 补报申诉实操：MTD 报错排查清单](https://www.szboran.cn/guide/uk-vat-late-filing-penalty-points-and-hmrc-appeal-sop/)
- [美国 CPSC eFiling 2026 电子归档清关 SOP：CPC 证书与 CBP 对接](https://www.szboran.cn/guide/us-cpsc-efiling-pga-message-set-cbp-customs-clearance-sop/)
- [美国 FCC SDoC 与 FCC ID 认证怎么分？蓝牙/Wi-Fi 卖家自查清单](https://www.szboran.cn/guide/us-fcc-sdoc-vs-fcc-id-wireless-rf-certification-seller-guide/)
- [美国商标下证后第 5–6 年宣誓（Section 8 & 15）使用证据与审计应对](https://www.szboran.cn/guide/us-trademark-section-8-and-15-maintenance-specimen-audit/)
- [越南 CR 标志与 QCVN 技术法规准入指南：电器、无线与玩具品类清单](https://www.szboran.cn/guide/vietnam-cr-mark-qcvn-electrical-and-toy-import-compliance/)
