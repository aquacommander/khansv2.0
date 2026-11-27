/**
 * Simple in-memory rate limiter for the public AI demos.
 *
 * Limits are per server instance. That's fine for a single Node server; on a
 * serverless/multi-instance host, swap this for a shared store (e.g. Upstash
 * Redis) so the limits hold across instances.
 */
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = Number(process.env.DEMO_RATE_LIMIT_PER_10_MIN ?? 15);
const PER_DAY = Number(process.env.DEMO_DAILY_LIMIT ?? 500);

const hits = new Map<string, { count: number; reset: number }>();
let day = { count: 0, reset: Date.now() + 24 * 60 * 60 * 1000 };

export type LimitResult = { ok: true } | { ok: false; reason: string; retryAfterSec: number };

export function checkDemoLimit(ip: string): LimitResult {
  const now = Date.now();

  if (now > day.reset) day = { count: 0, reset: now + 24 * 60 * 60 * 1000 };
  if (day.count >= PER_DAY) {
    return {
      ok: false,
      reason: "The live demo has hit its daily limit. Please try again tomorrow.",
      retryAfterSec: Math.ceil((day.reset - now) / 1000),
    };
  }

  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
  } else if (entry.count >= PER_IP) {
    return {
      ok: false,
      reason: "You've sent a lot of messages quickly. Please wait a few minutes and try again.",
      retryAfterSec: Math.ceil((entry.reset - now) / 1000),
    };
  } else {
    entry.count++;
  }

  day.count++;
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
  }
  return { ok: true };
}
