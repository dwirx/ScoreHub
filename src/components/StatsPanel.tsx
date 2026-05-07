interface Props {
  leftTeam: string;
  rightTeam: string;
  leftScore: number;
  rightScore: number;
  rallyCount: number;
  stats: {
    left: { smashWinner: number; unforcedError: number; netKill: number };
    right: { smashWinner: number; unforcedError: number; netKill: number };
  };
}

function StatBar({ label, left, right }: { label: string; left: number; right: number }) {
  const total = left + right || 1;
  const leftPct = (left / total) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-team-left font-semibold">{left}</span>
        <span className="text-muted-foreground text-xs">{label}</span>
        <span className="text-team-right font-semibold">{right}</span>
      </div>
      <div className="flex h-1.5 rounded-full overflow-hidden bg-muted">
        <div className="bg-team-left transition-all" style={{ width: `${leftPct}%` }} />
        <div className="bg-team-right flex-1" />
      </div>
    </div>
  );
}

export function StatsPanel({ leftTeam, rightTeam, leftScore, rightScore, rallyCount, stats }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm font-bold">
        <span className="text-team-left">{leftTeam}</span>
        <span className="text-team-right">{rightTeam}</span>
      </div>

      <div className="space-y-3">
        <StatBar label="Total Point" left={leftScore} right={rightScore} />
        <StatBar label="Smash Winner" left={stats.left.smashWinner} right={stats.right.smashWinner} />
        <StatBar label="Unforced Error" left={stats.left.unforcedError} right={stats.right.unforcedError} />
        <StatBar label="Net Kill" left={stats.left.netKill} right={stats.right.netKill} />
        <StatBar label="Rally Terpanjang" left={rallyCount} right={rallyCount} />
      </div>
    </div>
  );
}
