import { NextResponse } from "next/server";

/**
 * Next.js Route Handler — GET /api/npm-stats
 *
 * Fetches package metadata from the npm registry AND download counts,
 * then returns a combined response.
 *
 * npm APIs used:
 *   1. Registry metadata: https://registry.npmjs.org/:package
 *      - Returns: name, description, versions, dist-tags, time, license, etc.
 *   2. Download counts: https://api.npmjs.org/downloads/point/last-month/:package
 *      - Returns: { downloads: number, package: string, start: string, end: string }
 *
 * Route Handlers in Next.js:
 *   - File: app/api/npm-stats/route.js
 *   - URL:  /api/npm-stats
 *   - Export named functions: GET, POST, PUT, DELETE, etc.
 *   - Runs on the server (Node.js runtime), not in the browser
 *   - Can safely access env vars, databases, and external APIs
 *   - Returns NextResponse or plain Response objects
 */

const PACKAGE_NAME = "nextjs-master-setup";

// Cache for 10 minutes to avoid hammering npm APIs
let cachedData = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function GET() {
  try {
    // Return cached data if fresh
    if (cachedData && Date.now() - cacheTimestamp < CACHE_DURATION) {
      return NextResponse.json(cachedData);
    }

    // Fetch both endpoints in parallel
    const [registryRes, downloadsRes] = await Promise.all([
      fetch(`https://registry.npmjs.org/${PACKAGE_NAME}`, {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 600 }, // Next.js ISR: revalidate every 10 minutes
      }),
      fetch(`https://api.npmjs.org/downloads/point/last-day/${PACKAGE_NAME}`),
    ]);

    // Parse registry metadata
    let registry = null;
    if (registryRes.ok) {
      registry = await registryRes.json();
    }

    // Parse download counts
    let downloads = null;
    if (downloadsRes.ok) {
      downloads = await downloadsRes.json();
    }

    // Extract useful fields from registry
    const latestVersion = registry?.["dist-tags"]?.latest ?? null;
    const description = registry?.description ?? null;
    const license = registry?.license ?? null;
    const lastPublished = registry?.time?.[latestVersion] ?? null;
    const versionCount = registry?.versions ? Object.keys(registry.versions).length : 0;
    const author = registry?.author?.name ?? registry?.maintainers?.[0]?.name ?? null;

    // Build combined response
    const data = {
      ok: true,
      package: PACKAGE_NAME,
      downloads: downloads?.downloads ?? 0,
      downloadPeriod: {
        start: downloads?.start ?? null,
        end: downloads?.end ?? null,
      },
      registry: {
        latestVersion,
        description,
        license,
        lastPublished,
        versionCount,
        author,
      },
      timestamp: new Date().toISOString(),
    };

    // Update cache
    cachedData = data;
    cacheTimestamp = Date.now();

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch (error) {
    console.error("[npm-stats] Fetch error:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Failed to fetch npm stats",
        downloads: 0,
      },
      { status: 500 }
    );
  }
}
