import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Undo2, Pause, Play, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  isPaused: boolean;
  onUndo: () => void;
  onTogglePause: () => void;
  onChangeSide: () => void;
  onAddPointLeft: () => void;
  onAddPointRight: () => void;
  layout?: "stacked" | "desktop";
}

export function MatchControls({
  isPaused,
  onUndo,
  onTogglePause,
  onChangeSide,
  onAddPointLeft,
  onAddPointRight,
  layout = "stacked",
}: Props) {
  if (layout === "desktop") {
    return (
      <div className="grid w-full grid-cols-[1.2fr_1fr_1fr_1fr_1.2fr] gap-3">
        <Button
          variant="team-left"
          size="lg"
          className="h-14 rounded-lg text-base active:translate-y-px"
          onClick={onAddPointLeft}
        >
          <span className="score-number text-2xl">+1</span>
          <span className="text-xs uppercase tracking-wide">Point Kiri</span>
        </Button>
        <ControlButton onClick={onUndo} icon={<Undo2 className="!size-4" />} label="Undo" />
        <ControlButton
          onClick={onTogglePause}
          icon={isPaused ? <Play className="!size-4" /> : <Pause className="!size-4" />}
          label={isPaused ? "Play" : "Pause"}
        />
        <ControlButton
          onClick={onChangeSide}
          icon={<RefreshCw className="!size-4" />}
          label="Ganti Side"
        />
        <Button
          variant="team-right"
          size="lg"
          className="h-14 rounded-lg text-base active:translate-y-px"
          onClick={onAddPointRight}
        >
          <span className="score-number text-2xl">+1</span>
          <span className="text-xs uppercase tracking-wide">Point Kanan</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Score buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="team-left"
          size="lg"
          className="h-14 min-w-0 rounded-lg px-2 text-base active:translate-y-px"
          onClick={onAddPointLeft}
        >
          <span className="score-number text-2xl">+1</span>
          <span className="text-[11px] uppercase tracking-wide">Point Kiri</span>
        </Button>
        <Button
          variant="team-right"
          size="lg"
          className="h-14 min-w-0 rounded-lg px-2 text-base active:translate-y-px"
          onClick={onAddPointRight}
        >
          <span className="score-number text-2xl">+1</span>
          <span className="text-[11px] uppercase tracking-wide">Point Kanan</span>
        </Button>
      </div>

      {/* Control buttons */}
      <div className="grid grid-cols-3 gap-2">
        <ControlButton onClick={onUndo} icon={<Undo2 className="!size-4" />} label="Undo" />
        <ControlButton
          onClick={onTogglePause}
          icon={isPaused ? <Play className="!size-4" /> : <Pause className="!size-4" />}
          label={isPaused ? "Play" : "Pause"}
        />
        <ControlButton
          onClick={onChangeSide}
          icon={<RefreshCw className="!size-4" />}
          label="Ganti Side"
        />
      </div>
    </div>
  );
}

function ControlButton({
  onClick,
  icon,
  label,
}: {
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <Button
      variant="control"
      className={cn(
        "h-11 min-w-0 flex-col gap-0.5 rounded-lg px-2 text-xs active:translate-y-px md:h-14 md:text-xs",
      )}
      onClick={onClick}
    >
      {icon}
      {label}
    </Button>
  );
}
