"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, ShieldCheck, Sparkles, Star } from "lucide-react";
import { BadgeIcon, RankIcon } from "./AppIcons";
import { OyenAvatar } from "./OyenAvatar";
import { sfx } from "@/lib/sfx";
import {
  loadProgress,
  type BadgeIconName,
  type CelebrationPayload,
  type RankIconName,
} from "@/lib/store";

interface StageItem {
  id: number;
  kind: "rank" | "chest";
  eyebrow: string;
  title: string;
  subtitle?: string;
  speech: string;
  rankIcon?: RankIconName;
}

interface ToastItem {
  id: number;
  kind: "badge" | "freeze";
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeIcon?: BadgeIconName;
}

let seqId = 1;

export function CelebrationOverlay() {
  const [stages, setStages] = useState<StageItem[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const openedAtRef = useRef<number>(0);

  useEffect(() => {
    const onCelebrate = (ev: Event) => {
      const detail = (ev as CustomEvent<CelebrationPayload>).detail;
      if (!detail) return;

      const nextStages: StageItem[] = [];
      const nextToasts: ToastItem[] = [];

      if (detail.streakFreezeSaved) {
        nextToasts.push({
          id: seqId++,
          kind: "freeze",
          eyebrow: "TIKET LIBUR AKTIF",
          title: "Streak Terselamatkan!",
          subtitle: "1 Tiket Libur terpakai otomatis",
        });
      }

      if (detail.badges && detail.badges.length > 0) {
        for (const b of detail.badges) {
          nextToasts.push({
            id: seqId++,
            kind: "badge",
            eyebrow: `LENCANA BARU · ${b.rarity}`,
            title: b.title,
            subtitle: b.desc,
            badgeIcon: b.icon,
          });
        }
      }

      if (detail.chestReward) {
        nextStages.push({
          id: seqId++,
          kind: "chest",
          eyebrow: "PETI MISI HARIAN",
          title: `+${detail.chestReward.xp} XP Bonus!`,
          subtitle: detail.chestReward.freezeAdded
            ? "+1 Tiket Libur Streak masuk ke tasmu"
            : "Tas Tiket Libur penuh (3/3)",
          speech: "“Misi harian beres semua! Ini hadiah buatmu!”",
        });
      }

      if (detail.rankUp) {
        nextStages.push({
          id: seqId++,
          kind: "rank",
          eyebrow: `NAIK PANGKAT · LEVEL ${detail.rankUp.level}`,
          title: detail.rankUp.title,
          speech: `“Gokil! Selamat naik pangkat jadi ${detail.rankUp.title}!”`,
          rankIcon: detail.rankUp.icon,
        });
      }

      if (nextToasts.length > 0) {
        setToasts((prev) => [...prev, ...nextToasts]);
      }
      if (nextStages.length > 0) {
        setStages((prev) => [...prev, ...nextStages]);
      }
    };

    window.addEventListener("oyen-celebration", onCelebrate);
    return () => window.removeEventListener("oyen-celebration", onCelebrate);
  }, []);

  const currentStage = stages[0] ?? null;
  const currentToast = toasts[0] ?? null;

  // Play fanfare & arm 420ms accidental-tap guard when a full-screen stage opens
  useEffect(() => {
    if (!currentStage) return;
    openedAtRef.current = Date.now();
    const prog = loadProgress();
    sfx.comboFanfare(prog.sfxEnabled);
  }, [currentStage]);

  // Auto-dismiss non-blocking top toast after 2.8s + play subtle unlock chime
  useEffect(() => {
    if (!currentToast) return;
    const prog = loadProgress();
    if (!currentStage) {
      sfx.unlock(prog.sfxEnabled);
    }
    const timer = setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 2800);
    return () => clearTimeout(timer);
  }, [currentToast, currentStage]);

  const dismissStage = () => {
    if (Date.now() - openedAtRef.current < 420) return;
    const prog = loadProgress();
    sfx.click(prog.sfxEnabled);
    setStages((prev) => prev.slice(1));
  };

  const dismissToast = () => {
    setToasts((prev) => prev.slice(1));
  };

  return (
    <>
      {/* 1. Non-Blocking Top Toast for Badges & Streak Freeze */}
      {currentToast && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3"
        >
          <button
            type="button"
            onClick={dismissToast}
            className="animate-spring-pop pointer-events-auto flex max-w-sm cursor-pointer items-center gap-3 rounded-2xl border-2 border-[var(--accent-orange)] bg-[var(--surface)]/95 px-3.5 py-2.5 text-left shadow-xl backdrop-blur-md"
          >
            <OyenAvatar
              mood="barbar"
              size={42}
              frameless
              streak={3}
              bounceKey={currentToast.id}
            />
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[var(--accent-orange)]">
                {currentToast.kind === "badge" && currentToast.badgeIcon && (
                  <BadgeIcon
                    name={currentToast.badgeIcon}
                    className="h-3 w-3"
                  />
                )}
                {currentToast.kind === "freeze" && (
                  <ShieldCheck className="h-3 w-3" />
                )}
                <span>{currentToast.eyebrow}</span>
              </div>
              <div className="truncate text-sm font-black text-[var(--ink)]">
                {currentToast.title}
              </div>
              <div className="line-clamp-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                {currentToast.subtitle}
              </div>
            </div>
          </button>
        </div>
      )}

      {/* 2. Frameless Full-Screen Celebration Stage for Rank-Up & Daily Chest (Tap Anywhere!) */}
      {currentStage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={dismissStage}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-black/62 px-6 text-center backdrop-blur-sm select-none"
        >
          <div className="animate-spring-pop relative flex max-w-xs flex-col items-center">
            {/* Warm Radial Glow Halo */}
            <div className="pointer-events-none absolute -z-10 h-60 w-60 rounded-full bg-[radial-gradient(circle,oklch(75%_0.19_58/0.52)_0%,transparent_70%)] blur-xl" />

            {/* Top Sparkle Trio */}
            <div className="pointer-events-none mb-2 flex items-center gap-5 text-[oklch(84%_0.18_70)]">
              <Sparkles className="h-5 w-5 animate-bounce" />
              <Star className="h-6 w-6 fill-current animate-pulse" />
              <Sparkles className="h-5 w-5 animate-bounce" />
            </div>

            {/* Oyen Speech Bubble */}
            <div className="relative mb-2 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] px-4 py-2 shadow-md">
              <p className="text-xs font-black text-[var(--ink)]">
                {currentStage.speech}
              </p>
              <div className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface)]" />
            </div>

            <OyenAvatar
              mood="asn"
              size={158}
              frameless
              streak={4}
              bounceKey={currentStage.id}
            />

            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[oklch(74%_0.19_55)] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-[oklch(18%_0.03_45)] shadow-lg">
              {currentStage.kind === "rank" && currentStage.rankIcon && (
                <RankIcon name={currentStage.rankIcon} className="h-3.5 w-3.5" />
              )}
              {currentStage.kind === "chest" && (
                <Gift className="h-3.5 w-3.5" />
              )}
              {currentStage.eyebrow}
            </span>

            <h2 className="mt-2.5 text-3xl font-black tracking-tight text-white drop-shadow">
              {currentStage.title}
            </h2>

            {currentStage.subtitle && (
              <p className="mt-1 text-xs font-extrabold text-[oklch(86%_0.15_152)]">
                {currentStage.subtitle}
              </p>
            )}

            <span className="mt-7 animate-pulse text-xs font-bold tracking-wide text-white/70">
              {stages.length > 1
                ? "Ketuk di mana saja untuk lihat berikutnya"
                : "Ketuk di mana saja untuk lanjut"}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
