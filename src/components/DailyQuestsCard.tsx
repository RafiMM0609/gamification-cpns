"use client";

import { CheckCircle2, Gift, Shield, Target } from "lucide-react";
import { getDailyQuests, type UserProgress } from "@/lib/store";

interface DailyQuestsCardProps {
  progress: UserProgress;
  onClaimChest: () => void;
}

export function DailyQuestsCard({
  progress,
  onClaimChest,
}: DailyQuestsCardProps) {
  const quests = getDailyQuests(progress);

  if (quests.claimedToday) {
    return (
      <section className="mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)]/90 px-4 py-3 backdrop-blur-xs">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-green-soft)] text-[var(--accent-green)]">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-black text-[var(--ink)]">
              Peti Misi Harian Tuntas!
            </div>
            <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
              +60 XP diklaim · Tiket Libur: {progress.streakFreezes}/3
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-warm)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--accent-blue)]">
          <Shield className="h-3.5 w-3.5" />
          {progress.streakFreezes}
        </span>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-3 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)]/92 p-4 backdrop-blur-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-[var(--accent-orange)]" />
          <h2 className="text-xs font-black uppercase tracking-wider text-[var(--ink)]">
            Misi Harian ({quests.doneCount}/{quests.items.length})
          </h2>
        </div>
        <span
          title="Tiket Libur melindungi streak jika terlewat 1 hari"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-warm)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--accent-blue)]"
        >
          <Shield className="h-3 w-3" />
          Tiket Libur: {progress.streakFreezes}/3
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {quests.items.map((item) => {
          const pct = Math.min(
            100,
            Math.round((item.current / Math.max(1, item.target)) * 100)
          );
          return (
            <div
              key={item.id}
              className="flex flex-col gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-warm)]/80 px-3 py-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    item.done
                      ? "text-[var(--accent-green)]"
                      : "text-[var(--ink)]"
                  }`}
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${
                      item.done
                        ? "text-[var(--accent-green)]"
                        : "text-[var(--ink-muted)] opacity-45"
                    }`}
                  />
                  {item.label}
                </span>
                <span className="shrink-0 tabular-nums text-[11px] font-extrabold text-[var(--ink-muted)]">
                  {item.current}/{item.target}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bar-track)]">
                <div
                  className={`h-full rounded-full transition-[width] duration-400 ${
                    item.done ? "bg-[var(--accent-green)]" : "bar-solid"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {quests.allDone ? (
        <button
          type="button"
          onClick={onClaimChest}
          className="btn-3d btn-primary flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-black"
        >
          <Gift className="h-4 w-4" />
          Klaim Peti Harian (+60 XP &amp; +1 Tiket Libur)
        </button>
      ) : (
        <div className="flex items-center justify-between px-1 text-[11px] font-semibold text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1">
            <Gift className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
            Hadiah peti: +60 XP &amp; +1 Tiket Libur
          </span>
          <span>Selesaikan 3/3</span>
        </div>
      )}
    </section>
  );
}
