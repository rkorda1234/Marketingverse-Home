// Shared protection for every endpoint that calls a paid Google API.
// Files in api/ that start with "_" are not exposed as routes by Vercel.
//
// Rules (from the Nov 2026 Gemini incident write-up):
//  - same-site only: the browser's Origin/Referer host must match the host the
//    request was sent to, and that host must be one of ours
//  - per-visitor and per-instance rate limits (in memory, best effort; pair with
//    a Vercel Firewall rate-limit rule and a Google Cloud quota for hard limits)
//  - small request bodies only
//  - never return internal error details
//  - the key is read ONLY from GEMINI_API_KEY (never a VITE_ variable, which
//    Vite would copy into the public JavaScript bundle)

// The site is served from home.the-marketingverse.com; the apex and www domains
// 301-redirect there (Vercel → Settings → Domains). Keep this list in sync.
const PRODUCTION_HOSTS = new Set([
  'home.the-marketingverse.com',
  'the-marketingverse.com',
  'www.the-marketingverse.com',
  'marketingverse-home.vercel.app',
]);
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);
// Vercel preview URLs for this project and team only, e.g.
// marketingverse-home-abc123-ricardo-korda-s-projects.vercel.app
// marketingverse-home-git-<branch>-ricardo-korda-s-projects.vercel.app
const PREVIEW_HOST = /^marketingverse-home-[a-z0-9-]+-ricardo-korda-s-projects\.vercel\.app$/;

export const MAX_BODY_BYTES = 16 * 1024;

const PER_MINUTE = 6;
const PER_HOUR = 40;
const INSTANCE_PER_HOUR = 300;

type Bucket = { minuteCount: number; hourCount: number; minuteTs: number; hourTs: number };
const visitors = new Map<string, Bucket>();
let instance = { count: 0, ts: Date.now() };

export function json(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}

function hostnameOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function isOurHost(hostname: string): boolean {
  return PRODUCTION_HOSTS.has(hostname) || LOCAL_HOSTS.has(hostname) || PREVIEW_HOST.test(hostname);
}

/** True only when a page on one of our own hosts made this request. */
export function isSameSite(req: Request): boolean {
  const requestHost = hostnameOf(req.url);
  const callerHost = hostnameOf(req.headers.get('origin')) ?? hostnameOf(req.headers.get('referer'));
  if (!requestHost || !callerHost) return false;
  return callerHost === requestHost && isOurHost(requestHost);
}

function clientIp(req: Request): string {
  return (
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'unknown'
  );
}

/** Returns null when allowed, or the number of seconds to wait. */
export function rateLimit(req: Request): number | null {
  const now = Date.now();

  if (now - instance.ts > 3_600_000) instance = { count: 0, ts: now };
  if (instance.count >= INSTANCE_PER_HOUR) return Math.ceil((instance.ts + 3_600_000 - now) / 1000);

  const ip = clientIp(req);
  const b = visitors.get(ip) ?? { minuteCount: 0, hourCount: 0, minuteTs: now, hourTs: now };
  if (now - b.minuteTs > 60_000) { b.minuteCount = 0; b.minuteTs = now; }
  if (now - b.hourTs > 3_600_000) { b.hourCount = 0; b.hourTs = now; }

  if (b.hourCount >= PER_HOUR) return Math.ceil((b.hourTs + 3_600_000 - now) / 1000);
  if (b.minuteCount >= PER_MINUTE) return Math.ceil((b.minuteTs + 60_000 - now) / 1000);

  b.minuteCount++;
  b.hourCount++;
  visitors.set(ip, b);
  instance.count++;

  // Keep memory bounded on long-lived instances.
  if (visitors.size > 5000) {
    for (const [key, v] of visitors) {
      if (now - v.hourTs > 3_600_000) visitors.delete(key);
    }
  }
  return null;
}

/**
 * Runs every common check. Returns a Response to send back if the request must
 * be rejected, or the parsed JSON body if it may continue.
 */
export async function guard(req: Request): Promise<{ reject: Response } | { body: any }> {
  if (req.method !== 'POST') return { reject: json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' }) };
  if (!isSameSite(req)) return { reject: json({ error: 'Forbidden.' }, 403) };

  const declared = Number(req.headers.get('content-length') || '0');
  if (declared > MAX_BODY_BYTES) return { reject: json({ error: 'Request too large.' }, 413) };

  const wait = rateLimit(req);
  if (wait !== null) {
    return {
      reject: json({ error: 'Too many requests. Please wait a moment and try again.' }, 429, { 'Retry-After': String(wait) }),
    };
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return { reject: json({ error: 'Invalid request.' }, 400) };
  }
  if (raw.length > MAX_BODY_BYTES) return { reject: json({ error: 'Request too large.' }, 413) };

  try {
    return { body: JSON.parse(raw) };
  } catch {
    return { reject: json({ error: 'Invalid request.' }, 400) };
  }
}

/** Server-only key. Never fall back to a VITE_ variable. */
export function geminiKey(): string | null {
  return process.env.GEMINI_API_KEY || null;
}
