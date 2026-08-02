// src/lib/analytics.ts
"use client";

/**
 * PostHog adapter for jlos-rooms — mirrors the jlos-quickstart-ec pattern:
 *
 * - No-op until NEXT_PUBLIC_POSTHOG_KEY is configured (dev/preview sends nothing
 *   unless the key is provided, and pays no latency cost).
 * - Housing funnel events ONLY (allowlist below). The EC app owns
 *   `housing_service_click`; everything after the click is owned here.
 * - NO PII ever leaves the browser: property/search attributes and UTM tags only.
 *   Name, contact details, nationality, visa status etc. go to the lead store
 *   (Supabase via the EC API), never to analytics.
 * - Events are buffered while posthog-js lazy-loads so the first event of a hard
 *   page load (usually `property_view`) is not dropped.
 */

export const HOUSING_EVENTS = [
  "room_search",
  "property_view",
  "room_dm_click",
  "application_start",
  "application_submit",
] as const;

export type HousingEvent = (typeof HOUSING_EVENTS)[number];

/** The ONLY properties a housing funnel event may carry (allowlist, no PII). */
const ALLOWED_PROPS = [
  "property_id",
  "property_slug",
  "listing_id",
  "area",
  "station",
  "rent",
  "monthly_total_yen",
  "search_area",
  "search_price_max",
  "results_count",
  "channel", // dm channel chosen: copy | mailto | dm_link
  "environment",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "page_path",
] as const;

type AllowedProp = (typeof ALLOWED_PROPS)[number];
export type HousingEventProps = Partial<Record<AllowedProp, string | number | null>>;

type PostHogLike = {
  init: (key: string, options: Record<string, unknown>) => void;
  capture: (event: string, properties?: Record<string, unknown>) => void;
};

let client: PostHogLike | null = null;
let initPromise: Promise<void> | null = null;
const pending: Array<[string, Record<string, unknown>]> = [];
const PENDING_LIMIT = 20;

function config() {
  return {
    key: process.env.NEXT_PUBLIC_POSTHOG_KEY,
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.posthog.com",
  };
}

export function isAnalyticsEnabled(): boolean {
  return typeof window !== "undefined" && Boolean(config().key);
}

function environmentName(): string {
  const vercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  if (vercelEnv) return vercelEnv; // "production" | "preview" | "development"
  if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    return "development";
  }
  return process.env.NODE_ENV === "production" ? "unknown" : "development";
}

/** First-touch UTM capture: read once from the landing URL, keep for the session. */
const UTM_STORAGE_KEY = "jlos_rooms_utm";

export function captureUtmFromUrl(): void {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(UTM_STORAGE_KEY)) return; // first touch wins
    const params = new URLSearchParams(window.location.search);
    const utm = {
      utm_source: params.get("utm_source") || null,
      utm_medium: params.get("utm_medium") || null,
      utm_campaign: params.get("utm_campaign") || null,
    };
    if (utm.utm_source || utm.utm_medium || utm.utm_campaign) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
  } catch {
    // storage unavailable (private mode etc.) — attribution is best-effort
  }
}

export function storedUtm(): { utm_source: string | null; utm_medium: string | null; utm_campaign: string | null } {
  const empty = { utm_source: null, utm_medium: null, utm_campaign: null };
  if (typeof window === "undefined") return empty;
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

function initAnalytics(): Promise<void> {
  if (!isAnalyticsEnabled()) return Promise.resolve();
  if (!initPromise) {
    initPromise = (async () => {
      const { key, host } = config();
      const mod = await import("posthog-js");
      const posthog = mod.default as unknown as PostHogLike;
      posthog.init(key as string, {
        api_host: host,
        capture_pageview: false,
        autocapture: false,
        person_profiles: "identified_only",
        persistence: "localStorage",
        disable_session_recording: true,
      });
      client = posthog;
      while (pending.length > 0) {
        const [event, props] = pending.shift()!;
        posthog.capture(event, props);
      }
    })();
  }
  return initPromise;
}

/** Record a housing funnel event. Unknown properties are dropped (allowlist). */
export function trackHousing(event: HousingEvent, properties?: HousingEventProps): void {
  if (!isAnalyticsEnabled()) return;
  const utm = storedUtm();
  const merged: Record<string, unknown> = {
    environment: environmentName(),
    page_path: typeof window !== "undefined" ? window.location.pathname : null,
    ...utm,
    ...(properties ?? {}),
  };
  const safe: Record<string, unknown> = {};
  for (const key of ALLOWED_PROPS) {
    if (merged[key] !== undefined && merged[key] !== null && merged[key] !== "") {
      safe[key] = merged[key];
    }
  }
  if (client) {
    client.capture(event, safe);
  } else {
    if (pending.length < PENDING_LIMIT) pending.push([event, safe]);
    void initAnalytics();
  }
}
