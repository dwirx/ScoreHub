import type { EventLog } from "@/lib/score-store";

interface Props {
  events: EventLog[];
  leftTeam: string;
  rightTeam: string;
}

export function EventLogPanel({ events, leftTeam, rightTeam }: Props) {
  if (events.length === 0) {
    return (
      <div className="text-center text-muted-foreground text-sm py-6">
        Belum ada event. Mulai bermain!
      </div>
    );
  }

  return (
    <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
      {events.map((event) => (
        <div key={event.id} className="flex items-center gap-3 text-sm py-1.5 px-2 rounded-md hover:bg-accent/50">
          <span className="text-muted-foreground text-xs w-14 shrink-0">{event.time}</span>
          <span className={`w-2 h-2 rounded-full shrink-0 ${event.team === "left" ? "bg-team-left" : "bg-team-right"}`} />
          <span className="text-foreground truncate">
            {event.team === "left" ? leftTeam : rightTeam}
          </span>
          <span className="text-muted-foreground ml-auto shrink-0">{event.type}</span>
          <span className="text-foreground font-mono text-xs shrink-0">
            {event.leftScore} - {event.rightScore}
          </span>
        </div>
      ))}
    </div>
  );
}
