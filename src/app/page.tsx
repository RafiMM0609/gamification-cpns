"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  Crown,
  Fish,
  Heart,
  ShieldAlert,
  Shapes,
  Sparkles,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import { RankIcon } from "@/components/AppIcons";
import { DailyQuestsCard } from "@/components/DailyQuestsCard";
import { DailyScratchCard } from "@/components/DailyScratchCard";
import { OyenAvatar, type OyenMood } from "@/components/OyenAvatar";
import type { Category } from "@/lib/questions/types";
import { sfx } from "@/lib/sfx";
import {
  claimDailyChest,
  createDefaultProgress,
  getDailyQuests,
  getRankProgress,
  isScratchClaimedToday,
  loadProgress,
  recordScratchClaim,
  type UserProgress,
} from "@/lib/store";

const PET_QUOTES = [
  "Purrrr~ Semangat terus ya, NIP makin dekat!",
  "Meow! Tap-tap aku boleh, tapi jangan lupa gas soal hari ini!",
  "Gaspoll! Passing grade SKD itu cuma masalah jam terbang!",
  "Hehe geli! Ayo buktikan kamu siap tembus CAT BKN!",
];

interface PathNode {
  href: string;
  short: string;
  title: string;
  sub: string;
  offsetClass: string;
  icon: typeof BookOpen;
  category?: Category;
  isBoss: boolean;
}

const PATH_NODES: PathNode[] = [
  {
    href: "/drill/twk",
    short: "TWK",
    title: "Wawasan Kebangsaan",
    sub: "UUD 1945 · Pancasila · EYD",
    offsetClass: "-translate-x-10 sm:-translate-x-14",
    icon: BookOpen,
    category: "TWK",
    isBoss: false,
  },
  {
    href: "/drill/tiu-numerik",
    short: "TIU Numerik",
    title: "Deret & Hitung Cepat",
    sub: "Generator 100% Akurat",
    offsetClass: "translate-x-10 sm:translate-x-14",
    icon: Calculator,
    category: "TIU",
    isBoss: false,
  },
  {
    href: "/drill/tiu-figural",
    short: "TIU Figural",
    title: "Serial Gambar SVG",
    sub: "Pola Rotasi & Bentuk",
    offsetClass: "-translate-x-10 sm:-translate-x-14",
    icon: Shapes,
    category: "TIU",
    isBoss: false,
  },
  {
    href: "/drill/tiu-verbal",
    short: "TIU Verbal",
    title: "Silogisme & Analogi",
    sub: "Logika Deduktif Cepat",
    offsetClass: "translate-x-10 sm:translate-x-14",
    icon: Brain,
    category: "TIU",
    isBoss: false,
  },
  {
    href: "/drill/tkp",
    short: "TKP",
    title: "Karakteristik Pribadi",
    sub: "Studi Kasus Bobot 1–5",
    offsetClass: "-translate-x-8 sm:-translate-x-12",
    icon: Users,
    category: "TKP",
    isBoss: false,
  },
  {
    href: "/tryout",
    short: "BOSS CAT",
    title: "Simulasi Mini CAT BKN",
    sub: "22 Soal · 20 Menit · Passing Grade",
    offsetClass: "translate-x-0",
    icon: Crown,
    isBoss: true,
  },
];

interface PetParticle {
  id: number;
  kind: "sparkles" | "heart" | "fish";
  bx: string;
  by: string;
}

function getCategoryMastery(progress: UserProgress, cat?: Category) {
  if (!cat) return null;
  const st = progress.stats[cat];
  if (st.answered === 0) {
    return { answered: 0, acc: 0, mastered: false };
  }
  const acc = Math.round((st.optimal / st.answered) * 100);
  return { answered: st.answered, acc, mastered: st.answered >= 5 && acc >= 80 };
}

