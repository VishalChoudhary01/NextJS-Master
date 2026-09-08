import { NextResponse } from "next/server";

const PACKAGE_NAME = "nextjs-master-setup";

let cachedData = null;
let cacheTimestamp = 0;

const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

async function fetchDownloads(period) {
  const response = await fetch(
    `https://api.npmjs.org/downloads/point/${period}/${PACKAGE_NAME}`,
    {
      next: {
        revalidate: 600,
      },
    }
  );

  if (!response.ok) {
    return null;
  }

  const data = await response.json();

  return {
    downloads:
      typeof data?.downloads === "number"
        ? data.downloads
        : null,
    start: data?.start ?? null,
    end: data?.end ?? null,
  };
}

export async function GET() {
  try {
    if (
      cachedData &&
      Date.now() - cacheTimestamp < CACHE_DURATION
    ) {
      return NextResponse.json(cachedData);
    }

    const [registryRes, lastDay, lastWeek, lastMonth] =
      await Promise.all([
        fetch(`https://registry.npmjs.org/${PACKAGE_NAME}`, {
          headers: {
            Accept: "application/json",
          },
          next: {
            revalidate: 600,
          },
        }),

        fetchDownloads("last-day"),
        fetchDownloads("last-week"),
        fetchDownloads("last-month"),
      ]);

    const registry = registryRes.ok
      ? await registryRes.json()
      : null;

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

      // Backward-compatible primary metric for the hero.
      downloads: lastMonth?.downloads ?? null,

      downloadPeriods: {
        lastDay,
        lastWeek,
        lastMonth,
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
        downloadPeriods: {
          lastDay: null,
          lastWeek: null,
          lastMonth: null,
        },
      },
      {
        status: 500,
      }
    );
  }
}