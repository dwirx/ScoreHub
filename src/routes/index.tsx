import { createFileRoute, Link } from "@tanstack/react-router";
import { Radio, Swords, Trophy, History, BarChart3, Users } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

const quickActions = [
  { title: "Live Score", desc: "Mulai pertandingan baru", icon: Radio, url: "/live-score", color: "bg-primary" },
  { title: "Pertandingan", desc: "Kelola pertandingan", icon: Swords, url: "/pertandingan", color: "bg-team-right" },
  { title: "Turnamen", desc: "Buat & kelola turnamen", icon: Trophy, url: "/turnamen", color: "bg-chart-3" },
  { title: "Riwayat", desc: "Lihat hasil sebelumnya", icon: History, url: "/riwayat", color: "bg-chart-4" },
];

const recentMatches = [
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 18, game: "Game 1", time: "Hari ini 10:30" },
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 16, game: "Game 2", time: "Hari ini 10:48" },
  { left: "Kevin / Marcus", right: "Hendra / Ahsan", scoreL: 21, scoreR: 19, game: "Game 3", time: "Hari ini 11:08" },
];

function Dashboard() {
  return (
    <div className="p-4 lg:p-6 space-y-6 max-w-6xl mx-auto">
      {/* Mobile header */}
      <div className="lg:hidden flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">S</div>
        <h1 className="font-bold text-foreground text-lg">ScoreHub</h1>
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground">Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">Selamat datang di ScoreHub</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions.map((a) => (
          <Link
            key={a.url}
            to={a.url}
            className="bg-card border border-border rounded-xl p-4 hover:bg-accent/50 transition-colors group"
          >
            <div className={`w-10 h-10 rounded-lg ${a.color} flex items-center justify-center mb-3`}>
              <a.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{a.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{a.desc}</p>
          </Link>
        ))}
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Pertandingan", value: "24" },
          { label: "Menang", value: "18" },
          { label: "Kalah", value: "6" },
          { label: "Win Rate", value: "75%" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Matches */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Riwayat Pertandingan</h3>
          <Link to="/riwayat" className="text-xs text-primary hover:underline">Lihat Semua →</Link>
        </div>
        <div className="divide-y divide-border">
          {recentMatches.map((m, i) => (
            <div key={i} className="flex items-center justify-between p-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-team-left">{m.left}</span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm font-medium text-team-right">{m.right}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-foreground">{m.scoreL} – {m.scoreR}</span>
                <div className="text-xs text-muted-foreground">{m.game} · {m.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sport selection preview */}
      <div className="bg-card border border-border rounded-xl p-4">
        <h3 className="font-semibold text-foreground mb-3">Pilih Olahraga</h3>
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            { name: "Badminton", emoji: "🏸", active: true },
            { name: "Sepak Bola", emoji: "⚽" },
            { name: "Basket", emoji: "🏀" },
            { name: "Tenis", emoji: "🎾" },
            { name: "Voli", emoji: "🏐" },
            { name: "Tenis Meja", emoji: "🏓" },
            { name: "Baseball", emoji: "⚾" },
            { name: "Lainnya", emoji: "➕" },
          ].map((s) => (
            <div
              key={s.name}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl cursor-pointer transition-colors ${
                s.active ? "bg-primary/20 border border-primary" : "bg-muted hover:bg-accent"
              }`}
            >
              <span className="text-2xl">{s.emoji}</span>
              <span className="text-[10px] text-foreground font-medium text-center">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
