/**
 * Research Summary component - displays key statistics about the research
 */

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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatsCard
        label="Claims Found"
        value={claimsCount}
        icon="📋"
        color="blue"
      />
      <StatsCard
        label="Sources"
        value={sourcesCount}
        icon="📚"
        color="green"
      />
      <StatsCard
        label="Consensus"
        value={consensusCount}
        icon="✅"
        color="green"
      />
      <StatsCard
        label="Conflicts"
        value={conflictCount}
        icon="⚠️"
        color="red"
      />
    </div>
  );
}
