type Agreement = {
  papers?: string[];
  claims?: string[];
  agreement?: string;
  text?: string;
};

type Props = {
  agreements?: Agreement[] | string[] | null;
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

function normalizeAgreements(
  agreements: Agreement[] | string[] | null | undefined
): { papers: string[]; claims: string[] }[] {
  if (!Array.isArray(agreements)) return [];

  return agreements
    .map((item) => {
      if (typeof item === "string") {
        return { papers: [] as string[], claims: [item] };
      }

      const papers = asStringList(item?.papers);
      const claims = asStringList(
        item?.claims ?? item?.agreement ?? item?.text
      );

      if (papers.length === 0 && claims.length === 0) {
        return null;
      }

      return { papers, claims };
    })
    .filter((item): item is { papers: string[]; claims: string[] } => item !== null);
}

export default function ConsensusPanel({ agreements }: Props) {
  const safeAgreements = normalizeAgreements(agreements);

  return (
    <div className="border border-green-200 rounded-xl p-5 bg-white h-full">
      <div className="flex items-center justify-between mb-5 gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Consensus</h2>
        {safeAgreements.length > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 bg-green-50 text-green-800 rounded-md">
            {safeAgreements.length}
          </span>
        )}
      </div>

      {safeAgreements.length === 0 ? (
        <p className="text-slate-500 text-sm py-4">No consensus found yet.</p>
      ) : (
        safeAgreements.map((agreement, index) => (
          <div
            key={index}
            className="border border-green-100 rounded-lg p-4 mb-3 last:mb-0 bg-green-50/40"
          >
            {agreement.papers.length > 0 && (
              <>
                <h3 className="font-medium text-green-900 text-sm mb-2">
                  Supporting papers
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {agreement.papers.map((paper, i) => (
                    <span
                      key={i}
                      className="inline-block bg-white border border-green-200 text-green-800 text-xs font-medium px-2.5 py-1 rounded-md"
                    >
                      {paper}
                    </span>
                  ))}
                </div>
              </>
            )}

            {agreement.claims.length > 0 && (
              <>
                <h3 className="font-medium text-green-900 text-sm mb-2">
                  Agreed claims
                </h3>
                <ul className="space-y-1.5">
                  {agreement.claims.map((claim, i) => (
                    <li
                      key={i}
                      className="text-slate-700 text-sm flex items-start gap-2"
                    >
                      <span className="text-green-600 mt-1.5 shrink-0 h-1 w-1 rounded-full bg-green-600" />
                      <span>{claim}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}
