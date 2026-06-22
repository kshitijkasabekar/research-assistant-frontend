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
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">
        Research Conflicts
      </h2>

      {conflicts.length === 0 ? (
        <p className="text-gray-500">
          No conflicts detected.
        </p>
      ) : (
        conflicts.map((item, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 mb-4 bg-red-50"
          >
            <h3 className="font-semibold text-red-700 mb-2">
              Conflicting Papers
            </h3>

            <ul className="list-disc ml-5 mb-4">
              {item.papers.map((paper, i) => (
                <li key={i}>{paper}</li>
              ))}
            </ul>

            <h3 className="font-semibold text-gray-900 mb-2">
              Conflict Analysis
            </h3>

            <p className="text-gray-700">
              {item.conflict}
            </p>
          </div>
        ))
      )}
    </div>
  );
}