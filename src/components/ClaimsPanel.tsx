type Claim = {
  paper?: string;
  topic?: string;
  claim?: string;
  evidence?: string | string[];
  limitations?: string | string[];
  "Main claim"?: string;
  main_claim?: string;
  "Supporting evidence"?: string | string[];
  supporting_evidence?: string | string[];
  Limitations?: string | string[];
  limitations_list?: string | string[];
};

type Props = {
  claims: Claim[];
};

function normalizeText(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    return value
      .filter((item): item is string => typeof item === "string")
      .join(" • ");
  }
  return "";
}

function normalizeList(value: unknown): string[] {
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

export default function ClaimsPanel({ claims }: Props) {
  const safeClaims = claims ?? [];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Extracted Claims
        </h2>
        <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-800 rounded-md">
          {safeClaims.length}
        </span>
      </div>

      <div className="space-y-4">
        {safeClaims.length === 0 && (
          <p className="text-slate-500 text-sm py-4">No claims extracted yet.</p>
        )}

        {safeClaims.map((claim, index) => {
          const title = normalizeText(claim.paper);
          const topic = normalizeText(claim.topic);
          const mainClaim = normalizeText(
            claim.claim ?? claim["Main claim"] ?? claim.main_claim
          );
          const evidenceItems = normalizeList(
            claim.evidence ??
              claim["Supporting evidence"] ??
              claim.supporting_evidence
          );
          const limitationsItems = normalizeList(
            claim.limitations ??
              claim["Limitations"] ??
              claim.limitations_list
          );

          return (
            <div
              key={index}
              className="border border-slate-200 rounded-lg p-5 bg-slate-50/50"
            >
              <div className="mb-3">
                <div className="font-semibold text-slate-900 text-base">
                  {title || "Untitled claim"}
                </div>
                {topic && (
                  <div className="text-xs text-blue-700 font-medium mt-1.5 bg-blue-50 inline-block px-2 py-1 rounded-md">
                    {topic}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 pt-3 space-y-3">
                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Claim
                  </span>
                  <p className="text-slate-800 text-sm mt-1 leading-relaxed">
                    {mainClaim || "No claim provided."}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Evidence
                  </span>
                  {evidenceItems.length > 0 ? (
                    <ul className="mt-2 space-y-2 text-sm text-slate-700">
                      {evidenceItems.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-2 leading-relaxed">
                          <span className="text-blue-600 mt-1.5 shrink-0 h-1 w-1 rounded-full bg-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                      No supporting evidence provided.
                    </p>
                  )}
                </div>

                {limitationsItems.length > 0 && (
                  <div className="bg-red-50 border border-red-100 rounded-lg p-3 mt-2">
                    <span className="text-xs font-semibold text-red-700 uppercase tracking-wide">
                      Limitations
                    </span>
                    <ul className="mt-2 space-y-2 text-sm text-red-800">
                      {limitationsItems.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-2 leading-relaxed">
                          <span className="mt-1.5 shrink-0 h-1 w-1 rounded-full bg-red-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
