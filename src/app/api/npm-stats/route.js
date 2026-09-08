import { NextResponse } from "next/server";

const PACKAGE_NAME = "nextjs-master-setup";

let cachedData = null;
let cacheTimestamp = 0;

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function GET() {
  try {
    // Return server-side cached response when available
    if (
      cachedData &&
      Date.now() - cacheTimestamp < CACHE_DURATION
    ) {
      return NextResponse.json(cachedData);
    }

    const [registryRes, downloadsRes] = await Promise.all([
      fetch(`https://registry.npmjs.org/${PACKAGE_NAME}`, {
        headers: {
          Accept: "application/json",
        },
        next: {
          revalidate: 600,
        },
      }),

      // IMPORTANT: last-month because UI says "downloads this month"
      fetch(
        `https://api.npmjs.org/downloads/point/last-month/${PACKAGE_NAME}`,
        {
          next: {
            revalidate: 600,
          },
        }
      ),
    ]);

    let registry = null;
    let downloads = null;

    if (registryRes.ok) {
      registry = await registryRes.json();
    }

    if (downloadsRes.ok) {
      downloads = await downloadsRes.json();
    }

    const latestVersion =
      registry?.["dist-tags"]?.latest ?? null;

    const description =
      registry?.description ?? null;

    const license =
      registry?.license ?? null;

    const lastPublished =
      latestVersion && registry?.time?.[latestVersion]
        ? registry.time[latestVersion]
        : null;

    const versionCount = registry?.versions
      ? Object.keys(registry.versions).length
      : 0;

    const author =
      registry?.author?.name ??
      registry?.maintainers?.[0]?.name ??
      null;

    const data = {
      ok: true,
      package: PACKAGE_NAME,

      downloads:
        typeof downloads?.downloads === "number"
          ? downloads.downloads
          : null,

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

    cachedData = data;
    cacheTimestamp = Date.now();

    return NextResponse.json(data, {
      headers: {
        "Cache-Control":
          "public, s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch (error) {
    console.error("[npm-stats] Fetch error:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Failed to fetch npm stats",
        downloads: null,
      },
      {
        status: 500,
      }
    );
  }
}