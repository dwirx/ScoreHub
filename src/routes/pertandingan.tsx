import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pertandingan")({
  component: Pertandingan,
});

const matches = [
  { id: 1, left: "Kevin / Marcus", right: "Hendra / Ahsan", status: "Selesai", scoreL: 21, scoreR: 18, date: "7 Mei 2026" },
  { id: 2, left: "Fajar / Rian", right: "Liang / Wang", status: "Selesai", scoreL: 21, scoreR: 13, date: "6 Mei 2026" },
  { id: 3, left: "Ginting", right: "Momota", status: "Dijadwalkan", scoreL: 0, scoreR: 0, date: "8 Mei 2026" },
];

function Pertandingan() {
  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Pertandingan</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Kelola semua pertandingan</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Buat Pertandingan</span>
        </Button>
      </div>

      <div className="space-y-3">
        {matches.map((m) => (
          <div key={m.id} className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                m.status === "Selesai" ? "bg-success/20 text-success" : "bg-accent text-accent-foreground"
              }`}>{m.status}</span>
              <span className="text-xs text-muted-foreground">{m.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-team-left">{m.left}</p>
                <p className="text-sm font-medium text-team-right mt-1">{m.right}</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-foreground">{m.scoreL} – {m.scoreR}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
