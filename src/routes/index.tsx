import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useCallback } from "react";
import { useMatchState } from "@/lib/score-store";
import { ScoreDisplay } from "@/components/ScoreDisplay";
import { BadmintonCourt } from "@/components/BadmintonCourt";
import { MatchControls } from "@/components/MatchControls";
import { EventLogPanel } from "@/components/EventLogPanel";
import { StatsPanel } from "@/components/StatsPanel";
import { PlayerPositions } from "@/components/PlayerPositions";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ScoreHub — Live Score Badminton" },
      { name: "description", content: "Aplikasi skor badminton real-time dengan fitur statistik, posisi pemain otomatis, dan keyboard shortcuts." },
    ],
  }),
  component: Index,
});

type Tab = "detail" | "statistik" | "event";

function Index() {
  const { state, addPoint, undo, togglePause, changeSide, tick, formatTime } = useMatchState();
  const [activeTab, setActiveTab] = useState<Tab>("detail");

  // Timer
  useEffect(() => {
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [tick]);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">S</div>
          <span className="font-bold text-foreground text-lg hidden sm:block">ScoreHub</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground ml-1">Badminton</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success ml-1">Game {state.currentGame}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-muted-foreground text-sm font-mono">{formatTime(state.elapsedSeconds)}</span>
        </div>
      </header>

      {/* Desktop layout */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_320px] max-w-[1400px] mx-auto">
        {/* Main scoring area */}
        <main className="p-6 space-y-6">
          {/* Game indicator */}
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Game {state.currentGame}</span>
          </div>

          {/* Timer */}
          <div className="text-center">
            <span className="score-number text-3xl text-foreground">{formatTime(state.elapsedSeconds)}</span>
          </div>

          {/* Scores + Court */}
          <div className="flex items-center justify-center gap-6 md:gap-12">
            <ScoreDisplay score={state.leftScore} team="left" teamName={state.leftTeam} isServer={state.server === "left"} />
            <div className="flex-1 max-w-[500px]">
              <BadmintonCourt server={state.server} rallyCount={state.rallyCount} />
            </div>
            <ScoreDisplay score={state.rightScore} team="right" teamName={state.rightTeam} isServer={state.server === "right"} />
          </div>

          {/* Controls */}
          <div className="max-w-lg mx-auto">
            <MatchControls
              isPaused={state.isPaused}
              onUndo={undo}
              onTogglePause={togglePause}
              onChangeSide={changeSide}
              onAddPointLeft={() => addPoint("left")}
              onAddPointRight={() => addPoint("right")}
            />
          </div>

          {/* Tabs section */}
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
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Tipe Game</p>
                    <p className="text-foreground font-medium">21 Poin (Rally Point)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Interval</p>
                    <p className="text-foreground font-medium">60 detik</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Game</p>
                    <div className="flex gap-1 mt-1">
                      {[1, 2, 3].map((g) => (
                        <span key={g} className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold ${
                          g === state.currentGame ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}>
                          {g}
                        </span>
                      ))}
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
                <EventLogPanel events={state.events} leftTeam={state.leftTeam} rightTeam={state.rightTeam} />
              )}
            </div>
          </div>
        </main>

        {/* Sidebar - desktop only */}
        <aside className="border-l border-border p-4 space-y-4 overflow-y-auto max-h-[calc(100vh-60px)]">
          <PlayerPositions server={state.server} />
          <KeyboardShortcuts />
        </aside>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden p-4 pb-24 space-y-4">
        {/* Game indicator + timer */}
        <div className="text-center space-y-1">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Game {state.currentGame}</span>
          <div className="score-number text-2xl text-foreground">{formatTime(state.elapsedSeconds)}</div>
        </div>

        {/* Scores */}
        <div className="flex items-start justify-between px-2">
          <ScoreDisplay score={state.leftScore} team="left" teamName={state.leftTeam} isServer={state.server === "left"} />
          <div className="flex flex-col items-center pt-8">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Rally</span>
            <span className="score-number text-xl text-foreground">{state.rallyCount}</span>
          </div>
          <ScoreDisplay score={state.rightScore} team="right" teamName={state.rightTeam} isServer={state.server === "right"} />
        </div>

        {/* Court - hidden on very small screens */}
        <div className="hidden sm:block">
          <BadmintonCourt server={state.server} rallyCount={state.rallyCount} />
        </div>

        {/* Controls */}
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
                  activeTab === tab.id
                    ? "text-foreground border-b-2 border-primary"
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
              <EventLogPanel events={state.events} leftTeam={state.leftTeam} rightTeam={state.rightTeam} />
            )}
          </div>
        </div>

        {/* Player positions on mobile */}
        <PlayerPositions server={state.server} />
      </div>
    </div>
  );
}
