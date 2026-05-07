import { ShieldCheck } from "lucide-react";
import type { CourtPlayer, ServiceCourt, ServiceInfo } from "@/lib/score-store";

interface Props {
  serviceInfo: ServiceInfo;
}

export function PlayerPositions({ serviceInfo }: Props) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-[inset_0_1px_0_oklch(1_0_0/0.04)]">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold uppercase tracking-wide text-foreground">Posisi Pemain</h3>
        <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-1 text-xs text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Aktif
        </span>
      </div>

      <div className="space-y-3">
        <PositionCourt
          mode={serviceInfo.mode}
          label="Service Saat Ini"
          players={[...serviceInfo.leftPlayers, ...serviceInfo.rightPlayers]}
        />

        <div className="rounded-lg border border-border bg-background/40 p-3 text-xs">
          <div className="grid grid-cols-[84px_1fr] gap-y-2">
            <span className="text-muted-foreground">Server</span>
            <span className="font-semibold text-foreground">
              {serviceInfo.serverPlayer.name} dari {courtLabel(serviceInfo.servingCourt)}
            </span>
            <span className="text-muted-foreground">Receiver</span>
            <span className="font-semibold text-foreground">
              {serviceInfo.receiverPlayer.name} di diagonal {courtLabel(serviceInfo.receivingCourt)}
            </span>
            <span className="text-muted-foreground">Mode</span>
            <span className="font-semibold text-foreground">
              {serviceInfo.mode === "doubles" ? "Ganda" : "Tunggal"}
            </span>
          </div>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-success">
          <ShieldCheck className="h-3.5 w-3.5" />
          Genap dari kanan, ganjil dari kiri
        </p>
      </div>
    </div>
  );
}

function courtLabel(court: ServiceCourt) {
  return court === "right" ? "kotak kanan" : "kotak kiri";
}

function pointClass(player: CourtPlayer) {
  const horizontal = player.side === "left" ? "left-[24%]" : "right-[24%]";
  const vertical =
    player.side === "left"
      ? player.court === "right"
        ? "bottom-[18%]"
        : "top-[20%]"
      : player.court === "right"
        ? "top-[20%]"
        : "bottom-[18%]";
  return `${horizontal} ${vertical}`;
}

function PositionCourt({
  label,
  players,
  mode,
}: {
  label: string;
  players: CourtPlayer[];
  mode: ServiceInfo["mode"];
}) {
  return (
    <div>
      <p className="mb-2 text-center text-xs text-muted-foreground">{label}</p>
      <div className="relative mx-auto aspect-[2/1] max-w-[190px] rounded-md border border-court-line/25 bg-court/70 p-2">
        <div className="absolute inset-2 rounded-sm border border-court-line/50" />
        <div className="absolute bottom-2 left-1/2 top-2 w-px bg-court-line/70" />
        <div className="absolute left-2 right-2 top-1/2 h-px bg-court-line/35" />
        {mode === "singles" && (
          <>
            <div className="absolute left-2 right-2 top-[28%] h-px bg-court-line/40" />
            <div className="absolute bottom-[28%] left-2 right-2 h-px bg-court-line/40" />
          </>
        )}
        {players.map((player) => (
          <span key={`${player.side}-${player.id}`} className={`absolute ${pointClass(player)}`}>
            <PlayerDot player={player} />
          </span>
        ))}
      </div>
    </div>
  );
}

function PlayerDot({ player }: { player: CourtPlayer }) {
  return (
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ring-2 ${
        player.isServer
          ? "ring-success"
          : player.isReceiver
            ? "ring-court-line/80"
            : "ring-transparent"
      } ${
        player.side === "left"
          ? "bg-team-left text-team-left-foreground"
          : "bg-team-right text-team-right-foreground"
      }`}
    >
      {player.label}
    </span>
  );
}
