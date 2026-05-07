import { Button } from "@/components/ui/button";
import { Undo2, Pause, Play, RefreshCw } from "lucide-react";

interface Props {
  isPaused: boolean;
  onUndo: () => void;
  onTogglePause: () => void;
  onChangeSide: () => void;
  onAddPointLeft: () => void;
  onAddPointRight: () => void;
}

export function MatchControls({ isPaused, onUndo, onTogglePause, onChangeSide, onAddPointLeft, onAddPointRight }: Props) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Score buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="team-left" size="lg" className="h-14 text-base" onClick={onAddPointLeft}>
          +1 Point Kiri
        </Button>
        <Button variant="team-right" size="lg" className="h-14 text-base" onClick={onAddPointRight}>
          +1 Point Kanan
        </Button>
      </div>

      {/* Control buttons */}
      <div className="grid grid-cols-3 gap-2">
        <Button variant="control" className="h-11 flex-col gap-0.5 text-xs" onClick={onUndo}>
          <Undo2 className="!size-4" />
          Undo
        </Button>
        <Button variant="control" className="h-11 flex-col gap-0.5 text-xs" onClick={onTogglePause}>
          {isPaused ? <Play className="!size-4" /> : <Pause className="!size-4" />}
          {isPaused ? "Play" : "Pause"}
        </Button>
        <Button variant="control" className="h-11 flex-col gap-0.5 text-xs" onClick={onChangeSide}>
          <RefreshCw className="!size-4" />
          Ganti Side
        </Button>
      </div>
    </div>
  );
}
