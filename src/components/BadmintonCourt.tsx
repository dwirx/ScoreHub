import { cn } from "@/lib/utils";
import type { CourtPlayer, ServiceInfo, TeamSide } from "@/lib/score-store";

interface Props {
  rallyCount: number;
  serviceInfo: ServiceInfo;
  className?: string;
  showRally?: boolean;
}

type PlayerPoint = CourtPlayer & { x: number; y: number };

function playerPoint(player: CourtPlayer): PlayerPoint {
  const x = player.side === "left" ? 108 : 292;
  const y =
    player.side === "left"
      ? player.court === "right"
        ? 140
        : 60
      : player.court === "right"
        ? 60
        : 140;

  return { ...player, x, y };
}

function teamColor(side: TeamSide) {
  return side === "left" ? "var(--team-left)" : "var(--team-right)";
}

function teamTextColor(side: TeamSide) {
  return side === "left" ? "var(--team-left-foreground)" : "var(--team-right-foreground)";
}

export function BadmintonCourt({ rallyCount, serviceInfo, className, showRally = true }: Props) {
  const players = [...serviceInfo.leftPlayers, ...serviceInfo.rightPlayers].map(playerPoint);
  const server = players.find((player) => player.isServer);
  const receiver = players.find((player) => player.isReceiver);
  const servicePath =
    server && receiver
      ? `M${server.x},${server.y} Q200,${serviceInfo.servingCourt === "right" ? 38 : 162} ${receiver.x},${receiver.y}`
      : "M130,75 Q202,38 270,75";

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[2/1] w-full max-w-[560px] overflow-hidden rounded-xl border border-court-line/25 bg-[radial-gradient(circle_at_50%_35%,oklch(0.44_0.12_155),var(--court))] p-2 shadow-[inset_0_1px_0_oklch(1_0_0/0.12),0_24px_60px_-34px_oklch(0_0_0/0.8)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 400 200"
        className="h-full w-full drop-shadow-[0_16px_18px_oklch(0_0_0/0.28)]"
      >
        <defs>
          <linearGradient id="courtDepth" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.42 0.12 155)" />
            <stop offset="100%" stopColor="oklch(0.28 0.09 155)" />
          </linearGradient>
        </defs>

        {/* Court background */}
        <rect
          x="10"
          y="10"
          width="380"
          height="180"
          rx="4"
          fill="url(#courtDepth)"
          stroke="var(--court-line)"
          strokeWidth="2"
        />

        {/* Court texture */}
        <path
          d="M30 26H370M30 58H370M30 132H370M30 174H370"
          stroke="var(--court-line)"
          strokeWidth="0.4"
          opacity="0.16"
        />
        <path
          d="M42 16V184M358 16V184"
          stroke="var(--court-line)"
          strokeWidth="0.4"
          opacity="0.16"
        />

        {/* Center line */}
        <line x1="200" y1="10" x2="200" y2="190" stroke="var(--court-line)" strokeWidth="2" />

        {/* Net */}
        <line
          x1="200"
          y1="5"
          x2="200"
          y2="195"
          stroke="var(--court-line)"
          strokeWidth="3"
          strokeDasharray="4 3"
        />

        {/* Service lines */}
        <line x1="80" y1="10" x2="80" y2="190" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="320" y1="10" x2="320" y2="190" stroke="var(--court-line)" strokeWidth="1" />

        {/* Center service lines */}
        <line x1="10" y1="100" x2="200" y2="100" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="200" y1="100" x2="390" y2="100" stroke="var(--court-line)" strokeWidth="1" />

        {/* Doubles sidelines */}
        <line x1="10" y1="30" x2="390" y2="30" stroke="var(--court-line)" strokeWidth="1" />
        <line x1="10" y1="170" x2="390" y2="170" stroke="var(--court-line)" strokeWidth="1" />

        {/* Singles side boundaries */}
        {serviceInfo.mode === "singles" && (
          <>
            <line x1="10" y1="42" x2="390" y2="42" stroke="var(--court-line)" strokeWidth="2" />
            <line x1="10" y1="158" x2="390" y2="158" stroke="var(--court-line)" strokeWidth="2" />
            <line
              x1="10"
              y1="30"
              x2="390"
              y2="30"
              stroke="var(--court-line)"
              strokeWidth="1"
              opacity="0.18"
            />
            <line
              x1="10"
              y1="170"
              x2="390"
              y2="170"
              stroke="var(--court-line)"
              strokeWidth="1"
              opacity="0.18"
            />
          </>
        )}

        {/* Shuttlecock trajectory */}
        <path
          d={servicePath}
          fill="none"
          stroke="var(--court-line)"
          strokeWidth="1.5"
          strokeDasharray="6 3"
          opacity="0.78"
        />
        <path
          d={
            receiver
              ? `M${receiver.x},${receiver.y} l${receiver.side === "right" ? -9 : 9},-2 l${receiver.side === "right" ? 5 : -5},8`
              : "M270,75 l-9,-2 l5,8"
          }
          fill="none"
          stroke="var(--court-line)"
          strokeWidth="1.5"
          opacity="0.78"
        />

        {/* Players */}
        {players.map((player) => (
          <g key={`${player.side}-${player.id}`}>
            {(player.isServer || player.isReceiver) && (
              <circle
                cx={player.x}
                cy={player.y}
                r={18}
                fill="none"
                stroke={player.isServer ? "var(--success)" : "var(--court-line)"}
                strokeWidth="2"
                opacity="0.85"
              />
            )}
            <circle
              cx={player.x}
              cy={player.y}
              r="14"
              fill={teamColor(player.side)}
              opacity="0.95"
            />
            <text
              x={player.x}
              y={player.y + 4}
              textAnchor="middle"
              fill={teamTextColor(player.side)}
              fontSize="11"
              fontWeight="bold"
            >
              {player.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Rally counter overlay */}
      {showRally && (
        <div className="absolute left-1/2 top-1/2 rounded-lg border border-white/10 bg-background/70 px-3 py-2 text-center shadow-[inset_0_1px_0_oklch(1_0_0/0.08)] backdrop-blur-md -translate-x-1/2 -translate-y-1/2">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Rally</div>
          <div className="score-number text-2xl text-foreground">{rallyCount}</div>
        </div>
      )}
    </div>
  );
}
