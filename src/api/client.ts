export const API_URL = 'https://pokeapi.co/api/v2';
const TIMEOUT_MS = 20_000;

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(status === 404 ? 'Not found' : `Request failed (${status})`);
  }
}

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  signal?.addEventListener('abort', abort);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new ApiError(response.status);
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
