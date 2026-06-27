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
    return value.filter((item): item is string => typeof item === "string").join(" • ");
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
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Extracted Research Claims
        </h2>
        <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
          {safeClaims.length}
        </span>
      </div>

      <div className="space-y-4">
        {safeClaims.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 text-lg">📋</div>
            <p className="text-gray-500 mt-2">No claims extracted yet.</p>
          </div>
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
              className="border border-blue-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-gradient-to-br from-white to-blue-50"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-bold text-blue-900 text-base">
                    {title || "Untitled claim"}
                  </div>
                  {topic && (
                    <div className="text-xs text-blue-600 font-semibold mt-1 bg-blue-100 inline-block px-2 py-1 rounded">
                      {topic}
                    </div>
                  )}
                </div>
                <span className="text-xl">📄</span>
              </div>

              <div className="border-t border-blue-100 pt-3 space-y-3">
                <div>
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Claim
                  </span>
                  <p className="text-gray-800 text-sm mt-1 leading-relaxed">
                    {mainClaim || "No claim provided."}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Evidence
                  </span>
                  {evidenceItems.length > 0 ? (
                    <ul className="mt-2 space-y-2 text-sm text-gray-700">
                      {evidenceItems.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-2 leading-relaxed">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                      No supporting evidence provided.
                    </p>
                  )}
                </div>

                {limitationsItems.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded p-3 mt-2">
                    <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
                      ⚠️ Limitations
                    </span>
                    <ul className="mt-2 space-y-2 text-sm text-red-700">
                      {limitationsItems.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-2 leading-relaxed">
                          <span className="text-red-500 mt-1">•</span>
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