type Conflict = {
  papers?: string[];
  conflict?: string;
  analysis?: string;
  description?: string;
};

type Props = {
  conflicts?: Conflict[] | string[] | null;
};

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === "string" && item.trim().length > 0
    );
  }
  if (typeof value === "string" && value.trim()) {
    return [value];
  }
  return [];
}

function normalizeConflicts(
  conflicts: Conflict[] | string[] | null | undefined
): { papers: string[]; conflict: string }[] {
  if (!Array.isArray(conflicts)) return [];

  return conflicts
    .map((item) => {
      if (typeof item === "string") {
        return { papers: [] as string[], conflict: item };
      }

      const papers = asStringList(item?.papers);
      const conflict =
        (typeof item?.conflict === "string" && item.conflict) ||
        (typeof item?.analysis === "string" && item.analysis) ||
        (typeof item?.description === "string" && item.description) ||
        "";

      if (!conflict && papers.length === 0) return null;
      return { papers, conflict: conflict || "Conflict details unavailable." };
    })
    .filter(
      (item): item is { papers: string[]; conflict: string } => item !== null
    );
}

export default function ConflictPanel({ conflicts }: Props) {
  const safeConflicts = normalizeConflicts(conflicts);

  return (
    <div className="border border-red-200 rounded-xl p-5 bg-white h-full">
      <div className="flex items-center justify-between mb-5 gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Conflicts</h2>
        {safeConflicts.length > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-red-800 rounded-md">
            {safeConflicts.length}
          </span>
        )}
      </div>

      {safeConflicts.length === 0 ? (
        <p className="text-slate-500 text-sm py-4">No conflicts detected.</p>
      ) : (
        safeConflicts.map((item, index) => (
          <div
            key={index}
            className="border border-red-100 rounded-lg p-4 mb-3 last:mb-0 bg-red-50/40"
          >
            {item.papers.length > 0 && (
              <>
                <h3 className="font-medium text-red-900 text-sm mb-2">
                  Conflicting papers
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.papers.map((paper, i) => (
                    <span
                      key={i}
                      className="inline-block bg-white border border-red-200 text-red-800 text-xs font-medium px-2.5 py-1 rounded-md"
                    >
                      {paper}
                    </span>
                  ))}
                </div>
              </>
            )}

            <h3 className="font-medium text-slate-700 text-xs uppercase tracking-wide mb-1.5">
              Analysis
            </h3>
            <p className="text-slate-700 text-sm leading-relaxed">
              {item.conflict}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
