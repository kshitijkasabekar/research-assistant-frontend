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
  const confidencePercent = confidence * 100;
  const confidenceColor =
    confidencePercent >= 80
      ? "bg-green-500"
      : confidencePercent >= 50
        ? "bg-blue-500"
        : "bg-yellow-500";

  return (
    <div className="border-2 border-blue-200 rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-blue-900">Research Verdict</h2>
        <span className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
          Key Finding
        </span>
      </div>

      <p className="text-lg font-semibold text-gray-800 mb-6 leading-relaxed">
        {verdict}
      </p>

      {/* Confidence Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Confidence</span>
          <span className="text-sm font-bold text-gray-800">
            {confidencePercent.toFixed(0)}%
          </span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`${confidenceColor} h-full rounded-full transition-all duration-500`}
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      <div className="border-t border-blue-100 pt-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Reasoning</h3>
        <p className="text-gray-700 leading-relaxed text-sm">
          {reasoning}
        </p>
      </div>
    </div>
  );
}