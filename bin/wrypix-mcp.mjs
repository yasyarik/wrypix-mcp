#!/usr/bin/env node
// Lightweight zero-dependency stdio <-> Streamable HTTP proxy for https://wrypix.com/mcp
import readline from 'node:readline';

const ENDPOINT = process.env.WRYPIX_MCP_URL || 'https://wrypix.com/mcp';
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: trimmed,
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text && text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    let id = null;
    try { id = JSON.parse(trimmed).id ?? null; } catch {}
    if (id !== null) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id,
        error: { code: -32000, message: String(err?.message || err) },
      }) + '\n');
    }
  }
});
