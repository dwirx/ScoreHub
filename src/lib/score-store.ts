import { useState, useCallback } from "react";

export type TeamSide = "left" | "right";
export type MatchMode = "singles" | "doubles";
export type ServiceCourt = "right" | "left";

export interface PlayerInfo {
  id: string;
  label: string;
  name: string;
}

export interface ServiceInfo {
  mode: MatchMode;
  serverSide: TeamSide;
  receiverSide: TeamSide;
  servingCourt: ServiceCourt;
  receivingCourt: ServiceCourt;
  serverPlayer: PlayerInfo;
  receiverPlayer: PlayerInfo;
  leftPlayers: CourtPlayer[];
  rightPlayers: CourtPlayer[];
}

export interface CourtPlayer extends PlayerInfo {
  side: TeamSide;
  court: ServiceCourt;
  isServer: boolean;
  isReceiver: boolean;
}

export interface EventLog {
  id: string;
  time: string;
  team: TeamSide;
  type: "Point" | "Fault";
  leftScore: number;
  rightScore: number;
}

export interface MatchState {
  mode: MatchMode;
  leftTeam: string;
  rightTeam: string;
  leftPlayers: PlayerInfo[];
  rightPlayers: PlayerInfo[];
  doublesPositions: {
    left: Record<string, ServiceCourt>;
    right: Record<string, ServiceCourt>;
  };
  leftScore: number;
  rightScore: number;
  rallyCount: number;
  currentGame: number;
  server: TeamSide;
  isPaused: boolean;
  elapsedSeconds: number;
  events: EventLog[];
  games: { left: number; right: number }[];
  history: MatchSnapshot[];
  stats: {
    left: { smashWinner: number; unforcedError: number; netKill: number };
    right: { smashWinner: number; unforcedError: number; netKill: number };
  };
}

type MatchSnapshot = Omit<MatchState, "history">;

const doublesPlayers = {
  left: [
    { id: "kevin", label: "K", name: "Kevin" },
    { id: "marcus", label: "M", name: "Marcus" },
  ],
  right: [
    { id: "hendra", label: "H", name: "Hendra" },
    { id: "ahsan", label: "A", name: "Ahsan" },
  ],
};

const singlesPlayers = {
  left: [{ id: "kevin", label: "K", name: "Kevin" }],
  right: [{ id: "hendra", label: "H", name: "Hendra" }],
};

function createInitialState(mode: MatchMode = "doubles"): MatchState {
  const players = mode === "doubles" ? doublesPlayers : singlesPlayers;

  return {
    mode,
    leftTeam: mode === "doubles" ? "Kevin / Marcus" : "Kevin",
    rightTeam: mode === "doubles" ? "Hendra / Ahsan" : "Hendra",
    leftPlayers: players.left,
    rightPlayers: players.right,
    doublesPositions: {
      left: { kevin: "right", marcus: "left" },
      right: { hendra: "right", ahsan: "left" },
    },
    leftScore: 0,
    rightScore: 0,
    rallyCount: 0,
    currentGame: 1,
    server: "left",
    isPaused: false,
    elapsedSeconds: 0,
    events: [],
    games: [],
    history: [],
    stats: {
      left: { smashWinner: 0, unforcedError: 0, netKill: 0 },
      right: { smashWinner: 0, unforcedError: 0, netKill: 0 },
    },
  };
}

const initialState: MatchState = createInitialState("doubles");

function snapshot(state: MatchState): MatchSnapshot {
  const { history: _history, ...rest } = state;
  return {
    ...rest,
    leftPlayers: [...state.leftPlayers],
    rightPlayers: [...state.rightPlayers],
    doublesPositions: {
      left: { ...state.doublesPositions.left },
      right: { ...state.doublesPositions.right },
    },
    events: [...state.events],
    games: [...state.games],
    stats: {
      left: { ...state.stats.left },
      right: { ...state.stats.right },
    },
  };
}

function scoreForSide(state: MatchState | MatchSnapshot, side: TeamSide) {
  return side === "left" ? state.leftScore : state.rightScore;
}

function serviceCourtForScore(score: number): ServiceCourt {
  return score % 2 === 0 ? "right" : "left";
}

function oppositeSide(side: TeamSide): TeamSide {
  return side === "left" ? "right" : "left";
}

