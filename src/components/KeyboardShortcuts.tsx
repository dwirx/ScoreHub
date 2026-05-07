export function KeyboardShortcuts() {
  const shortcuts = [
    { key: "A", action: "+1 Point Kiri" },
    { key: "D", action: "+1 Point Kanan" },
    { key: "Z", action: "Undo Point" },
    { key: "S", action: "Ganti Side" },
    { key: "P", action: "Pause / Play" },
    { key: "F", action: "Fullscreen" },
  ];

  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <h3 className="text-sm font-bold text-foreground mb-3">PINTASAN KEYBOARD</h3>
      <div className="space-y-2">
        {shortcuts.map((s) => (
          <div key={s.key} className="flex items-center gap-3 text-sm">
            <kbd className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-xs font-mono font-bold text-foreground border border-border">
              {s.key}
            </kbd>
            <span className="text-muted-foreground">{s.action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
