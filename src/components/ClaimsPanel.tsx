type Claim = {
  paper: string;
  topic: string;
  claim: string;
  evidence: string;
  limitations: string;
};

type Props = {
  claims: Claim[];
};

export default function ClaimsPanel({
  claims,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-semibold mb-4">
        Extracted Research Claims
      </h2>

      <div className="space-y-4">

        {claims.length === 0 && (
          <div className="text-gray-500">
            No claims extracted yet.
          </div>
        )}

        {claims.map((claim, index) => (
          <div
            key={index}
            className="border rounded-lg p-4"
          >
            <div className="font-semibold text-blue-700">
              {claim.paper}
            </div>

            <div className="text-sm text-gray-500 mb-3">
              {claim.topic}
            </div>

            <div className="mb-2">
              <span className="font-medium">
                Claim:
              </span>
              <div>{claim.claim}</div>
            </div>

            <div className="mb-2">
              <span className="font-medium">
                Evidence:
              </span>
              <div>{claim.evidence}</div>
            </div>

            <div>
              <span className="font-medium">
                Limitations:
              </span>
              <div className="text-red-600">
                {claim.limitations}
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}