type Props = {
  agreements: string[];
};

export default function ConsensusPanel({
  agreements,
}: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="text-xl font-bold">
        Research Consensus
      </h2>

      <ul className="mt-3 list-disc pl-5">
        {agreements.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
    </div>
  );
}