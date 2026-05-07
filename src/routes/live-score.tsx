import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useCallback, useState } from "react";
import { useMatchState } from "@/lib/score-store";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { BadmintonCourt } from "@/components/BadmintonCourt";
import { MatchControls } from "@/components/MatchControls";
import { EventLogPanel } from "@/components/EventLogPanel";
import { StatsPanel } from "@/components/StatsPanel";
import { PlayerPositions } from "@/components/PlayerPositions";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { Settings, Maximize } from "lucide-react";

export const Route = createFileRoute("/live-score")({
  component: LiveScore,
});

type Tab = "detail" | "statistik" | "event";

function LiveScore() {
  const { state, addPoint, undo, togglePause, changeSide, tick, formatTime } = useMatchState();
  const [activeTab, setActiveTab] = useState<Tab>("detail");

  useEffect(() => {
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const key = e.key.toLowerCase();
    if (key === "a") addPoint("left");
    else if (key === "d") addPoint("right");
    else if (key === "z") undo();
    else if (key === "s") changeSide();
    else if (key === "p") togglePause();
    else if (key === "f") document.documentElement.requestFullscreen?.();
  }, [addPoint, undo, changeSide, togglePause]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const tabs: { id: Tab; label: string }[] = [
    { id: "detail", label: "Detail Match" },
    { id: "statistik", label: "Statistik" },
    { id: "event", label: "Event Log" },
  ];

  return (
    <div className="min-h-full bg-background">
      {/* Mobile header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">Badminton</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success">Game {state.currentGame}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-muted-foreground hover:text-foreground">
            <Maximize className="h-4 w-4" />
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Desktop top bar for live score */}
      <div className="hidden lg:flex items-center justify-between px-6 py-3 border-b border-border">
        <div className="flex items-center gap-3">
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">Badminton</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success">Game {state.currentGame}</span>
        </div>
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Game {state.currentGame}</span>
        <div className="flex items-center gap-3">
          <button className="p-2 text-muted-foreground hover:text-foreground">
            <Maximize className="h-4 w-4" />
          </button>
          <button className="px-4 py-1.5 rounded-lg border border-team-right text-team-right text-sm font-medium hover:bg-team-right/10 transition-colors">
            Akhiri Pertandingan
          </button>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_300px]">
        <main className="p-6 space-y-5">
          {/* Timer */}
          <div className="text-center">
            <span className="score-number text-3xl text-foreground">{formatTime(state.elapsedSeconds)}</span>
          </div>

          {/* Scores + Court */}
          <div className="flex items-center justify-center gap-8">
            <ScoreDisplay score={state.leftScore} team="left" teamName={state.leftTeam} isServer={state.server === "left"} />
            <div className="flex-1 max-w-[480px]">
              <BadmintonCourt server={state.server} rallyCount={state.rallyCount} />
            </div>
            <ScoreDisplay score={state.rightScore} team="right" teamName={state.rightTeam} isServer={state.server === "right"} />
          </div>

          {/* Controls */}
          <div className="max-w-xl mx-auto">
            <MatchControls
              isPaused={state.isPaused}
              onUndo={undo}
              onTogglePause={togglePause}
              onChangeSide={changeSide}
              onAddPointLeft={() => addPoint("left")}
              onAddPointRight={() => addPoint("right")}
            />
          </div>

          {/* Tabs */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-foreground border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-4">
              {activeTab === "detail" && (
                <div className="grid grid-cols-3 gap-6">
                  {/* Match details */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Tipe Game</p>
                      <p className="text-sm text-foreground font-medium">21 Poin (Rally Point)</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Interval</p>
                      <p className="text-sm text-foreground font-medium">60 detik</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Game</p>
                      <div className="flex gap-1 mt-1">
                        {[1, 2, 3].map((g) => (
                          <span key={g} className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold ${
                            g === state.currentGame ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}>{g}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div>
                    <h4 className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Statistik Singkat</h4>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span className="text-team-left font-semibold">{state.leftTeam}</span>
                      <span className="text-team-right font-semibold">{state.rightTeam}</span>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      {[
                        { label: "Total Point", l: state.leftScore, r: state.rightScore },
                        { label: "Smash Winner", l: state.stats.left.smashWinner, r: state.stats.right.smashWinner },
                        { label: "Unforced Error", l: state.stats.left.unforcedError, r: state.stats.right.unforcedError },
                        { label: "Rally Terpanjang", l: state.rallyCount, r: state.rallyCount },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between">
                          <span className="text-foreground font-medium w-8 text-center">{row.l}</span>
                          <span className="text-muted-foreground text-xs flex-1 text-center">{row.label}</span>
                          <span className="text-foreground font-medium w-8 text-center">{row.r}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent events */}
                  <div>
                    <h4 className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Event Terakhir</h4>
                    <div className="space-y-1">
                      {state.events.slice(0, 5).map((ev) => (
                        <div key={ev.id} className="flex items-center gap-2 text-xs py-1">
                          <span className="text-muted-foreground w-12">{ev.time}</span>
                          <span className={`w-2 h-2 rounded-full ${ev.team === "left" ? "bg-team-left" : "bg-team-right"}`} />
                          <span className="text-foreground truncate">{ev.team === "left" ? state.leftTeam : state.rightTeam}</span>
                          <span className="text-muted-foreground ml-auto">{ev.type}</span>
                        </div>
                      ))}
                      {state.events.length === 0 && (
                        <p className="text-xs text-muted-foreground">Belum ada event</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "statistik" && (
                <StatsPanel
                  leftTeam={state.leftTeam} rightTeam={state.rightTeam}
                  leftScore={state.leftScore} rightScore={state.rightScore}
                  rallyCount={state.rallyCount} stats={state.stats}
                />
              )}
              {activeTab === "event" && (
                <EventLogPanel events={state.events} leftTeam={state.leftTeam} rightTeam={state.rightTeam} />
              )}
            </div>
          </div>
        </main>

        {/* Right sidebar */}
        <aside className="border-l border-border p-4 space-y-4 overflow-y-auto max-h-[calc(100vh-108px)]">
          <PlayerPositions server={state.server} />

          {/* Rotasi & Aturan */}
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-foreground">ROTASI & ATURAN</h3>
              <span className="flex items-center gap-1.5 text-xs text-success">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                Aktif
              </span>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Rally dimenangkan oleh</p>
              <p className="text-team-left font-semibold">{state.leftTeam}</p>
              <p>Maka serve berpindah ke →</p>
              <p className="text-team-right font-semibold">{state.rightTeam}</p>
            </div>
          </div>

          <KeyboardShortcuts />
        </aside>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden p-4 pb-20 space-y-4">
        <div className="text-center space-y-1">
          <div className="score-number text-2xl text-foreground">{formatTime(state.elapsedSeconds)}</div>
        </div>

        <div className="flex items-start justify-between px-2">
          <ScoreDisplay score={state.leftScore} team="left" teamName={state.leftTeam} isServer={state.server === "left"} />
          <div className="flex flex-col items-center pt-6">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Rally</span>
            <span className="score-number text-xl text-foreground">{state.rallyCount}</span>
          </div>
          <ScoreDisplay score={state.rightScore} team="right" teamName={state.rightTeam} isServer={state.server === "right"} />
        </div>

        <div className="hidden sm:block">
          <BadmintonCourt server={state.server} rallyCount={state.rallyCount} />
        </div>

        <MatchControls
          isPaused={state.isPaused}
          onUndo={undo}
          onTogglePause={togglePause}
          onChangeSide={changeSide}
          onAddPointLeft={() => addPoint("left")}
          onAddPointRight={() => addPoint("right")}
        />

        {/* Tabs */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="flex border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                  activeTab === tab.id ? "text-foreground border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="p-3">
            {activeTab === "detail" && (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tipe Game</span>
                  <span className="text-foreground">21 Poin (Rally Point)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Interval</span>
                  <span className="text-foreground">60 detik</span>
                </div>
              </div>
            )}
            {activeTab === "statistik" && (
              <StatsPanel leftTeam={state.leftTeam} rightTeam={state.rightTeam}
                leftScore={state.leftScore} rightScore={state.rightScore}
                rallyCount={state.rallyCount} stats={state.stats}
              />
            )}
            {activeTab === "event" && (
              <EventLogPanel events={state.events} leftTeam={state.leftTeam} rightTeam={state.rightTeam} />
            )}
          </div>
        </div>

        <PlayerPositions server={state.server} />
      </div>
    </div>
  );
}