function getRecommendedNodeIndex(progress: UserProgress): {
  index: number;
  badgeText: string;
} {
  const candidates: Array<{ idx: number; cat: Category }> = [
    { idx: 0, cat: "TWK" },
    { idx: 1, cat: "TIU" },
    { idx: 4, cat: "TKP" },
  ];

  // Prioritize any unplayed category first
  for (const c of candidates) {
    if (progress.stats[c.cat].answered === 0) {
      return { index: c.idx, badgeText: "MULAI!" };
    }
  }

  // Otherwise highlight the weakest category so study is adaptive
  let weakest = candidates[0];
  let weakestAcc = Infinity;
  for (const c of candidates) {
    const st = progress.stats[c.cat];
    const acc = st.optimal / Math.max(1, st.answered);
    if (acc < weakestAcc) {
      weakestAcc = acc;
      weakest = c;
    }
  }

  // If all 3 categories are already >= 80%, point to BOSS CAT!
  if (weakestAcc >= 0.8) {
    return { index: PATH_NODES.length - 1, badgeText: "SIAP CAT!" };
  }
  return { index: weakest.idx, badgeText: "FOKUS!" };
}

export default function HomePage() {
  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress());
  const [hour, setHour] = useState<number>(12);
  const [petCount, setPetCount] = useState(0);
  const [customQuote, setCustomQuote] = useState<string | null>(null);
  const [particles, setParticles] = useState<PetParticle[]>([]);

  useEffect(() => {
    const sync = () => setProgress(loadProgress());
    sync();
    setHour(new Date().getHours());
    window.addEventListener("oyen-progress-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("oyen-progress-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const rankProg = getRankProgress(progress);
  const rank = rankProg.current;
  const rankPct = rankProg.pct;
  const dailyPct = Math.min(
    100,
    Math.round((progress.answeredToday / progress.dailyGoal) * 100)
  );
  const goalReached = progress.answeredToday >= progress.dailyGoal;
  const dailyQuests = getDailyQuests(progress);
  const recommended = getRecommendedNodeIndex(progress);

  let oyenMood: OyenMood = "hero";
  let defaultSpeech =
    "Tap aku buat semangat! Yuk kejar 3 Misi Harian bareng hari ini.";
  if (petCount > 0 && petCount % 2 === 1) {
    oyenMood = "barbar";
  } else if (dailyQuests.allDone && !dailyQuests.claimedToday) {
    oyenMood = "asn";
    defaultSpeech = "Misi harian tuntas 3/3! Klaim Peti Bonus di bawah yuk!";
  } else if (rankProg.pct >= 80 && !rankProg.isMax && rankProg.next) {
    oyenMood = "barbar";
    defaultSpeech = `Dikit lagi naik ke Lv.${rankProg.next.level} (${rankProg.next.title})! Gas 1 sesi lagi!`;
  } else if (goalReached) {
    oyenMood = "asn";
    defaultSpeech =
      "Target 10 soal beres! Coba Sprint 60 Detik atau Boss Simulasi CAT!";
  } else if (hour >= 21 || hour < 5) {
    oyenMood = "begadang";
    defaultSpeech =
      "Pejuang SKD jalur malam! Cicil 5 soal dulu biar streak aman.";
  } else if (progress.vaultIds.length >= 3) {
    defaultSpeech = `Ada ${progress.vaultIds.length} soal di Vault nih, sikat ulang biar makin mantap!`;
  }

  const activeSpeech = customQuote ?? defaultSpeech;

  const handlePetOyen = () => {
    const nextCount = petCount + 1;
    setPetCount(nextCount);
    setCustomQuote(PET_QUOTES[nextCount % PET_QUOTES.length]);
    sfx.correct(progress.sfxEnabled, (nextCount % 4) + 1);

    const kinds: PetParticle["kind"][] = ["sparkles", "heart", "fish"];
    const batch: PetParticle[] = kinds.map((kind, i) => ({
      id: Date.now() + i,
      kind,
      bx: `${(i - 1) * 34 + (Math.random() - 0.5) * 14}px`,
      by: `${-36 - Math.random() * 26}px`,
    }));
    setParticles(batch);
    setTimeout(() => setParticles([]), 700);
  };

  const handleScratchClaim = () => {
    const updated = recordScratchClaim(progress, 25);
    setProgress(updated);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const handleClaimChest = () => {
    const updated = claimDailyChest(progress);
    setProgress(updated);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  return (
    <div className="flex flex-col gap-5 pb-8">
      {/* 1. OPEN FRAMELESS LIVING STAGE */}
      <section className="flex flex-col items-center pt-1 text-center">
        {/* Reactive Speech Bubble Directly Above Oyen */}
        <div className="relative mb-2 max-w-xs rounded-2xl border border-[var(--line)] bg-[var(--surface)]/92 px-3.5 py-2 shadow-xs backdrop-blur-xs">
          <p className="text-[11.5px] font-extrabold leading-snug text-[var(--ink)]">
            “{activeSpeech}”
          </p>
          <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[var(--line)] bg-[var(--surface)]" />
        </div>

        {/* Interactive Frameless Oyen */}
        <button
          type="button"
          onClick={handlePetOyen}
          aria-label="Elus Oyen"
          className="group relative cursor-pointer focus:outline-none"
        >
          <OyenAvatar
            mood={oyenMood}
            size={128}
            bounceKey={petCount}
            frameless
            interactive
            className="animate-float-bob transition-transform active:scale-95"
          />
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-burst pointer-events-none absolute left-1/2 top-1/3 text-[var(--accent-orange)]"
              style={
                {
                  "--bx": p.bx,
                  "--by": p.by,
                } as React.CSSProperties
              }
            >
              {p.kind === "sparkles" && <Sparkles className="h-5 w-5" />}
              {p.kind === "heart" && (
                <Heart className="h-5 w-5 fill-current text-[var(--accent-red)]" />
              )}
              {p.kind === "fish" && <Fish className="h-5 w-5" />}
            </span>
          ))}
        </button>

        {/* Compact Floating Rank Pill */}
        <div className="mt-1.5 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-3 py-0.5 text-xs font-extrabold text-[var(--ink)] backdrop-blur-xs">
            <RankIcon
              name={rank.icon}
              className="h-3.5 w-3.5 text-[var(--accent-orange)]"
            />
            Lv.{rank.level} · {rank.title}
          </span>
        </div>

        {/* Sleek Floating Progress Strip */}
        <div className="mt-3 grid w-full max-w-md grid-cols-2 gap-3 px-1">
          <div className="text-left">
            <div className="mb-1 flex justify-between text-[10.5px] font-extrabold text-[var(--ink-muted)]">
              <span>Pangkat</span>
              <span>
                {rankProg.isMax
                  ? "MAX"
                  : `${rankProg.xpInLevel}/${rankProg.xpNeeded}`}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--bar-track)]">
              <div
                className="bar-solid h-full rounded-full transition-[width] duration-500"
                style={{ width: `${rankPct}%` }}
              />
            </div>
          </div>

          <div className="text-left">
            <div className="mb-1 flex justify-between text-[10.5px] font-extrabold text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1">
                {goalReached && (
                  <CheckCircle2 className="h-3 w-3 text-[var(--accent-green)]" />
                )}
                Misi Harian
              </span>
              <span>
                {progress.answeredToday}/{progress.dailyGoal}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--bar-track)]">
              <div
                className="h-full rounded-full bg-[var(--accent-green)] transition-[width] duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Rank-up Gate Hint */}
        {rankProg.gateReason && rankProg.gateHref && (
          <Link
            href={rankProg.gateHref}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-orange)] bg-[var(--surface)]/90 px-3 py-1 text-[11px] font-extrabold text-[var(--accent-orange)] shadow-xs"
          >
            <span>{rankProg.gateReason}</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}

        {/* Quick Actions: Primary Drill + Sprint 60d + Simulasi CAT */}
        <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2.5">
          <Link
            href="/drill/campuran"
            className="btn-3d btn-primary col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black"
          >
            <Sparkles className="h-4 w-4" />
            Latihan Cepat 5 Menit
          </Link>
          <Link
            href="/sprint"
            className="btn-3d btn-neutral inline-flex items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-extrabold"
          >
            <Zap className="h-4 w-4 text-[var(--accent-orange)]" />
            <span>
              Sprint 60d
              {progress.sprintBestCount > 0
                ? ` · Best ${progress.sprintBestCount}`
                : ""}
            </span>
          </Link>
          <Link
            href="/tryout"
            className="btn-3d btn-neutral inline-flex items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-extrabold"
          >
            <Timer className="h-4 w-4 text-[var(--primary)]" />
            Simulasi CAT
          </Link>
        </div>
      </section>

      {/* 2. MISTAKE VAULT */}
      {progress.vaultIds.length > 0 && (
        <Link
          href="/vault"
          className="btn-3d mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)]/90 px-3.5 py-3 text-left backdrop-blur-xs hover:border-[var(--accent-red)]"
        >
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-red-soft)] text-[var(--accent-red)]">
              <ShieldAlert className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse rounded-full bg-[var(--accent-red)]" />
            </div>
            <div>
              <div className="text-xs font-black text-[var(--ink)]">
                Mistake Vault · {progress.vaultIds.length} soal
              </div>
              <div className="text-[11px] font-semibold text-[var(--ink-muted)]">
                Taklukkan ulang buat bonus XP
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
        </Link>
      )}

      {/* 3. 3 DAILY QUESTS + CHEST REWARD */}
      <DailyQuestsCard progress={progress} onClaimChest={handleClaimChest} />

      {/* 4. DAILY SCRATCH-OFF BONUS CARD */}
      <DailyScratchCard
        claimed={isScratchClaimedToday(progress)}
        sfxEnabled={progress.sfxEnabled}
        onClaim={handleScratchClaim}
      />

      {/* 5. DYNAMIC WINDING 3D QUEST PATH */}
      <section className="mx-auto flex w-full max-w-md flex-col items-center pt-1">
        <div className="mb-4 text-center">
          <span className="rounded-full border border-[var(--line)] bg-[var(--surface)]/85 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[var(--ink-muted)] backdrop-blur-xs">
            Peta Petualangan SKD
          </span>
        </div>

        <div className="relative flex w-full flex-col items-center gap-7 py-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 620"
            className="pointer-events-none absolute inset-y-4 left-1/2 -z-10 h-[calc(100%-32px)] w-[200px] -translate-x-1/2 opacity-45"
            fill="none"
          >
            <path
              d="M65 25 C 155 85, 155 135, 135 145 C 45 195, 45 245, 65 265 C 155 315, 155 365, 135 385 C 45 435, 45 485, 72 505 C 100 535, 100 565, 100 595"
              stroke="var(--ink-muted)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 10"
            />
          </svg>

          {PATH_NODES.map((node, i) => {
            const Icon = node.icon;
            const isHighlighted = i === recommended.index;
            const mastery = getCategoryMastery(progress, node.category);
            return (
              <Link
                key={node.href}
                href={node.href}
                className={`group relative flex flex-col items-center gap-1.5 transition-transform ${node.offsetClass}`}
              >
                {isHighlighted && (
                  <span className="animate-float-bob mb-0.5 rounded-full bg-[var(--accent-orange)] px-2.5 py-0.5 text-[10px] font-black tracking-wide text-white shadow-sm">
                    {recommended.badgeText}
                  </span>
                )}

                <div
                  className={`btn-3d relative flex items-center justify-center rounded-full border-4 transition-transform group-hover:scale-105 ${
                    node.isBoss
                      ? "h-20 w-20 border-[var(--accent-orange-dark)] bg-[var(--accent-orange)] text-[var(--primary-ink)] shadow-[0_7px_0_var(--accent-orange-dark)]"
                      : isHighlighted
                        ? "h-18 w-18 border-[var(--primary-dark)] bg-[var(--primary)] text-[var(--primary-ink)] shadow-[0_7px_0_var(--primary-dark)]"
                        : mastery?.mastered
                          ? "h-16 w-16 border-[var(--accent-green-dark)] bg-[var(--accent-green)] text-white shadow-[0_6px_0_var(--accent-green-dark)]"
                          : "h-16 w-16 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[0_6px_0_var(--line)] group-hover:border-[var(--primary)]"
                  }`}
                >
                  <Icon className={node.isBoss ? "h-8 w-8" : "h-7 w-7"} />
                  {mastery?.mastered && !node.isBoss && (
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-[var(--accent-green)] text-white shadow-xs">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)]/90 px-3 py-1 text-center shadow-xs backdrop-blur-xs">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-black text-[var(--ink)]">
                    <span>{node.short}</span>
                    {mastery && mastery.answered > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold ${
                          mastery.mastered
                            ? "bg-[var(--accent-green-soft)] text-[var(--accent-green-ink)]"
                            : "bg-[var(--surface-warm)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {mastery.acc}%
                      </span>
                    )}
                  </div>
                  <div className="text-[10.5px] font-semibold text-[var(--ink-muted)]">
                    {mastery && mastery.answered > 0
                      ? `${mastery.answered} soal dikerjakan`
                      : node.sub}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
