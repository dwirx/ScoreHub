import { Link, useRouterState } from "@tanstack/react-router";
import { Radio, Swords, History, Trophy, User } from "lucide-react";

const tabs = [
  { title: "Score", url: "/live-score", icon: Radio },
  { title: "Pertandingan", url: "/pertandingan", icon: Swords },
  { title: "Riwayat", url: "/riwayat", icon: History },
  { title: "Turnamen", url: "/turnamen", icon: Trophy },
  { title: "Akun", url: "/pengaturan", icon: User },
];

export function MobileBottomNav() {
  const currentPath = useRouterState({
    select: (s) => s.location.pathname,
  });
  const isActive = (path: string) => currentPath === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 shadow-[0_-18px_40px_-30px_oklch(0_0_0/0.9)] backdrop-blur lg:hidden">
      <div className="flex h-16 items-center justify-around px-2">
        {tabs.map((tab) => (
          <Link
            key={tab.url}
            to={tab.url}
            className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-semibold transition-colors ${
              isActive(tab.url)
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="h-5 w-5" />
            <span className="max-w-full truncate">{tab.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
