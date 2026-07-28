type ResearchGap = {
  title: string;
  description: string;
  importance: string;
  possible_future_work: string;
};

type Props = {
  gaps: ResearchGap[];
};

export default function ResearchGapPanel({ gaps }: Props) {
  if (!gaps.length) {
    return (
      <div className="border border-slate-200 rounded-xl p-6 bg-white">
        <h2 className="text-xl font-semibold mb-2 text-slate-900">
          Research Gaps
        </h2>
        <p className="text-slate-500 text-sm">
          No research gaps identified yet.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-slate-200 rounded-xl p-6 bg-white">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Research Gaps</h2>
        <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
          {gaps.length}
        </span>
      </div>

      <div className="space-y-4">
        {gaps.map((gap, idx) => (
          <div
            key={idx}
            className="border border-slate-200 rounded-lg p-5 bg-slate-50/50"
          >
            <h3 className="font-semibold text-slate-900">{gap.title}</h3>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              {gap.description}
            </p>
            <p className="mt-3 text-sm text-amber-900">
              <span className="font-medium">Importance:</span> {gap.importance}
            </p>
            <p className="mt-2 text-sm text-green-900">
              <span className="font-medium">Future work:</span>{" "}
              {gap.possible_future_work}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
