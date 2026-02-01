import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchOpenApiSpec } from './github-fetcher.js';
import { parseIntegrationEndpoints } from './openapi-parser.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = join(__dirname, '..', 'tool-manifest.json');

interface ManifestEntry {
  method: string;
  path: string;
}

/// <summary> Normalizes a path by replacing path parameters with a generic placeholder </summary>
function normalizePath(path: string): string {
  return path.replace(/\{[^}]+\}/g, '{param}').toLowerCase();
}

async function main(): Promise<void> {
  // Load tool manifest
  const manifestRaw = await readFile(MANIFEST_PATH, 'utf-8');
  const manifest: Record<string, ManifestEntry> = JSON.parse(manifestRaw);

  // Fetch and parse OpenAPI spec
  const specJson = await fetchOpenApiSpec();
  const apiEndpoints = parseIntegrationEndpoints(specJson);

  // Build lookup sets
  const manifestSet = new Map<string, string>();
  for (const [toolName, entry] of Object.entries(manifest)) {
    const key = `${entry.method} ${normalizePath(entry.path)}`;
    manifestSet.set(key, toolName);
  }

  const apiSet = new Map<string, { method: string; path: string; summary: string }>();
  for (const ep of apiEndpoints) {
    const key = `${ep.method} ${normalizePath(ep.path)}`;
    apiSet.set(key, ep);
  }

  // Find missing endpoints (in API but not in MCP)
  const missing: Array<{ method: string; path: string; summary: string }> = [];
  for (const [key, ep] of apiSet) {
    if (!manifestSet.has(key)) {
      missing.push(ep);
    }
  }

  // Find extra tools (in MCP but not in API)
  const extra: Array<{ toolName: string; method: string; path: string }> = [];
  for (const [key, toolName] of manifestSet) {
    if (!apiSet.has(key)) {
      extra.push({ toolName, ...manifest[toolName] });
    }
  }

  // Report results
  console.log('\n=== Gameball Integration MCP - Sync Check ===\n');
  console.log(`API endpoints found: ${apiEndpoints.length}`);
  console.log(`MCP tools in manifest: ${Object.keys(manifest).length}`);

  if (missing.length === 0 && extra.length === 0) {
    console.log('\n  All endpoints are in sync!\n');
    process.exit(0);
  }

  if (missing.length > 0) {
    console.log(`\n  MISSING (${missing.length} endpoints in API but not in MCP):`);
    for (const ep of missing) {
      console.log(`    ${ep.method} ${ep.path} — ${ep.summary}`);
    }
  }

  if (extra.length > 0) {
    console.log(`\n  EXTRA (${extra.length} tools in MCP but not in API):`);
    for (const ep of extra) {
      console.log(`    ${ep.toolName}: ${ep.method} ${ep.path}`);
    }
  }

  console.log('');
  process.exit(missing.length > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(`[sync-check] Fatal error: ${err}`);
  process.exit(2);
});