function swapDoublesPositions(
  positions: MatchState["doublesPositions"],
  side: TeamSide,
): MatchState["doublesPositions"] {
  const next = {
    left: { ...positions.left },
    right: { ...positions.right },
  };
  Object.keys(next[side]).forEach((playerId) => {
    next[side][playerId] = next[side][playerId] === "right" ? "left" : "right";
  });
  return next;
}

function courtPlayer(
  player: PlayerInfo,
  side: TeamSide,
  court: ServiceCourt,
  service: Pick<ServiceInfo, "serverSide" | "receiverSide" | "servingCourt" | "receivingCourt">,
): CourtPlayer {
  return {
    ...player,
    side,
    court,
    isServer: side === service.serverSide && court === service.servingCourt,
    isReceiver: side === service.receiverSide && court === service.receivingCourt,
  };
}

export function getServiceInfo(state: MatchState): ServiceInfo {
  const serverSide = state.server;
  const receiverSide = oppositeSide(serverSide);
  const servingCourt = serviceCourtForScore(scoreForSide(state, serverSide));
  const receivingCourt = servingCourt;

  const sidePlayers = {
    left: state.leftPlayers,
    right: state.rightPlayers,
  };

  const serviceBase = { serverSide, receiverSide, servingCourt, receivingCourt };

  const leftPlayers =
    state.mode === "singles"
      ? [
          courtPlayer(
            state.leftPlayers[0],
            "left",
            serverSide === "left" ? servingCourt : receivingCourt,
            serviceBase,
          ),
        ]
      : state.leftPlayers.map((player) =>
          courtPlayer(player, "left", state.doublesPositions.left[player.id], serviceBase),
        );

  const rightPlayers =
    state.mode === "singles"
      ? [
          courtPlayer(
            state.rightPlayers[0],
            "right",
            serverSide === "right" ? servingCourt : receivingCourt,
            serviceBase,
          ),
        ]
      : state.rightPlayers.map((player) =>
          courtPlayer(player, "right", state.doublesPositions.right[player.id], serviceBase),
        );

  const positionedPlayers = { left: leftPlayers, right: rightPlayers };
  const serverPlayer =
    positionedPlayers[serverSide].find((player) => player.isServer) ?? sidePlayers[serverSide][0];
  const receiverPlayer =
    positionedPlayers[receiverSide].find((player) => player.isReceiver) ??
    sidePlayers[receiverSide][0];

  return {
    mode: state.mode,
    serverSide,
    receiverSide,
    servingCourt,
    receivingCourt,
    serverPlayer,
    receiverPlayer,
    leftPlayers,
    rightPlayers,
  };
}

export function useMatchState() {
  const [state, setState] = useState<MatchState>(initialState);

  const formatTime = useCallback((seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? String(h).padStart(2, "0") + ":" : ""}${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }, []);

  const addPoint = useCallback(
    (team: TeamSide) => {
      setState((prev) => {
        const previous = snapshot(prev);
        const servingSideWon = team === prev.server;
        const next: MatchState = {
          ...prev,
          leftScore: team === "left" ? prev.leftScore + 1 : prev.leftScore,
          rightScore: team === "right" ? prev.rightScore + 1 : prev.rightScore,
          rallyCount: prev.rallyCount + 1,
          server: team,
          history: [previous, ...prev.history],
          doublesPositions:
            prev.mode === "doubles" && servingSideWon
              ? swapDoublesPositions(prev.doublesPositions, team)
              : prev.doublesPositions,
        };

        const event: EventLog = {
          id: crypto.randomUUID(),
          time: formatTime(prev.elapsedSeconds),
          team,
          type: "Point",
          leftScore: next.leftScore,
          rightScore: next.rightScore,
        };

        return {
          ...next,
          events: [event, ...prev.events],
        };
      });
    },
    [formatTime],
  );

  const undo = useCallback(() => {
    setState((prev) => {
      const [previous, ...rest] = prev.history;
      if (!previous) return prev;
      return { ...previous, history: rest };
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
      leftPlayers: prev.rightPlayers,
      rightPlayers: prev.leftPlayers,
      doublesPositions: {
        left: { ...prev.doublesPositions.right },
        right: { ...prev.doublesPositions.left },
      },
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
    setState((prev) => createInitialState(prev.mode));
  }, []);

  const setMode = useCallback((mode: MatchMode) => {
    setState(createInitialState(mode));
  }, []);

  return {
    state,
    serviceInfo: getServiceInfo(state),
    addPoint,
    undo,
    togglePause,
    changeSide,
    tick,
    resetMatch,
    setMode,
    formatTime,
  };
}
