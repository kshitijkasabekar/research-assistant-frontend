type Conflict = {
  claim_1: string;
  claim_2: string;
  comment: string;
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
          No conflicting evidence found.
        </p>
      ) : (
        conflicts.map((conflict, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 mb-4 bg-red-50"
          >
            <h3 className="font-semibold text-red-700 mb-2">
              Claim A
            </h3>

            <p className="mb-4">
              {conflict.claim_1}
            </p>

            <h3 className="font-semibold text-red-700 mb-2">
              Claim B
            </h3>

            <p className="mb-4">
              {conflict.claim_2}
            </p>

            <h3 className="font-semibold text-gray-900 mb-2">
              Analysis
            </h3>

            <p>
              {conflict.comment}
            </p>
          </div>
        ))
      )}
    </div>
  );
}