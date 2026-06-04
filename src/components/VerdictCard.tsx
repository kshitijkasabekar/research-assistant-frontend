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
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold">
        Research Verdict
      </h2>

      <div className="mt-2 text-lg">
        {verdict}
      </div>

      <div className="mt-2">
        Confidence: {(confidence * 100).toFixed(0)}%
      </div>

      <p className="mt-4 text-gray-700">
        {reasoning}
      </p>
    </div>
  );
}