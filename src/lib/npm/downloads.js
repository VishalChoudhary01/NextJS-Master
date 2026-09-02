/**
 * npm Data Layer — §37
 *
 * Responsibilities: request, timeout, response validation,
 * number validation, error handling, cache/revalidation.
 *
 * Architecture:
 *   Server component → getNpmStats() → npm APIs
 *   → validate → cache/revalidate → Hero → AnimatedNumber
 */

const PACKAGE_NAME = "nextjs-master-setup";
const DOWNLOADS_URL = `https://api.npmjs.org/downloads/point/last-week/${PACKAGE_NAME}`;
const REGISTRY_URL = `https://registry.npmjs.org/${PACKAGE_NAME}`;
const TIMEOUT_MS = 5000;

// In-memory cache (survives across requests in the same server process)
let cache = { data: null, timestamp: 0 };
const CACHE_TTL = 3600 * 1000; // 1 hour

/**
 * Fetch download count + latest version from npm APIs.
 *
 * @returns {Promise<{ downloads: number | null, version: string | null, ok: boolean }>}
 */
export async function getNpmStats() {
  const now = Date.now();

  // Return cached data if fresh
  if (cache.data !== null && now - cache.timestamp < CACHE_TTL) {
    return cache.data;
  }

  try {
    // Fetch both endpoints in parallel
    const [downloadsRes, registryRes] = await Promise.all([
      fetchWithTimeout(DOWNLOADS_URL),
      fetchWithTimeout(REGISTRY_URL),
    ]);

    // Parse downloads
    let downloads = null;
    if (downloadsRes.ok) {
      const json = await downloadsRes.json();
      if (typeof json?.downloads === "number" && Number.isFinite(json.downloads)) {
        downloads = Math.max(0, Math.floor(json.downloads));
      }
    }

    // Parse version from registry
    let version = null;
    if (registryRes.ok) {
      const json = await registryRes.json();
      version = json?.["dist-tags"]?.latest ?? null;
    }

    const result = { downloads, version, ok: downloads !== null || version !== null };
    cache = { data: result, timestamp: now };
    return result;
  } catch {
    return { downloads: null, version: null, ok: false };
  }
}

/**
 * Fetch with timeout.
 */
async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return res;
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}
