"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coins, ClipboardList, Sparkles, ShoppingBag } from "lucide-react";
import { useTodo, PARTNERS } from "@/context/TodoContext";

const NAV_ITEMS = [
  { href: "/", label: "오늘의 노동", icon: ClipboardList },
  { href: "/character", label: "파트너 & 승급", icon: Sparkles },
  { href: "/shop", label: "보수 상점", icon: ShoppingBag },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { coins, currentRank, selectedPartner } = useTodo();
  const partner = PARTNERS[selectedPartner];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r-2 border-ink bg-surface-container-low p-5 justify-between">
        <div className="space-y-6">
          <div className="ink-card-sm rounded-2xl p-4 bg-white">
            <p className="font-mono text-xs font-semibold tracking-wider text-outline">
              KUSA LABOR
            </p>
            <h1 className="font-display text-xl font-bold tracking-tight text-ink mt-0.5">
              풀뽑기 &amp; 토벌 노트
            </h1>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="px-2 py-0.5 rounded-full border border-ink bg-secondary-container font-semibold">
                {currentRank.tier}
              </span>
              <span className="font-mono text-on-surface-variant">{currentRank.code}</span>
            </div>
          </div>

          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all border-2 ${
                    active
                      ? "bg-primary text-on-primary border-ink shadow-[2px_2px_0px_#3B2B23]"
                      : "bg-white/70 text-ink border-transparent hover:border-ink hover:bg-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3">
          <div className="ink-card-sm rounded-2xl p-4 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-on-surface-variant">보유 코인</span>
              <Coins className="w-4 h-4 text-secondary" />
            </div>
            <p className="font-mono text-2xl font-bold text-ink mt-1">
              {coins.toLocaleString()} <span className="text-sm font-sans">C</span>
            </p>
          </div>
          <div className="text-xs text-on-surface-variant px-1 flex items-center justify-between">
            <span>현재 파트너</span>
            <span className="font-bold text-ink">{partner.name}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden sticky top-0 z-20 bg-surface-container-low/95 backdrop-blur border-b-2 border-ink px-4 py-3 flex items-center justify-between">
        <div>
          <span className="font-mono text-[10px] font-bold text-outline block leading-none">
            KUSA LABOR · {currentRank.tier}
          </span>
          <span className="font-display text-lg font-bold text-ink">풀뽑기 &amp; 토벌 노트</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-ink bg-secondary-container shadow-[2px_2px_0px_#3B2B23]">
          <Coins className="w-4 h-4 text-ink" />
          <span className="font-mono text-sm font-bold text-ink">{coins.toLocaleString()}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 pb-24 md:pb-10">
        <div className="max-w-4xl mx-auto px-4 py-6 md:px-8 md:py-8">{children}</div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t-2 border-ink px-2 py-2 flex justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                active ? "bg-primary text-on-primary" : "text-on-surface-variant"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
