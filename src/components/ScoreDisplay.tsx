import { cn } from "@/lib/utils";

interface Props {
  score: number;
  team: "left" | "right";
  teamName: string;
  isServer: boolean;
  align?: "left" | "right" | "center";
  className?: string;
  scoreClassName?: string;
}

export function ScoreDisplay({
  score,
  team,
  teamName,
  isServer,
  align = "center",
  className,
  scoreClassName,
}: Props) {
  const teamColor = team === "left" ? "text-team-left" : "text-team-right";

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-2",
        align === "left" && "items-start text-left",
        align === "right" && "items-end text-right",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div
        className={cn("flex min-w-0 items-center gap-2", align === "right" && "flex-row-reverse")}
      >
        <span
          className={cn("h-2 w-2 rounded-full", team === "left" ? "bg-team-left" : "bg-team-right")}
        />
        <span className={cn("truncate text-sm font-bold tracking-tight md:text-base", teamColor)}>
          {teamName}
        </span>
      </div>
      <span
        className={cn(
          "h-5 rounded-full px-2 text-[10px] font-semibold uppercase tracking-widest",
          isServer ? "bg-success/15 text-success" : "text-muted-foreground/70",
        )}
      >
        {isServer ? "Server" : "Receiver"}
      </span>
      <div
        className={cn(
          "score-number tabular-nums text-[5.25rem] md:text-[8.5rem]",
          teamColor,
          scoreClassName,
        )}
      >
        {score}
      </div>
      <div className={cn("flex gap-1.5", align === "right" && "flex-row-reverse")}>
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={cn(
              "h-2 w-2 rounded-full",
              index < Math.min(score % 5 || (score > 0 ? 5 : 0), 5)
                ? team === "left"
                  ? "bg-team-left"
                  : "bg-team-right"
                : "bg-muted",
            )}
          />
        ))}
      </div>
    </div>
  );
}
