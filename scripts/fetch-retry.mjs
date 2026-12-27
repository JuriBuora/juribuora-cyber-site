/**
 * fetch(), but a short hiccup on the other side is tried again.
 *
 * On 27 December 2026 a single 503 from GitHub made the publishing build fall
 * back to an older snapshot, which took that day's post off the live site.
 * Server errors, rate limits and dropped connections are retried. Anything
 * else, such as a 404, is an answer and is returned at once.
 */
const FIRST_WAIT_MS = Number(process.env.SYNC_RETRY_MS ?? 1000);

export async function fetchWithRetry(url, options, { attempts = 4, waitMs = FIRST_WAIT_MS, fetchImpl = globalThis.fetch } = {}) {
  for (let attempt = 1; ; attempt += 1) {
    const last = attempt === attempts;
    try {
      const response = await fetchImpl(url, options);
      if (last || (response.status < 500 && response.status !== 429)) return response;
    } catch (error) {
      if (last) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, waitMs * 2 ** (attempt - 1)));
  }
}
