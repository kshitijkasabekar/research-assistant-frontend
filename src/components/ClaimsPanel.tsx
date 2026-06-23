type Claim = {
  paper: string;
  topic: string;
  claim: string;
  evidence: string;
  limitations: string;
};

type Props = {
  claims: Claim[];
};

export default function ClaimsPanel({
  claims,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Extracted Research Claims
        </h2>
        <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
          {claims.length}
        </span>
      </div>

      <div className="space-y-4">
        {claims.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 text-lg">📋</div>
            <p className="text-gray-500 mt-2">No claims extracted yet.</p>
          </div>
        )}

        {claims.map((claim, index) => (
          <div
            key={index}
            className="border border-blue-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-gradient-to-br from-white to-blue-50"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-bold text-blue-900 text-base">
                  {claim.paper}
                </div>
                <div className="text-xs text-blue-600 font-semibold mt-1 bg-blue-100 inline-block px-2 py-1 rounded">
                  {claim.topic}
                </div>
              </div>
              <span className="text-xl">📄</span>
            </div>

            <div className="border-t border-blue-100 pt-3 space-y-3">
              <div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                  Claim
                </span>
                <p className="text-gray-800 text-sm mt-1 leading-relaxed">
                  {claim.claim}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                  Evidence
                </span>
                <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                  {claim.evidence}
                </p>
              </div>

              {claim.limitations && (
                <div className="bg-red-50 border border-red-200 rounded p-3 mt-2">
                  <span className="text-xs font-bold text-red-700 uppercase tracking-wide">
                    ⚠️ Limitations
                  </span>
                  <p className="text-red-700 text-sm mt-1 leading-relaxed">
                    {claim.limitations}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}