import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useCallback, useState } from "react";
import { useMatchState, type MatchMode } from "@/lib/score-store";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { BadmintonCourt } from "@/components/BadmintonCourt";
import { MatchControls } from "@/components/MatchControls";
import { EventLogPanel } from "@/components/EventLogPanel";
import { StatsPanel } from "@/components/StatsPanel";
import { PlayerPositions } from "@/components/PlayerPositions";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { ChevronDown, Maximize, Settings, Volume2, UserCircle, Wifi } from "lucide-react";

export const Route = createFileRoute("/live-score")({
  component: LiveScore,
});

type Tab = "detail" | "statistik" | "event";

function LiveScore() {
  const { state, serviceInfo, addPoint, undo, togglePause, changeSide, tick, setMode, formatTime } =
    useMatchState();
  const [activeTab, setActiveTab] = useState<Tab>("detail");

  useEffect(() => {
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === "a") addPoint("left");
      else if (key === "d") addPoint("right");
      else if (key === "z") undo();
      else if (key === "s") changeSide();
      else if (key === "p") togglePause();
      else if (key === "f") document.documentElement.requestFullscreen?.();
    },
    [addPoint, undo, changeSide, togglePause],
  );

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
    <div className="min-h-full bg-background text-foreground">
      {/* Mobile header */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/90 px-4 py-3 backdrop-blur lg:hidden">
        <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:translate-y-px">
          <Settings className="h-5 w-5" />
        </button>
        <div className="flex flex-col items-center gap-1">
          <button className="flex items-center gap-1 text-sm font-bold tracking-tight text-foreground">
            {state.mode === "doubles" ? "Badminton Ganda" : "Badminton Tunggal"}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">
            Game {state.currentGame}
          </span>
        </div>
        <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground active:translate-y-px">
          <Maximize className="h-5 w-5" />
        </button>
      </header>

      {/* Desktop top bar for live score */}
      <div className="hidden items-center justify-between border-b border-border bg-background/80 px-5 py-3 backdrop-blur lg:flex">
        <div className="flex items-center gap-3">
          <button className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-semibold text-foreground">
            Badminton
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <ModeSwitch mode={state.mode} onChange={setMode} />
          <span className="rounded-lg border border-success/20 bg-success/10 px-3 py-2 text-xs font-semibold text-success">
            Game {state.currentGame}
          </span>
        </div>
        <div className="text-center">
          <button className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-foreground">
            Game {state.currentGame}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <div className="score-number mt-1 text-3xl tabular-nums text-foreground">
            {formatTime(state.elapsedSeconds)}
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Rally {state.rallyCount}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-border bg-card p-2 text-muted-foreground transition-colors hover:text-foreground active:translate-y-px">
            <Maximize className="h-4 w-4" />
          </button>
          <button className="rounded-lg border border-border bg-card p-2 text-muted-foreground transition-colors hover:text-foreground active:translate-y-px">
            <Volume2 className="h-4 w-4" />
          </button>
          <button className="rounded-lg border border-team-right/60 px-4 py-2 text-sm font-semibold text-team-right transition-colors hover:bg-team-right/10 active:translate-y-px">
            Akhiri Pertandingan
          </button>
          <UserCircle className="h-9 w-9 text-muted-foreground" />
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="space-y-4 p-5 xl:p-6">
          {/* Scores + Court */}
          <section className="rounded-2xl border border-border bg-card/70 p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.05)]">
            <div className="grid min-h-[280px] grid-cols-[minmax(180px,0.8fr)_minmax(360px,1.55fr)_minmax(180px,0.8fr)] items-center gap-6">
              <ScoreDisplay
                score={state.leftScore}
                team="left"
                teamName={state.leftTeam}
                isServer={state.server === "left"}
                align="left"
              />
              <BadmintonCourt
                rallyCount={state.rallyCount}
                serviceInfo={serviceInfo}
                showRally={false}
                className="max-w-[560px]"
              />
              <ScoreDisplay
                score={state.rightScore}
                team="right"
                teamName={state.rightTeam}
                isServer={state.server === "right"}
                align="right"
              />
            </div>
          </section>

          {/* Controls */}
          <div>
            <MatchControls
              layout="desktop"
              isPaused={state.isPaused}
              onUndo={undo}
              onTogglePause={togglePause}
              onChangeSide={changeSide}
              onAddPointLeft={() => addPoint("left")}
              onAddPointRight={() => addPoint("right")}
            />
          </div>

          {/* Tabs */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card/70 shadow-[inset_0_1px_0_oklch(1_0_0/0.05)]">
            <div className="flex border-b border-border px-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 text-xs font-bold uppercase tracking-wide transition-colors ${
                    activeTab === tab.id
                      ? "border-b-2 border-primary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-5">
              {activeTab === "detail" && (
                <div className="grid grid-cols-[0.9fr_1.1fr_1fr] gap-8">
                  {/* Match details */}
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Tipe Game</p>
                      <p className="text-sm font-medium text-foreground">21 Poin (Rally Point)</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Interval</p>
                      <p className="text-sm font-medium text-foreground">60 detik</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Game</p>
                      <div className="flex gap-1 mt-1">
                        {[1, 2, 3].map((g) => (
                          <span
                            key={g}
                            className={`flex h-9 w-10 items-center justify-center rounded-lg text-xs font-bold ${
                              g === state.currentGame
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div>
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Statistik Singkat
                    </h4>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span className="text-team-left font-semibold">{state.leftTeam}</span>
                      <span className="text-team-right font-semibold">{state.rightTeam}</span>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      {[
                        { label: "Total Point", l: state.leftScore, r: state.rightScore },
                        {
                          label: "Smash Winner",
                          l: state.stats.left.smashWinner,
                          r: state.stats.right.smashWinner,
                        },
                        {
                          label: "Unforced Error",
                          l: state.stats.left.unforcedError,
                          r: state.stats.right.unforcedError,
                        },
                        { label: "Rally Terpanjang", l: state.rallyCount, r: state.rallyCount },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between">
                          <span className="text-foreground font-medium w-8 text-center">
                            {row.l}
                          </span>
                          <span className="text-muted-foreground text-xs flex-1 text-center">
                            {row.label}
                          </span>
                          <span className="text-foreground font-medium w-8 text-center">
                            {row.r}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent events */}
                  <div>
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Event Terakhir
                    </h4>
                    <div className="space-y-1">
                      {state.events.slice(0, 5).map((ev) => (
                        <div key={ev.id} className="flex items-center gap-2 text-xs py-1">
                          <span className="text-muted-foreground w-12">{ev.time}</span>
                          <span
                            className={`w-2 h-2 rounded-full ${ev.team === "left" ? "bg-team-left" : "bg-team-right"}`}
                          />
                          <span className="text-foreground truncate">
                            {ev.team === "left" ? state.leftTeam : state.rightTeam}
                          </span>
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
                  leftTeam={state.leftTeam}
                  rightTeam={state.rightTeam}
                  leftScore={state.leftScore}
                  rightScore={state.rightScore}
                  rallyCount={state.rallyCount}
                  stats={state.stats}
                />
              )}
              {activeTab === "event" && (
                <EventLogPanel
                  events={state.events}
                  leftTeam={state.leftTeam}
                  rightTeam={state.rightTeam}
                />
              )}
            </div>
          </div>
        </main>

        {/* Right sidebar */}
        <aside className="max-h-[calc(100vh-73px)] space-y-4 overflow-y-auto border-l border-border p-4">
          <PlayerPositions serviceInfo={serviceInfo} />

          {/* Rotasi & Aturan */}
          <div className="rounded-xl border border-border bg-card p-4 shadow-[inset_0_1px_0_oklch(1_0_0/0.04)]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">
                Rotasi & Aturan
              </h3>
              <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-1 text-xs text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Aktif
              </span>
            </div>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>Rally dimenangkan oleh</p>
              <p className="text-foreground font-semibold">
                {serviceInfo.serverSide === "left" ? state.leftTeam : state.rightTeam}
              </p>
              <p>Service sekarang</p>
              <p
                className={serviceInfo.serverSide === "left" ? "text-team-left" : "text-team-right"}
              >
                {serviceInfo.serverPlayer.name} dari{" "}
                {serviceInfo.servingCourt === "right" ? "kotak kanan" : "kotak kiri"}
              </p>
            </div>
          </div>

          <KeyboardShortcuts />
        </aside>
      </div>

      {/* Mobile layout */}
      <div className="w-full max-w-full space-y-4 overflow-x-hidden p-3 pb-20 lg:hidden">
        <div className="w-[calc(100vw-1.5rem)] max-w-[360px] rounded-2xl border border-border bg-card/70 p-4 shadow-[inset_0_1px_0_oklch(1_0_0/0.05)]">
          <div className="mb-3 text-center">
            <div className="score-number text-3xl tabular-nums text-foreground">
              {formatTime(state.elapsedSeconds)}
            </div>
            <div className="mt-2 flex justify-center">
              <ModeSwitch mode={state.mode} onChange={setMode} compact />
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_58px_minmax(0,1fr)] items-start gap-2">
            <ScoreDisplay
              score={state.leftScore}
              team="left"
              teamName={state.leftTeam}
              isServer={state.server === "left"}
              align="left"
              className="overflow-hidden"
              scoreClassName="text-[3.75rem]"
            />
            <div className="mt-10 rounded-xl border border-border bg-background/70 px-2 py-3 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Rally
              </span>
              <span className="score-number block text-2xl text-foreground">
                {state.rallyCount}
              </span>
            </div>
            <ScoreDisplay
              score={state.rightScore}
              team="right"
              teamName={state.rightTeam}
              isServer={state.server === "right"}
              align="right"
              className="overflow-hidden"
              scoreClassName="text-[3.75rem]"
            />
          </div>
        </div>

        <BadmintonCourt
          rallyCount={state.rallyCount}
          serviceInfo={serviceInfo}
          showRally={false}
          className="mx-0 w-[calc(100vw-1.5rem)] max-w-[360px]"
        />

        <div className="w-[calc(100vw-1.5rem)] max-w-[360px]">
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
        <div className="w-[calc(100vw-1.5rem)] max-w-[360px] overflow-hidden rounded-2xl border border-border bg-card/70">
          <div className="flex border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                  activeTab === tab.id
                    ? "border-b-2 border-primary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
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
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mode</span>
                  <ModeSwitch mode={state.mode} onChange={setMode} compact />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service</span>
                  <span className="text-foreground">
                    {serviceInfo.serverPlayer.name} ·{" "}
                    {serviceInfo.servingCourt === "right" ? "Kanan" : "Kiri"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="inline-flex items-center gap-1 text-success">
                    <Wifi className="h-3.5 w-3.5" />
                    Aktif
                  </span>
                </div>
              </div>
            )}
            {activeTab === "statistik" && (
              <StatsPanel
                leftTeam={state.leftTeam}
                rightTeam={state.rightTeam}
                leftScore={state.leftScore}
                rightScore={state.rightScore}
                rallyCount={state.rallyCount}
                stats={state.stats}
              />
            )}
            {activeTab === "event" && (
              <EventLogPanel
                events={state.events}
                leftTeam={state.leftTeam}
                rightTeam={state.rightTeam}
              />
            )}
          </div>
        </div>

        <div className="w-[calc(100vw-1.5rem)] max-w-[360px]">
          <PlayerPositions serviceInfo={serviceInfo} />
        </div>
      </div>
    </div>
  );
}

function ModeSwitch({
  mode,
  onChange,
  compact = false,
}: {
  mode: MatchMode;
  onChange: (mode: MatchMode) => void;
  compact?: boolean;
}) {
  const options: { mode: MatchMode; label: string }[] = [
    { mode: "doubles", label: "Ganda" },
    { mode: "singles", label: "Tunggal" },
  ];

  return (
    <div
      className={`inline-grid grid-cols-2 rounded-lg border border-border bg-background/50 p-0.5 ${
        compact ? "h-7 w-32" : "h-9 w-40"
      }`}
    >
      {options.map((option) => (
        <button
          key={option.mode}
          onClick={() => onChange(option.mode)}
          className={`rounded-md text-xs font-bold transition-colors active:translate-y-px ${
            mode === option.mode
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
