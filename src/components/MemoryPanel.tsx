"use client";

import type { MemoryHit } from "../types/research";
import ExpandableSection from "./ExpandableSection";

type Props = {
  items: MemoryHit[];
};

export default function MemoryPanel({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <ExpandableSection
      title="Related Prior Research"
      badge={String(items.length)}
      defaultOpen
    >
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={`${item.query}-${index}`}
            className="border border-slate-200 rounded-lg p-4 bg-slate-50"
          >
            <p className="text-sm font-semibold text-slate-900">{item.query}</p>
            <p className="text-sm text-slate-600 mt-2 line-clamp-4 whitespace-pre-wrap">
              {item.answer}
            </p>
            {item.distance != null && (
              <p className="text-xs text-slate-400 mt-2">
                Similarity distance: {item.distance.toFixed(3)}
              </p>
            )}
          </div>
        ))}
      </div>
    </ExpandableSection>
  );
}
