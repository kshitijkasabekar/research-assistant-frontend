type Agreement = {
  papers: string[];
  claims: string[];
};

type Props = {
  agreements: Agreement[];
};

export default function ConsensusPanel({
  agreements,
}: Props) {
  return (
    <div className="border-2 border-green-200 rounded-lg p-6 bg-gradient-to-br from-white to-green-50 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-green-900 flex items-center gap-2">
          ✓ Research Consensus
        </h2>
        {agreements.length > 0 && (
          <span className="text-sm font-bold px-3 py-1 bg-green-100 text-green-800 rounded-full">
            {agreements.length} agreement{agreements.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {agreements.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-lg">—</div>
          <p className="text-gray-500 mt-2">No consensus found.</p>
        </div>
      ) : (
        agreements.map((agreement, index) => (
          <div
            key={index}
            className="border border-green-300 rounded-lg p-5 mb-4 bg-white hover:shadow-md transition-shadow"
          >
            <div className="mb-4">
              <h3 className="font-bold text-green-800 text-base mb-3 flex items-center gap-2">
                <span>📚</span> Supporting Papers
              </h3>
              <div className="flex flex-wrap gap-2">
                {agreement.papers.map((paper, i) => (
                  <span
                    key={i}
                    className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    {paper}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-green-100 pt-4">
              <h3 className="font-bold text-green-800 text-base mb-3 flex items-center gap-2">
                <span>💡</span> Agreed Claims
              </h3>
              <ul className="space-y-2">
                {agreement.claims.map((claim, i) => (
                  <li
                    key={i}
                    className="text-gray-700 text-sm flex items-start gap-2"
                  >
                    <span className="text-green-600 font-bold mt-0.5">•</span>
                    <span>{claim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
}