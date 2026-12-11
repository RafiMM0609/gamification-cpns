"use client";

import { useEffect } from "react";
import { Flame, Sparkles, Star, Zap } from "lucide-react";
import { OyenAvatar } from "./OyenAvatar";

interface ComboOverlayProps {
  combo: number;
  visible: boolean;
  onDone: () => void;
}

const BURST_POINTS = [
  { bx: "-95px", by: "-75px", icon: "flame" },
  { bx: "95px", by: "-75px", icon: "sparkles" },
  { bx: "-115px", by: "10px", icon: "zap" },
  { bx: "115px", by: "10px", icon: "star" },
  { bx: "-75px", by: "85px", icon: "star" },
  { bx: "75px", by: "85px", icon: "flame" },
  { bx: "0px", by: "-115px", icon: "sparkles" },
  { bx: "0px", by: "105px", icon: "zap" },
] as const;

export function ComboOverlay({ combo, visible, onDone }: ComboOverlayProps) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onDone, 1650);
    return () => clearTimeout(t);
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={onDone}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/55 px-6 backdrop-blur-xs"
    >
      <div className="animate-spring-pop relative flex flex-col items-center text-center">
        {/* Radial Glow Halo */}
        <div className="pointer-events-none absolute -z-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,oklch(72%_0.2_55/0.55)_0%,transparent_70%)] blur-xl" />

        {/* Outward Icon Burst */}
        {BURST_POINTS.map((pt, i) => (
          <span
            key={i}
            className="animate-burst pointer-events-none absolute left-1/2 top-1/2 text-[oklch(82%_0.19_68)]"
            style={
              {
                "--bx": pt.bx,
                "--by": pt.by,
              } as React.CSSProperties
            }
          >
            {pt.icon === "flame" && (
              <Flame className="h-6 w-6 fill-current text-[oklch(72%_0.21_44)]" />
            )}
            {pt.icon === "sparkles" && <Sparkles className="h-6 w-6" />}
            {pt.icon === "zap" && (
              <Zap className="h-6 w-6 fill-current text-[oklch(75%_0.18_150)]" />
            )}
            {pt.icon === "star" && <Star className="h-5 w-5 fill-current" />}
          </span>
        ))}

        {/* Big Celebrating Barbar Oyen with escalating streak pose */}
        <OyenAvatar
          mood={combo >= 4 ? "asn" : "barbar"}
          size={152}
          bounceKey={combo}
          streak={combo}
          frameless
        />

        <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[oklch(72%_0.2_52)] px-4 py-1 text-xs font-black tracking-widest text-[oklch(18%_0.03_45)] shadow-lg">
          <Flame className="h-4 w-4 fill-current" />
          STREAK x{combo}!
        </div>

        <h2 className="mt-2 text-2xl font-black tracking-tight text-white drop-shadow">
          MODE BARBAR AKTIF!
        </h2>
        <p className="mt-1 inline-flex items-center gap-1 text-xs font-extrabold text-[oklch(82%_0.16_152)]">
          <Zap className="h-3.5 w-3.5 fill-current" />+{combo * 5} Bonus Combo XP
        </p>
      </div>
    </div>
  );
}
