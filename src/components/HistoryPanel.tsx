"use client";

import { useEffect, useState } from "react";
import { fetchHistory } from "../services/api";
import { UnauthorizedError } from "../services/auth";
import type { HistoryItem } from "../types/research";
import ExpandableSection from "./ExpandableSection";

type Props = {
  onSelectQuery: (query: string) => void;
};

export default function HistoryPanel({ onSelectQuery }: Props) {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const history = await fetchHistory(20);
        if (!cancelled) {
          setItems(history);
        }
      } catch (err) {
        if (!cancelled && !(err instanceof UnauthorizedError)) {
          setError(
            err instanceof Error ? err.message : "Failed to load history"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ExpandableSection
      title="Research History"
      badge={items.length > 0 ? String(items.length) : undefined}
    >
      {loading && (
        <p className="text-slate-500 text-sm">Loading history…</p>
      )}
      {error && (
        <p className="text-sm text-red-700">{error}</p>
      )}
      {!loading && !error && items.length === 0 && (
        <p className="text-slate-500 text-sm">No prior research yet</p>
      )}
      {!loading && items.length > 0 && (
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {items.map((item, index) => (
            <button
              key={`${item.query}-${index}`}
              type="button"
              onClick={() => onSelectQuery(item.query)}
              className="w-full text-left border border-slate-200 rounded-lg p-3 hover:bg-blue-50 hover:border-blue-200 transition"
            >
              <p className="font-semibold text-sm text-slate-900 line-clamp-2">
                {item.query}
              </p>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2 whitespace-pre-wrap">
                {item.answer}
              </p>
            </button>
          ))}
        </div>
      )}
    </ExpandableSection>
  );
}
