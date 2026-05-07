import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/riwayat")({
  component: Riwayat,
});

const history = [
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 18, game: "Game 1", time: "Hari ini 10:30" },
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 16, game: "Game 2", time: "Hari ini 10:48" },
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 19, game: "Game 3", time: "Hari ini 11:08" },
  { left: "Fajar / Rian", right: "Liang / Wang", scoreL: 21, scoreR: 13, game: "Game 1", time: "Kemarin 14:00" },
  { left: "Ginting", right: "Momota", scoreL: 21, scoreR: 19, game: "Game 1", time: "Kemarin 16:30" },
];

function Riwayat() {
  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-foreground">Riwayat Pertandingan</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Semua riwayat pertandingan</p>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden divide-y divide-border">
        {history.map((m, i) => (
          <div key={i} className="flex items-center justify-between p-4 hover:bg-accent/30 transition-colors cursor-pointer">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-team-left shrink-0" />
                <span className="text-sm font-medium text-foreground truncate">{m.left}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-team-right shrink-0" />
                <span className="text-sm text-muted-foreground truncate">{m.right}</span>
              </div>
            </div>
            <div className="text-right shrink-0 ml-4">
              <span className="text-xl font-bold text-foreground">{m.scoreL} – {m.scoreR}</span>
              <div className="text-xs text-muted-foreground">{m.game} · {m.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
