import { spawnSync } from "node:child_process";
import { describe, expect, it, vi } from "vitest";
import { fetchWithRetry } from "../../scripts/fetch-retry.mjs";

const answer = (status: number) => new Response("x", { status });
const sync = (ci: string) =>
  spawnSync(
    process.execPath,
    ["--import", "data:text/javascript,globalThis.fetch=async()=>new Response('x',{status:503})", "scripts/sync-jekyll-content.mjs"],
    { encoding: "utf8", env: { ...process.env, CI: ci, SYNC_RETRY_MS: "1" } },
  );

describe("content sync when GitHub is unwell", () => {
  it("tries again after a server error or a dropped connection", async () => {
    const fetchImpl = vi.fn().mockResolvedValueOnce(answer(503)).mockRejectedValueOnce(new Error("reset")).mockResolvedValueOnce(answer(200));
    expect((await fetchWithRetry("u", {}, { fetchImpl, waitMs: 1 })).status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it("takes a 404 as the answer, and gives up after four attempts", async () => {
    const missing = vi.fn().mockResolvedValue(answer(404));
    expect((await fetchWithRetry("u", {}, { fetchImpl: missing, waitMs: 1 })).status).toBe(404);
    expect(missing).toHaveBeenCalledTimes(1);
    const down = vi.fn().mockResolvedValue(answer(503));
    expect((await fetchWithRetry("u", {}, { fetchImpl: down, waitMs: 1 })).status).toBe(503);
    expect(down).toHaveBeenCalledTimes(4);
  });

  it("stops the publishing build rather than publishing an older copy, but lets a local build carry on", () => {
    const publishing = sync("true");
    expect(publishing.status).toBe(1);
    expect(publishing.stderr).toContain("live site stays as it is");
    const local = sync("");
    expect(local.status).toBe(0);
    expect(local.stderr).toContain("using existing snapshot instead");
  });
});
