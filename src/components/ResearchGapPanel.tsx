type ResearchGap = {
  title: string;
  description: string;
  importance: string;
  possible_future_work: string;
};

type Props = {
  gaps: ResearchGap[];
};

export default function ResearchGapPanel({
  gaps,
}: Props) {
  if (!gaps.length) {
    return (
      <div className="border rounded-lg p-4 bg-white shadow">
        <h2 className="text-xl font-bold mb-4">Research Gaps</h2>
        <p className="text-gray-500">No research gaps identified yet.</p>
      </div>
    );
  }

  return (

    <div className="border rounded-lg p-4 bg-white shadow">

      <h2 className="text-xl font-bold mb-4">
        Research Gaps
      </h2>

      {gaps.map((gap, idx) => (

        <div
          key={idx}
          className="border rounded-lg p-4 mb-4"
        >

          <h3 className="font-semibold text-blue-700">
            {gap.title}
          </h3>

          <p className="mt-2">
            {gap.description}
          </p>

          <p className="mt-3 text-orange-700">
            <strong>Importance:</strong> {gap.importance}
          </p>

          <p className="mt-3 text-green-700">
            <strong>Future Work:</strong> {gap.possible_future_work}
          </p>

        </div>

      ))}

    </div>

  );
}