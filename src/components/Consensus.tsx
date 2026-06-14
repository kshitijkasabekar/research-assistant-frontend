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
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">
        Research Consensus
      </h2>

      {agreements.length === 0 ? (
        <p className="text-gray-500">
          No consensus found.
        </p>
      ) : (
        agreements.map((agreement, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 mb-4 bg-gray-50"
          >
            <h3 className="font-semibold text-blue-700 mb-2">
              Supporting Papers
            </h3>

            <ul className="list-disc pl-5 mb-4">
              {agreement.papers.map((paper, i) => (
                <li key={i}>{paper}</li>
              ))}
            </ul>

            <h3 className="font-semibold text-green-700 mb-2">
              Agreed Claims
            </h3>

            <ul className="list-disc pl-5">
              {agreement.claims.map((claim, i) => (
                <li key={i}>{claim}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}