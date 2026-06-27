type Conflict = {
  papers: string[];
  conflict: string;
};

type Props = {
  conflicts: Conflict[];
};

export default function ConflictPanel({
  conflicts,
}: Props) {
  return (
    <div className="border-2 border-red-200 rounded-lg p-6 bg-gradient-to-br from-white to-red-50 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-red-900 flex items-center gap-2">
          ⚠️ Research Conflicts
        </h2>
        {conflicts.length > 0 && (
          <span className="text-sm font-bold px-3 py-1 bg-red-100 text-red-800 rounded-full">
            {conflicts.length} conflict{conflicts.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {conflicts.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-400 text-lg">✓</div>
          <p className="text-gray-500 mt-2">No conflicts detected.</p>
        </div>
      ) : (
        conflicts.map((item, index) => (
          <div
            key={index}
            className="border border-red-300 rounded-lg p-5 mb-4 bg-white hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl text-red-600 flex-shrink-0">⚔️</span>
              <div className="flex-1">
                <h3 className="font-bold text-red-800 text-base mb-2">
                  Conflicting Papers
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.papers.map((paper, i) => (
                    <span
                      key={i}
                      className="inline-block bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {paper}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-red-100 pt-4">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">
                Analysis
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {item.conflict}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}