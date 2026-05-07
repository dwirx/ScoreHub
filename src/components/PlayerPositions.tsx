interface Props {
  server: "left" | "right";
}

export function PlayerPositions({ server }: Props) {
  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-foreground">POSISI PEMAIN (OTOMATIS)</h3>
        <span className="flex items-center gap-1.5 text-xs text-success">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          Aktif
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-2">Sebelum</p>
          <div className="flex justify-center gap-2">
            <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">K</span>
            <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">M</span>
            <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">H</span>
            <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">A</span>
          </div>
        </div>

        <div className="text-center text-muted-foreground text-lg">↓</div>
        <div>
          <p className="text-xs text-muted-foreground mb-2">Sesudah</p>
          <div className="flex justify-center gap-2">
            {server === "left" ? (
              <>
                <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">M</span>
                <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">K</span>
                <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">H</span>
                <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">A</span>
              </>
            ) : (
              <>
                <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">K</span>
                <span className="w-7 h-7 rounded-full bg-team-left flex items-center justify-center text-[10px] font-bold text-team-left-foreground">M</span>
                <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">A</span>
                <span className="w-7 h-7 rounded-full bg-team-right flex items-center justify-center text-[10px] font-bold text-team-right-foreground">H</span>
              </>
            )}
          </div>
        </div>

        <p className="text-xs text-success flex items-center gap-1">
          <span>✓</span> Mengikuti peraturan BWF
        </p>
      </div>
    </div>
  );
}
