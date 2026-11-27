/**
 * Rate limiter for the public AI demos (cost/abuse guard).
 *
 * - If Upstash Redis is configured (UPSTASH_REDIS_REST_URL/TOKEN, or the
 *   KV_REST_API_URL/TOKEN names Vercel's Upstash integration sets), limits are
 *   shared across every server instance — use this on Vercel/serverless.
 * - Otherwise it falls back to an in-memory limiter, which only holds per
 *   instance. Fine for local dev or a single Node server.
 */
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const PER_IP = Number(process.env.DEMO_RATE_LIMIT_PER_10_MIN ?? 15);
const PER_DAY = Number(process.env.DEMO_DAILY_LIMIT ?? 500);

const IP_REASON = "You've sent a lot of messages quickly. Please wait a few minutes and try again.";
const DAY_REASON = "The live demo has hit its daily limit. Please try again tomorrow.";

export type LimitResult = { ok: true } | { ok: false; reason: string; retryAfterSec: number };

/* ---------- Shared (Upstash) ---------- */

const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

const shared =
  redisUrl && redisToken
    ? (() => {
        const redis = new Redis({ url: redisUrl, token: redisToken });
        return {
          ip: new Ratelimit({
            redis,
            limiter: Ratelimit.slidingWindow(PER_IP, "10 m"),
            prefix: "rightnow:demo:ip",
          }),
          day: new Ratelimit({
            redis,
            limiter: Ratelimit.fixedWindow(PER_DAY, "1 d"),
            prefix: "rightnow:demo:day",
          }),
        };
      })()
    : null;

function retryAfter(reset: number) {
  return Math.max(1, Math.ceil((reset - Date.now()) / 1000));
}

/* ---------- Fallback (in-memory, per instance) ---------- */

const hits = new Map<string, { count: number; reset: number }>();
let day = { count: 0, reset: Date.now() + DAY_MS };

function checkInMemory(ip: string): LimitResult {
  const now = Date.now();

  if (now > day.reset) day = { count: 0, reset: now + DAY_MS };
  if (day.count >= PER_DAY) return { ok: false, reason: DAY_REASON, retryAfterSec: retryAfter(day.reset) };

  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
  } else if (entry.count >= PER_IP) {
    return { ok: false, reason: IP_REASON, retryAfterSec: retryAfter(entry.reset) };
  } else {
    entry.count++;
  }

  day.count++;
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
  }
  return { ok: true };
}

/* ---------- Public API ---------- */

export async function checkDemoLimit(ip: string): Promise<LimitResult> {
  if (!shared) return checkInMemory(ip);

  try {
    // Per-visitor first, so one noisy visitor can't burn the site-wide budget.
    const perIp = await shared.ip.limit(ip);
    if (!perIp.success) return { ok: false, reason: IP_REASON, retryAfterSec: retryAfter(perIp.reset) };

    const perDay = await shared.day.limit("all");
    if (!perDay.success) return { ok: false, reason: DAY_REASON, retryAfterSec: retryAfter(perDay.reset) };

    return { ok: true };
  } catch (err) {
    // Redis unreachable: don't take the demo down, but keep a guard in place.
    console.error("[demo] rate limiter unavailable, using in-memory fallback", err);
    return checkInMemory(ip);
  }
}
