import { createFileRoute } from "@tanstack/react-router";
import { Moon, Sun, Volume2, Vibrate, Bell } from "lucide-react";

export const Route = createFileRoute("/pengaturan")({
  component: Pengaturan,
});

function SettingRow({ icon: Icon, label, desc, children }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  desc?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-muted-foreground shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          {desc && <p className="text-xs text-muted-foreground">{desc}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultOn} className="sr-only peer" />
      <div className="w-9 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-foreground after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
    </label>
  );
}

function Pengaturan() {
  return (
    <div className="p-4 lg:p-6 space-y-4 max-w-xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-foreground">Pengaturan</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Sesuaikan preferensi aplikasi</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 divide-y divide-border">
        <SettingRow icon={Moon} label="Mode Terang" desc="Ganti tema aplikasi">
          <Toggle />
        </SettingRow>
        <SettingRow icon={Volume2} label="Suara" desc="Notifikasi suara setiap poin">
          <Toggle defaultOn />
        </SettingRow>
        <SettingRow icon={Vibrate} label="Getaran" desc="Getaran saat poin masuk">
          <Toggle defaultOn />
        </SettingRow>
        <SettingRow icon={Bell} label="Notifikasi" desc="Tampilkan notifikasi pertandingan">
          <Toggle defaultOn />
        </SettingRow>
      </div>

      {/* User info */}
      <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">A</div>
        <div>
          <p className="text-sm font-semibold text-foreground">Alex</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-chart-3/20 text-chart-3">Premium</span>
        </div>
      </div>
    </div>
  );
}
