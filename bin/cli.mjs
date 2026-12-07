#!/usr/bin/env node
// Zero-dependency MCP stdio-to-Streamable-HTTP bridge for https://www.szboran.cn/mcp
// Works out of the box with Claude Desktop, Claude Code, Cursor, Antigravity & Windsurf.
import { createInterface } from 'node:readline';

const ENDPOINT = process.env.BORAN_MCP_URL || 'https://www.szboran.cn/mcp';
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid JSON' } }) + '\n');
    return;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(req),
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (req && Object.prototype.hasOwnProperty.call(req, 'id')) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: req.id,
          error: { code: -32603, message: `Upstream MCP error: ${err?.message || 'network error'}` },
        }) + '\n'
      );
    }
  }
});
