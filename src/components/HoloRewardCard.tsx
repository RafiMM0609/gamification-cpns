"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Fingerprint, Sparkles } from "lucide-react";
import { sfx } from "@/lib/sfx";

interface HoloRewardCardProps {
  title: string;
  subtitle: string;
  scoreLabel: string;
  rarity?: string;
  sfxEnabled: boolean;
  onUnlocked?: () => void;
}

export function HoloRewardCard({
  title,
  subtitle,
  scoreLabel,
  rarity = "HOLO · RARE",
  sfxEnabled,
  onUnlocked,
}: HoloRewardCardProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [charging, setCharging] = useState(false);
  const [charge, setCharge] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const stopCharge = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (e && e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore capture release errors on iOS Safari
      }
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCharging(false);
    if (!unlocked) setCharge(0);
  };

  const startCharge = (e: React.PointerEvent<HTMLDivElement>) => {
    if (unlocked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setCharging(true);
    let pct = 0;
    timerRef.current = setInterval(() => {
      pct += 8;
      setCharge(Math.min(100, pct));
      sfx.chargeTick(sfxEnabled, pct);
      if (pct >= 100) {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        setCharging(false);
        setUnlocked(true);
        sfx.unlock(sfxEnabled);
        onUnlocked?.();
      }
    }, 50);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!unlocked) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 18).toFixed(1)}deg`);
    el.style.setProperty("--ry", `${(px * 20).toFixed(1)}deg`);
    el.style.setProperty("--glare", `${(px * 80).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    stopCharge();
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glare", "-30%");
  };

  return (
    <div className="flex flex-col items-center gap-2.5 [perspective:700px]">
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={unlocked ? title : "Tahan kartu untuk membuka lencana"}
        onPointerDown={startCharge}
        onPointerUp={stopCharge}
        onPointerCancel={stopCharge}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`holo-card relative flex h-[156px] w-full max-w-[272px] cursor-pointer touch-none select-none flex-col justify-between rounded-2xl p-4 text-white ${
          unlocked
            ? "unlocked animate-spring-pop"
            : charging
              ? "animate-charge-shake"
              : ""
        }`}
      >
        {/* Rising energy charge fill while holding */}
        {!unlocked && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(72%_0.18_62/0.65)] via-[oklch(68%_0.16_156/0.35)] to-transparent transition-[height] duration-75"
            style={{ height: `${charge}%` }}
          />
        )}

        <div className="relative z-10 flex items-center justify-between text-[10.5px] font-extrabold tracking-wider opacity-90">
          <span className="inline-flex items-center gap-1">
            {unlocked ? (
              <>
                <Sparkles className="h-3.5 w-3.5 text-[oklch(86%_0.17_75)]" />
                {rarity}
              </>
            ) : (
              "LENCANA TERKUNCI"
            )}
          </span>
          <span>{scoreLabel}</span>
        </div>

        {unlocked ? (
          <div className="relative z-10 flex items-end justify-between gap-2">
            <div>
              <div className="text-base font-black tracking-tight">{title}</div>
              <div className="mt-0.5 text-xs opacity-85">{subtitle}</div>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
              <Award className="h-5 w-5 text-[oklch(88%_0.16_80)]" />
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center justify-center gap-1.5 py-2 text-center">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform ${
                charging ? "scale-115 border-[oklch(82%_0.17_62)]" : ""
              }`}
            >
              <Fingerprint className="h-6 w-6 text-[oklch(86%_0.16_70)]" />
            </div>
            <span className="text-xs font-extrabold tracking-wide">
              {charging ? `Membuka... ${charge}%` : "Tahan kartu ini"}
            </span>
          </div>
        )}
      </div>

      <span className="text-[11px] font-semibold text-[var(--ink-muted)]">
        {unlocked
          ? "Geser jari di atas kartu untuk efek 3D"
          : "Tekan & tahan langsung pada kartu lencana"}
      </span>
    </div>
  );
}
