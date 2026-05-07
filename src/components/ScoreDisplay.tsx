interface Props {
  score: number;
  team: "left" | "right";
  teamName: string;
  isServer: boolean;
}

export function ScoreDisplay({ score, team, teamName, isServer }: Props) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-2">
        <span className={`text-sm font-bold ${team === "left" ? "text-team-left" : "text-team-right"}`}>
          {teamName}
        </span>
      </div>
      {isServer && (
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Server</span>
      )}
      <div className={`score-number text-7xl md:text-9xl ${team === "left" ? "text-team-left" : "text-team-right"}`}>
        {score}
      </div>
    </div>
  );
}
