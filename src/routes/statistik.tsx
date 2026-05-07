import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/statistik")({
  component: Statistik,
});

function StatBarHorizontal({ label, left, right, leftLabel, rightLabel }: {
  label: string; left: number; right: number; leftLabel: string; rightLabel: string;
}) {
  const total = left + right || 1;
  const leftPct = (left / total) * 100;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-team-left font-bold text-lg">{left}</span>
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-team-right font-bold text-lg">{right}</span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-muted">
        <div className="bg-team-left transition-all rounded-l-full" style={{ width: `${leftPct}%` }} />
        <div className="bg-team-right flex-1 rounded-r-full" />
      </div>
    </div>
  );
}

function Statistik() {
  const leftTeam = "Kevin / Marcus";
  const rightTeam = "Hendra / Ahsan";

  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-3xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-foreground">Statistik Match</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Analisis performa pertandingan</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 lg:p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-bold text-team-left border-b-2 border-team-left pb-1">{leftTeam}</span>
          <span className="text-xs text-muted-foreground">Game 1</span>
          <span className="text-sm font-bold text-team-right border-b-2 border-team-right pb-1">{rightTeam}</span>
        </div>

        <div className="space-y-5">
          <StatBarHorizontal label="Smash Winner" left={8} right={6} leftLabel={leftTeam} rightLabel={rightTeam} />
          <StatBarHorizontal label="Unforced Error" left={3} right={5} leftLabel={leftTeam} rightLabel={rightTeam} />
          <StatBarHorizontal label="Net Kill" left={4} right={3} leftLabel={leftTeam} rightLabel={rightTeam} />
          <StatBarHorizontal label="Rally Terpanjang" left={28} right={24} leftLabel={leftTeam} rightLabel={rightTeam} />
          <StatBarHorizontal label="Penguasaan Rally" left={56} right={44} leftLabel={leftTeam} rightLabel={rightTeam} />
        </div>
      </div>
    </div>
  );
}
