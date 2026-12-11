"use client";

import { useEffect, useState } from "react";
import { Award, Gift, ShieldCheck, Sparkles, Star } from "lucide-react";
import { BadgeIcon, RankIcon } from "./AppIcons";
import { OyenAvatar } from "./OyenAvatar";
import { sfx } from "@/lib/sfx";
import {
  loadProgress,
  type BadgeIconName,
  type CelebrationPayload,
  type RankIconName,
} from "@/lib/store";

interface QueuedModal {
  kind: "rank" | "badge" | "chest" | "freeze";
  title: string;
  eyebrow: string;
  subtitle: string;
  speech: string;
  rankIcon?: RankIconName;
  badgeIcon?: BadgeIconName;
  rarity?: string;
}

export function CelebrationOverlay() {
  const [queue, setQueue] = useState<QueuedModal[]>([]);

  useEffect(() => {
    const onCelebrate = (ev: Event) => {
      const detail = (ev as CustomEvent<CelebrationPayload>).detail;
      if (!detail) return;
      const items: QueuedModal[] = [];

      if (detail.streakFreezeSaved) {
        items.push({
          kind: "freeze",
          eyebrow: "TIKET LIBUR AKTIF",
          title: "Streak Terselamatkan!",
          subtitle: "1 Tiket Libur dipakai otomatis. Api streak-mu tetap menyala!",
          speech: "“Hampir aja padam! Untung ada Tiket Libur, lanjut gas!”",
        });
      }

      if (detail.chestReward) {
        items.push({
          kind: "chest",
          eyebrow: "PETI MISI HARIAN",
          title: `+${detail.chestReward.xp} XP Bonus!`,
          subtitle: detail.chestReward.freezeAdded
            ? "Bonus +1 Tiket Libur Streak ditambahkan ke tasmu!"
            : "Tas Tiket Libur penuh (maks 3). Semangat terus!",
          speech: "“Misi harian tuntas semua! Ini hadiah spesial buat kamu!”",
        });
      }

      if (detail.rankUp) {
        items.push({
          kind: "rank",
          eyebrow: `NAIK PANGKAT · LEVEL ${detail.rankUp.level}`,
          title: detail.rankUp.title,
          subtitle: "Perjuanganmu mulai membuahkan hasil. Makin dekat ke NIP!",
          speech: `“Gokil! Selamat menyandang pangkat ${detail.rankUp.title}!”`,
          rankIcon: detail.rankUp.icon,
        });
      }

      if (detail.badges && detail.badges.length > 0) {
        for (const b of detail.badges) {
          items.push({
            kind: "badge",
            eyebrow: `LENCANA BARU · ${b.rarity}`,
            title: b.title,
            subtitle: b.desc,
            speech: "“Keren abis! Lencana baru masuk koleksi profilmu!”",
            badgeIcon: b.icon,
            rarity: b.rarity,
          });
        }
      }

      if (items.length > 0) {
        setQueue((prev) => [...prev, ...items]);
      }
    };

    window.addEventListener("oyen-celebration", onCelebrate);
    return () => window.removeEventListener("oyen-celebration", onCelebrate);
  }, []);

  const current = queue[0] ?? null;

  useEffect(() => {
    if (!current) return;
    const prog = loadProgress();
    if (current.kind === "rank" || current.kind === "chest") {
      sfx.comboFanfare(prog.sfxEnabled);
    } else {
      sfx.unlock(prog.sfxEnabled);
    }
  }, [current]);

  if (!current) return null;

  const dismiss = () => {
    const prog = loadProgress();
    sfx.click(prog.sfxEnabled);
    setQueue((prev) => prev.slice(1));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-sm"
      onClick={dismiss}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-spring-pop relative flex w-full max-w-sm flex-col items-center rounded-3xl border-2 border-[var(--accent-orange)] bg-[var(--surface)] px-6 pb-6 pt-5 text-center shadow-2xl"
      >
        {/* Subtle top floating sparkles */}
        <div className="pointer-events-none absolute -top-4 flex items-center gap-6 text-[var(--accent-orange)]">
          <Sparkles className="h-5 w-5 animate-bounce" />
          <Star className="h-6 w-6 fill-current animate-pulse" />
          <Sparkles className="h-5 w-5 animate-bounce" />
        </div>

        {/* Speech Bubble from Oyen */}
        <div className="relative mb-2 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface-warm)] px-4 py-2">
          <p className="text-xs font-black text-[var(--ink)]">
            {current.speech}
          </p>
          <div className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface-warm)]" />
        </div>

        <OyenAvatar
          mood={current.kind === "rank" ? "asn" : "barbar"}
          size={134}
          frameless
          streak={current.kind === "rank" ? 4 : 3}
          bounceKey={queue.length}
        />

        <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-orange)]/15 px-3 py-0.5 text-[10.5px] font-black uppercase tracking-wider text-[var(--accent-orange)]">
          {current.kind === "rank" && current.rankIcon && (
            <RankIcon name={current.rankIcon} className="h-3.5 w-3.5" />
          )}
          {current.kind === "badge" && current.badgeIcon && (
            <BadgeIcon name={current.badgeIcon} className="h-3.5 w-3.5" />
          )}
          {current.kind === "chest" && <Gift className="h-3.5 w-3.5" />}
          {current.kind === "freeze" && <ShieldCheck className="h-3.5 w-3.5" />}
          {current.eyebrow}
        </span>

        <h2 className="mt-2 text-2xl font-black tracking-tight text-[var(--ink)]">
          {current.title}
        </h2>
        <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--ink-muted)]">
          {current.subtitle}
        </p>

        {queue.length > 1 && (
          <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[var(--ink-muted)]">
            <Award className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
            +{queue.length - 1} penghargaan lagi menunggu
          </div>
        )}

        <button
          type="button"
          onClick={dismiss}
          className="btn-3d btn-primary mt-5 w-full rounded-2xl py-3 text-sm font-black"
        >
          {queue.length > 1 ? "Lihat Berikutnya" : "Lanjut Gas!"}
        </button>
      </div>
    </div>
  );
}
