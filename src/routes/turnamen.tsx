import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/turnamen")({
  component: Turnamen,
});

const tournaments = [
  {
    name: "All England 2024",
    matches: [
      { round: "R16", left: "Kevin / Marcus", right: "Liang / Wang", scoreL: 21, scoreR: 13 },
      { round: "R16", left: "Hendra / Ahsan", right: "Fajar / Rian", scoreL: 21, scoreR: 17 },
    ],
    bracket: [
      { round: "QF", team: "Kevin / Marcus" },
      { round: "QF", team: "Hendra / Ahsan" },
      { round: "SF", team: "TBD" },
    ],
  },
];

function Turnamen() {
  const t = tournaments[0];

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-foreground">Turnamen / Bracket</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Kelola turnamen dan bracket</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground">{t.name}</h2>
        </div>

        {/* Bracket view */}
        <div className="overflow-x-auto">
          <div className="flex gap-8 min-w-[500px]">
            {/* R16 */}
            <div className="space-y-3 flex-1">
              <h3 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">R16</h3>
              {t.matches.map((m, i) => (
                <div key={i} className="bg-surface rounded-lg p-3 border border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground font-medium">{m.left}</span>
                    <span className="text-primary font-bold">{m.scoreL}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">{m.right}</span>
                    <span className="text-muted-foreground">{m.scoreR}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* QF */}
            <div className="space-y-3 flex-1">
              <h3 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">QF</h3>
              {t.bracket.filter((b) => b.round === "QF").map((b, i) => (
                <div key={i} className="bg-surface rounded-lg p-3 border border-border">
                  <span className="text-sm text-foreground font-medium">{b.team}</span>
                </div>
              ))}
            </div>

            {/* SF */}
            <div className="space-y-3 flex-1">
              <h3 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">SF</h3>
              {t.bracket.filter((b) => b.round === "SF").map((b, i) => (
                <div key={i} className="bg-surface rounded-lg p-3 border border-border">
                  <span className="text-sm text-muted-foreground">{b.team}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
