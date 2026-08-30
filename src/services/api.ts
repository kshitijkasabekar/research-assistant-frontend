import type { HistoryItem } from "../types/research";

const DEFAULT_API_URL = "http://localhost:8000";

export function getApiUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL;
  return url.replace(/\/$/, "");
}

export async function fetchHistory(
  limit = 20
): Promise<HistoryItem[]> {
  const res = await fetch(`${getApiUrl()}/history?limit=${limit}`);

  if (!res.ok) {
    throw new Error(`Failed to load history: ${res.status}`);
  }

  const data = (await res.json()) as { items?: HistoryItem[] };
  return Array.isArray(data.items) ? data.items : [];
}
