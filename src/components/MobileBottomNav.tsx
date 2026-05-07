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
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card lg:hidden">
      <div className="flex items-center justify-around h-14">
        {tabs.map((tab) => (
          <Link
            key={tab.url}
            to={tab.url}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 text-[10px] font-medium transition-colors ${
              isActive(tab.url) ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <tab.icon className="h-5 w-5" />
            <span>{tab.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
