# Security & Privacy Policy

## Supported Versions

| Version | Endpoint / Package | Security Updates |
|---|---|---|
| `1.2.x` | `https://www.szboran.cn/mcp` & stdio bridge | Supported |

## Stateless & GDPR-Safe Architecture

- **Zero Credentials / Zero Sessions**: The remote Streamable HTTP endpoint (`https://www.szboran.cn/mcp`) requires no API keys, cookies, or user sessions.
- **No Persistent Query Logging**: Incoming JSON-RPC compliance lookups (VAT, EORI, EPR IDU, SIREN) are proxied statelessly to official public government APIs without retaining personal data.
- **PII Stripping**: Corporate registry responses from the French Government Open API (`recherche-entreprises.api.gouv.fr`) intentionally strip natural-person officer/director names and dates of birth, returning corporate metadata only.

## Reporting a Vulnerability

Please report security issues privately via GitHub Security Advisories on this repository or by emailing the security contact listed at `https://www.szboran.cn/en/`. We acknowledge reports within 48 hours and publish fixes without exposing user data.
