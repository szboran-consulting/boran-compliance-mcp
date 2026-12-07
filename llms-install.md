# Installing Boran Compliance MCP (`io.github.szboran-consulting/boran-compliance-mcp`)

This server provides **13 read-only EU & UK cross-border e-commerce compliance tools**, **4 JSON regulatory datasets**, and **3 compliance audit prompts** with **zero API keys or account registration required**.

## Option 1: Direct Remote Streamable HTTP (Recommended — No Local Runtime Needed)

Add the following entry to your MCP client settings (`cline_mcp_settings.json`, Cursor `.cursor/mcp.json`, Claude Desktop, Windsurf, or Antigravity):

```json
{
  "mcpServers": {
    "boran-compliance": {
      "url": "https://www.szboran.cn/mcp",
      "type": "streamableHttp"
    }
  }
}
```

Or via Claude Code CLI:

```bash
claude mcp add --transport http boran-compliance https://www.szboran.cn/mcp
```

## Option 2: Local Stdio Bridge (Node.js >= 18, Zero Dependencies)

If your MCP client only supports `stdio` transport:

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

## Verification Test

After adding the server, verify connectivity by calling `tools/list` (should return 13 tools) or running:

- `calculate_crossborder_vat` with `{"countryCode": "DE", "amount": 100, "mode": "net_to_gross"}`
- `check_eu_battery_passport_2027` with `{"category": "lmt_ebike"}`

No environment variables, secrets, or local state are required.
