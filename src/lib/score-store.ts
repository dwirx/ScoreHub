import { useState, useCallback } from "react";

export interface EventLog {
  id: string;
  time: string;
  team: "left" | "right";
  type: "Point" | "Fault";
  leftScore: number;
  rightScore: number;
}

export interface MatchState {
  leftTeam: string;
  rightTeam: string;
  leftScore: number;
  rightScore: number;
  rallyCount: number;
  currentGame: number;
  server: "left" | "right";
  isPaused: boolean;
  elapsedSeconds: number;
  events: EventLog[];
  games: { left: number; right: number }[];
  stats: {
    left: { smashWinner: number; unforcedError: number; netKill: number };
    right: { smashWinner: number; unforcedError: number; netKill: number };
  };
}

const initialState: MatchState = {
  leftTeam: "Kevin / Marcus",
  rightTeam: "Hendra / Ahsan",
  leftScore: 0,
  rightScore: 0,
  rallyCount: 0,
  currentGame: 1,
  server: "left",
  isPaused: false,
  elapsedSeconds: 0,
  events: [],
  games: [],
  stats: {
    left: { smashWinner: 0, unforcedError: 0, netKill: 0 },
    right: { smashWinner: 0, unforcedError: 0, netKill: 0 },
  },
};

export function useMatchState() {
  const [state, setState] = useState<MatchState>(initialState);

  const formatTime = useCallback((seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? String(h).padStart(2, "0") + ":" : ""}${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }, []);

  const addPoint = useCallback((team: "left" | "right") => {
    setState((prev) => {
      const newState = { ...prev };
      if (team === "left") newState.leftScore++;
      else newState.rightScore++;
      newState.rallyCount++;
      newState.server = team;

      const event: EventLog = {
        id: crypto.randomUUID(),
        time: formatTime(prev.elapsedSeconds),
        team,
        type: "Point",
        leftScore: newState.leftScore,
        rightScore: newState.rightScore,
      };
      newState.events = [event, ...prev.events];
      return newState;
    });
  }, [formatTime]);

  const undo = useCallback(() => {
    setState((prev) => {
      if (prev.events.length === 0) return prev;
      const lastEvent = prev.events[0];
      const newState = { ...prev };
      if (lastEvent.team === "left") newState.leftScore = Math.max(0, prev.leftScore - 1);
      else newState.rightScore = Math.max(0, prev.rightScore - 1);
      newState.rallyCount = Math.max(0, prev.rallyCount - 1);
      newState.events = prev.events.slice(1);
      return newState;
    });
  }, []);

  const togglePause = useCallback(() => {
    setState((prev) => ({ ...prev, isPaused: !prev.isPaused }));
  }, []);

  const changeSide = useCallback(() => {
    setState((prev) => ({
      ...prev,
      leftTeam: prev.rightTeam,
      rightTeam: prev.leftTeam,
      leftScore: prev.rightScore,
      rightScore: prev.leftScore,
      server: prev.server === "left" ? "right" : "left",
    }));
  }, []);

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.isPaused) return prev;
      return { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 };
    });
  }, []);

  const resetMatch = useCallback(() => {
    setState(initialState);
  }, []);

  return { state, addPoint, undo, togglePause, changeSide, tick, resetMatch, formatTime };
}
