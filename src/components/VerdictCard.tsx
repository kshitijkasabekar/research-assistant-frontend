type Props = {
  verdict: string;
  confidence: number;
  reasoning: string;
};

export default function VerdictCard({
  verdict,
  confidence,
  reasoning,
}: Props) {
  const confidencePercent = Math.round(confidence * 100);
  const confidenceColor =
    confidencePercent >= 80
      ? "bg-green-500"
      : confidencePercent >= 50
        ? "bg-blue-500"
        : "bg-amber-500";

  return (
    <div className="border border-blue-200 rounded-xl p-6 bg-white h-full">
      <div className="flex items-center justify-between mb-4 gap-3">
        <h2 className="text-xl font-semibold text-slate-900">
          Research Verdict
        </h2>
        <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-800 rounded-md shrink-0">
          Key finding
        </span>
      </div>

      <p className="text-base font-medium text-slate-800 mb-6 leading-relaxed">
        {verdict}
      </p>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">Confidence</span>
          <span className="text-sm font-semibold text-slate-800 tabular-nums">
            {confidencePercent}%
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`${confidenceColor} h-full rounded-full transition-all duration-500`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4">
        <h3 className="text-sm font-medium text-slate-600 mb-2">Reasoning</h3>
        <p className="text-slate-700 leading-relaxed text-sm">{reasoning}</p>
      </div>
    </div>
  );
}
