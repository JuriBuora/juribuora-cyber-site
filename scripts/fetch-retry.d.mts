export function fetchWithRetry(
  url: string,
  options?: RequestInit,
  settings?: { attempts?: number; waitMs?: number; fetchImpl?: (url: string, options?: RequestInit) => Promise<Response> },
): Promise<Response>;
