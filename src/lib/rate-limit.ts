const buckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter(
    (ts) => now - ts < windowMs
  );

  if (timestamps.length >= limit) {
    buckets.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return { allowed: true, remaining: limit - timestamps.length };
}

export function clearRateLimits(): void {
  buckets.clear();
}
