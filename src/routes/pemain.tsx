import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pemain")({
  component: Pemain,
});

const players = [
  { name: "Kevin Sanjaya", team: "Kevin / Marcus", wins: 12, losses: 3 },
  { name: "Marcus Gideon", team: "Kevin / Marcus", wins: 12, losses: 3 },
  { name: "Hendra Setiawan", team: "Hendra / Ahsan", wins: 10, losses: 5 },
  { name: "Mohammad Ahsan", team: "Hendra / Ahsan", wins: 10, losses: 5 },
  { name: "Fajar Alfian", team: "Fajar / Rian", wins: 8, losses: 4 },
  { name: "Rian Ardianto", team: "Fajar / Rian", wins: 8, losses: 4 },
];

function Pemain() {
  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Pemain / Tim</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Kelola pemain dan tim</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Tambah Pemain</span>
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {players.map((p) => (
          <div key={p.name} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
              {p.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.team}</p>
            </div>
            <div className="text-right text-xs">
              <p className="text-success font-medium">{p.wins}W</p>
              <p className="text-team-right font-medium">{p.losses}L</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
