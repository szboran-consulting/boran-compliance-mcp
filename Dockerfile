FROM node:22-alpine

LABEL org.opencontainers.image.title="Boran Compliance MCP Server" \
      org.opencontainers.image.description="Zero-auth MCP bridge for EU VIES VAT, EU EOS & UK HMRC EORI, France ADEME EPR, 2027 EU Battery Passport, and EU GPSR checks" \
      org.opencontainers.image.source="https://github.com/szboran-consulting/boran-compliance-mcp" \
      org.opencontainers.image.licenses="MIT"

ENV NODE_ENV=production
WORKDIR /app

COPY --chown=node:node package.json ./
COPY --chown=node:node bin ./bin

USER node

ENTRYPOINT ["node", "/app/bin/cli.mjs"]
