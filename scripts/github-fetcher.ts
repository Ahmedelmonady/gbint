import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';

const REPO = 'gameballers/gameball-docs';
const BRANCH = 'main';
const CACHE_DIR = join(homedir(), '.cache', 'gameball-integration-mcp');
const MANIFEST_FILE = join(CACHE_DIR, 'manifest.json');
const SPEC_FILE = join(CACHE_DIR, 'openapi.json');

interface CacheManifest {
  timestamp: number;
  commitSha: string;
}

function fetchWithToken(url: string, extraHeaders?: Record<string, string>): Promise<Response> {
  const headers: Record<string, string> = { 'User-Agent': 'gameball-integration-mcp', ...extraHeaders };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return fetch(url, { headers });
}

/// <summary> Gets the latest commit SHA on the main branch </summary>
async function getLatestCommitSha(): Promise<string> {
  const res = await fetchWithToken(`https://api.github.com/repos/${REPO}/commits/${BRANCH}`, {
    'Accept': 'application/vnd.github.sha',
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${res.statusText}`);
  return (await res.text()).trim();
}

/// <summary> Loads cached manifest and spec if they exist </summary>
async function loadCache(): Promise<{ manifest: CacheManifest | null; spec: string | null }> {
  try {
    const raw = await readFile(MANIFEST_FILE, 'utf-8');
    const manifest: CacheManifest = JSON.parse(raw);
    const spec = await readFile(SPEC_FILE, 'utf-8');
    return { manifest, spec };
  } catch {
    return { manifest: null, spec: null };
  }
}

/// <summary> Writes spec and manifest to cache </summary>
async function writeCache(commitSha: string, spec: string): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
  const manifest: CacheManifest = { timestamp: Date.now(), commitSha };
  await writeFile(SPEC_FILE, spec, 'utf-8');
  await writeFile(MANIFEST_FILE, JSON.stringify(manifest), 'utf-8');
}

/// <summary> Fetches the OpenAPI spec with commit SHA-based cache invalidation </summary>
export async function fetchOpenApiSpec(): Promise<string> {
  const cache = await loadCache();

  try {
    const latestSha = await getLatestCommitSha();

    if (cache.manifest?.commitSha === latestSha && cache.spec) {
      process.stderr.write(`[sync-check] Using cached spec (SHA: ${latestSha.slice(0, 7)})\n`);
      return cache.spec;
    }

    process.stderr.write(`[sync-check] Fetching fresh spec from GitHub (SHA: ${latestSha.slice(0, 7)})\n`);
    const rawUrl = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/api-reference/openapi.json`;
    const res = await fetchWithToken(rawUrl);
    if (!res.ok) throw new Error(`Failed to fetch OpenAPI spec: ${res.status}`);

    const spec = await res.text();
    await writeCache(latestSha, spec);
    return spec;
  } catch (err) {
    if (cache.spec) {
      process.stderr.write(`[sync-check] Fetch failed, using stale cache: ${err}\n`);
      return cache.spec;
    }
    throw err;
  }
}
