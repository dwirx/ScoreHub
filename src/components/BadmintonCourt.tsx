interface Props {
  server: "left" | "right";
  rallyCount: number;
}

export function BadmintonCourt({ server, rallyCount }: Props) {
  return (
    <div className="relative w-full aspect-[2/1] max-w-[500px] mx-auto">
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Court background */}
        <rect x="10" y="10" width="380" height="180" rx="4" fill="var(--court)" stroke="var(--court-line)" strokeWidth="2" />

        {/* Center line */}
        <line x1="200" y1="10" x2="200" y2="190" stroke="var(--court-line)" strokeWidth="2" />

        {/* Net */}
        <line x1="200" y1="5" x2="200" y2="195" stroke="var(--court-line)" strokeWidth="3" strokeDasharray="4 3" />

        {/* Service lines */}
        <line x1="80" y1="10" x2="80" y2="190" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="320" y1="10" x2="320" y2="190" stroke="var(--court-line)" strokeWidth="1" />

        {/* Center service lines */}
        <line x1="10" y1="100" x2="200" y2="100" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="200" y1="100" x2="390" y2="100" stroke="var(--court-line)" strokeWidth="1" />

        {/* Doubles sidelines */}
        <line x1="10" y1="30" x2="390" y2="30" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="10" y1="170" x2="390" y2="170" stroke="var(--court-line)" strokeWidth="1" />

        {/* Players - Left side */}
        <circle cx="120" cy="70" r="14" fill="var(--team-left)" opacity="0.9" />
        <text x="120" y="74" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">K</text>
        <circle cx="60" cy="140" r="14" fill="var(--team-left)" opacity="0.9" />
        <text x="60" y="144" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">M</text>

        {/* Players - Right side */}
        <circle cx="280" cy="70" r="14" fill="var(--team-right)" opacity="0.9" />
        <text x="280" y="74" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">H</text>
        <circle cx="340" cy="140" r="14" fill="var(--team-right)" opacity="0.9" />
        <text x="340" y="144" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">A</text>

        {/* Shuttlecock trajectory */}
        <path d="M130,75 Q200,40 270,75" fill="none" stroke="var(--court-line)" strokeWidth="1.5" strokeDasharray="6 3" opacity="0.6" />

        {/* Server indicator */}
        {server === "left" ? (
          <circle cx="120" cy="70" r="18" fill="none" stroke="var(--court-line)" strokeWidth="2" opacity="0.7" />
        ) : (
          <circle cx="280" cy="70" r="18" fill="none" stroke="var(--court-line)" strokeWidth="2" opacity="0.7" />
        )}
      </svg>

      {/* Rally counter overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-muted-foreground text-[10px] uppercase tracking-wider">Rally</div>
        <div className="score-number text-foreground text-2xl">{rallyCount}</div>
      </div>
    </div>
  );
}
