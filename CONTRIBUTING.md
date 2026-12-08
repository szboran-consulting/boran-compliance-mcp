# Contributing to Boran Compliance MCP

Thank you for helping improve open EU & global cross-border e-commerce compliance tooling!

## Running the 28-Vector Conformance Benchmark

```bash
# Verify stdio bridge syntax
node --check bin/cli.mjs

# Run all 28 conformance & live API vectors (Suites A, B, and C)
node benchmark/run.mjs --endpoint https://www.szboran.cn/mcp
```

## Guidelines

1. **Normative Citations**: Any regulatory logic change (VAT rates, EPR streams, Regulation (EU) 2023/1542 Battery Passport, EU GPSR (EU) 2023/988) must cite an official EUR-Lex CELEX number, national registry, or CEN-CENELEC/DIN specification.
2. **Non-Legal-Advice Disclaimer**: Every tool response must preserve the informational reference disclaimer (`subject to official government and marketplace review`).
3. **Zero PII & Zero Fees**: Never store natural-person PII, credentials, or commercial pricing in datasets or tool payloads.
4. **Pull Requests**: Keep changes focused, ensure `benchmark/run.mjs` passes 28/28, and reference related issues or official updates.
