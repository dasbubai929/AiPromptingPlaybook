/**
 * Simple in-memory sliding-window rate limiter.
 *
 * Suitable for a single-node deployment. State is per-process, so it resets on
 * restart and is not shared across multiple instances. For multi-instance
 * deployments, back this with a shared store (e.g. Redis/KV).
 */

const buckets = new Map<string, number[]>();

/**
 * Record an attempt for `key` and report whether the caller is now rate limited.
 * @param key         Bucket identifier (e.g. `contact:1.2.3.4`).
 * @param maxRequests Maximum allowed requests within the window.
 * @param windowMs    Window length in milliseconds.
 * @returns true when the request should be rejected (limit exceeded).
 */
export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) || []).filter((t) => now - t < windowMs);

  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps);
    return true; // limited
  }

  timestamps.push(now);
  buckets.set(key, timestamps);

  // Opportunistic cleanup to bound memory use.
  if (buckets.size > 10_000) {
    for (const [k, ts] of buckets) {
      if (ts.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }

  return false;
}