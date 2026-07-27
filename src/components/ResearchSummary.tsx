import StatsCard from "./StatsCard";

type Props = {
  claimsCount: number;
  sourcesCount: number;
  consensusCount: number;
  conflictCount: number;
};

export default function ResearchSummary({
  claimsCount,
  sourcesCount,
  consensusCount,
  conflictCount,
}: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <StatsCard label="Claims" value={claimsCount} color="blue" />
      <StatsCard label="Sources" value={sourcesCount} color="green" />
      <StatsCard label="Consensus" value={consensusCount} color="green" />
      <StatsCard label="Conflicts" value={conflictCount} color="red" />
    </div>
  );
}
