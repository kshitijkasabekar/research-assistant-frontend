import type { HistoryItem } from "../types/research";
import {
  getAuthHeaders,
  notifyUnauthorized,
  UnauthorizedError,
} from "./auth";
import { getApiUrl } from "./config";

export { getApiUrl };

export async function fetchHistory(
  limit = 20
): Promise<HistoryItem[]> {
  const res = await fetch(`${getApiUrl()}/history?limit=${limit}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (res.status === 401) {
    notifyUnauthorized();
    throw new UnauthorizedError();
  }

  if (!res.ok) {
    throw new Error(`Failed to load history: ${res.status}`);
  }

  const data = (await res.json()) as { items?: HistoryItem[] };
  return Array.isArray(data.items) ? data.items : [];
}
