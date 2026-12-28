import "server-only";

/**
 * Best-effort rate limit held in memory. Each server instance keeps its own
 * count, so treat this as a speed bump. See the README for stronger options.
 */
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (now - times[times.length - 1] > windowMs) hits.delete(k);
    if (hits.size > 5000) hits.clear();
  }
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= max) return true;
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export function clientIp(request: Request): string {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

/** Browsers always send Origin on POST. Anything missing or foreign is refused. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Reads a JSON body, refusing anything larger than maxBytes. */
export async function readJson(request: Request, maxBytes: number): Promise<unknown | null> {
  if (!request.headers.get("content-type")?.includes("application/json")) return null;
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}
