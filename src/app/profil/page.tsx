"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  LogIn,
  LogOut,
  RotateCcw,
  Shield,
  Trash2,
  Trophy,
  UserCheck,
  XCircle,
  Zap,
} from "lucide-react";
import { BadgeIcon, RankIcon } from "@/components/AppIcons";
import { OyenAvatar } from "@/components/OyenAvatar";
import {
  deleteAccountClient,
  fetchSession,
  logoutClient,
  type ClientUser,
} from "@/lib/auth-client";
import type { Category } from "@/lib/questions/types";
import {
  BADGE_DEFS,
  createDefaultProgress,
  getRankProgress,
  hydrateServerProgress,
  loadProgress,
  RANKS,
  saveProgress,
  type UserProgress,
} from "@/lib/store";

import type { LeaderboardEntry } from "@/app/api/leaderboard/route";

const CATEGORIES: Category[] = ["TWK", "TIU", "TKP"];

export default function ProfilPage() {
  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress());
  const [user, setUser] = useState<ClientUser | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [leaderboard, setLeaderboard] = useState<{
    weekKey: string;
    totalPlayers: number;
    entries: LeaderboardEntry[];
    myEntry: LeaderboardEntry | null;
  } | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    fetchSession((serverProg) => {
      const merged = hydrateServerProgress(serverProg);
      setProgress(merged);
    }).then((s) => setUser(s.user));

    fetch("/api/leaderboard", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.entries)) setLeaderboard(data);
      })
      .catch(() => {});
  }, []);

  const rankProg = getRankProgress(progress);
  const rank = rankProg.current;

  const handleReset = () => {
    if (!window.confirm("Reset seluruh progres XP, streak, dan lencana?")) return;
    const fresh = createDefaultProgress();
    saveProgress(fresh);
    setProgress(fresh);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const handleDeleteAccount = async () => {
    if (deleting) return;
    const ok = window.confirm(
      "Hapus akun beserta seluruh data progres di server secara permanen? Tindakan ini tidak bisa dibatalkan."
    );
    if (!ok) return;
    setDeleting(true);
    try {
      const deleted = await deleteAccountClient();
      if (deleted) {
        const fresh = createDefaultProgress();
        saveProgress(fresh);
        setProgress(fresh);
        setUser(null);
        window.dispatchEvent(new Event("oyen-progress-updated"));
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Account Sync Card */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)]/92 px-5 py-4 backdrop-blur-xs">
        {user ? (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-green-soft)] text-[var(--accent-green)]">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-[var(--ink)]">
                    {user.name}
                  </span>
                  <span className="rounded-full bg-[var(--tag-bg)] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[var(--tag-ink)]">
                    {user.provider === "both" ? "Google + Email" : user.provider}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[var(--ink-muted)]">
                  {user.email} · Progres tersinkron
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await logoutClient();
                  setUser(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-warm)] px-3 py-2 text-xs font-extrabold text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDeleteAccount}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-warm)] px-3 py-2 text-xs font-extrabold text-[var(--accent-red)] disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {deleting ? "Menghapus..." : "Hapus Akun"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <div className="text-sm font-black text-[var(--ink)]">
                Mode Tamu (Lokal)
              </div>
              <div className="text-xs font-semibold text-[var(--ink-muted)]">
                Masuk dengan Google atau Email agar XP &amp; pangkat aman.
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href="/auth"
                className="btn-3d btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold"
              >
                <LogIn className="h-3.5 w-3.5" />
                Masuk / Daftar
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Rank Header */}
      <section className="flex flex-col items-center justify-between gap-4 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5 sm:flex-row">
        <div className="flex items-center gap-4">
          <OyenAvatar
            mood={rank.level >= 3 ? "asn" : "hero"}
            size={84}
          />
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--accent-orange)]">
              <RankIcon name={rank.icon} className="h-3.5 w-3.5" />
              LEVEL {rank.level}
            </span>
            <h1 className="text-xl font-black">{rank.title}</h1>
            <p className="text-xs font-bold text-[var(--ink-muted)]">
              {progress.xp} XP · Streak {progress.streak} hari ·{" "}
              {progress.unlockedBadges.length}/{BADGE_DEFS.length} Lencana
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-warm)] px-2 py-0.5 text-[var(--accent-blue)]">
                <Shield className="h-3 w-3" />
                Tiket Libur: {progress.streakFreezes}/3
              </span>
              {progress.sprintBestCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-warm)] px-2 py-0.5 text-[var(--accent-orange)]">
                  <Zap className="h-3 w-3" />
                  Sprint Best: {progress.sprintBestCount}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-warm)] px-3 py-2 text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--accent-red)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progres
        </button>
      </section>

      {/* Subtest Radar / Accuracy Bars */}
      <section className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5">
        <h2 className="text-sm font-black">Analisis Kekuatan per Subtes</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const st = progress.stats[cat];
            const acc =
              st.answered > 0 ? Math.round((st.optimal / st.answered) * 100) : 0;
            return (
              <div
                key={cat}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black">{cat}</span>
                  <span className="text-xs font-extrabold text-[var(--accent-blue)]">
                    {acc}%
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--bar-track)]">
                  <div
                    className="bar-solid h-full rounded-full transition-[width] duration-500"
                    style={{ width: `${acc}%` }}
                  />
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                  {st.optimal}/{st.answered} jawaban optimal · {st.points} poin
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Jenjang Pangkat 10 Level + Syarat */}
      <section className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-black">Jenjang Pangkat CPNS</h2>
          <span className="text-xs font-extrabold text-[var(--ink-muted)]">
            {rankProg.isMax
              ? "MAX LEVEL"
              : `${rankProg.xpInLevel}/${rankProg.xpNeeded} XP → Lv.${rankProg.next?.level}`}
          </span>
        </div>
        {rankProg.gateReason && (
          <p className="mt-1.5 text-xs font-extrabold text-[var(--accent-orange)]">
            {rankProg.gateReason}
          </p>
        )}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {RANKS.map((r) => {
            const unlocked = r.level <= rank.level;
            const isCurrent = r.level === rank.level;
            const gateText = r.gate
              ? [
                  r.gate.minPassedTryouts
                    ? `Lulus ${r.gate.minPassedTryouts}× CAT`
                    : null,
                  r.gate.requireCleanVault ? "Vault bersih" : null,
                ]
                  .filter(Boolean)
                  .join(" + ")
              : null;

            return (
              <div
                key={r.level}
                className={`flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 text-xs ${
                  isCurrent
                    ? "border-[var(--accent-orange)] bg-[var(--surface-warm)] font-extrabold"
                    : unlocked
                      ? "border-[var(--line)] bg-[var(--surface-warm)]/60 font-bold"
                      : "border-[var(--line)] bg-[var(--surface)] opacity-55"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--accent-orange)]">
                    <RankIcon name={r.icon} className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[var(--ink)]">
                      Lv.{r.level} · {r.title}
                    </div>
                    {gateText && (
                      <div className="text-[10.5px] font-semibold text-[var(--ink-muted)]">
                        Syarat: {gateText}
                      </div>
                    )}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--ink-muted)]">
                  {r.minXp} XP
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly Leaderboard */}
      <section className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-[var(--accent-orange)]" />
            <h2 className="text-sm font-black">Papan Peringkat Minggu Ini</h2>
          </div>
          {leaderboard && (
            <span className="rounded-full bg-[var(--surface-warm)] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[var(--ink-muted)]">
              {leaderboard.weekKey} · {leaderboard.totalPlayers} pejuang
            </span>
          )}
        </div>

        {!leaderboard || leaderboard.entries.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-4 text-center text-xs font-semibold text-[var(--ink-muted)]">
            Belum ada akun terdaftar di peringkat minggu ini.{" "}
            {!user && (
              <Link
                href="/auth"
                className="font-extrabold text-[var(--primary)] underline"
              >
                Daftar sekarang
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {leaderboard.entries.map((entry) => (
              <div
                key={`${entry.pos}-${entry.name}`}
                className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-xs ${
                  entry.isSelf
                    ? "border-[var(--accent-orange)] bg-[var(--surface-warm)] font-black"
                    : "border-[var(--line)] bg-[var(--surface-warm)]/60 font-bold"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-black ${
                      entry.pos === 1
                        ? "bg-[var(--accent-orange)] text-white"
                        : entry.pos <= 3
                          ? "bg-[var(--primary)] text-[var(--primary-ink)]"
                          : "bg-[var(--surface)] text-[var(--ink-muted)]"
                    }`}
                  >
                    #{entry.pos}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[var(--ink)]">
                      {entry.name} {entry.isSelf ? "(Kamu)" : ""}
                    </div>
                    <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[var(--ink-muted)]">
                      <RankIcon
                        name={entry.rankIcon}
                        className="h-3 w-3 text-[var(--accent-orange)]"
                      />
                      Lv.{entry.level} · {entry.rankTitle}
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2.5 tabular-nums">
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-[var(--accent-orange)]">
                    <Flame className="h-3 w-3 fill-current" />
                    {entry.streak}
                  </span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-black text-[var(--accent-green)]">
                    <Zap className="h-3 w-3 fill-current" />
                    {entry.weeklyXp} XP
                  </span>
                </div>
              </div>
            ))}

            {!user && (
              <div className="mt-1 flex items-center justify-between rounded-2xl border border-dashed border-[var(--line)] px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-[var(--ink-muted)]">
                  XP minggu ini: <strong>{progress.weeklyXp} XP</strong> (Mode Tamu)
                </span>
                <Link
                  href="/auth"
                  className="font-extrabold text-[var(--primary)]"
                >
                  Masuk agar tampil →
                </Link>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Collectible Badges */}
      <section className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-[var(--accent-orange)]" />
          <h2 className="text-sm font-black">Koleksi Lencana</h2>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {BADGE_DEFS.map((b) => {
            const has = progress.unlockedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`flex items-start gap-3 rounded-2xl border-2 p-3.5 ${
                  has
                    ? "border-[var(--accent-orange)] bg-[var(--surface-warm)]"
                    : "border-[var(--line)] bg-[var(--surface-warm)] opacity-55"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${
                    has
                      ? "bg-[var(--surface)] text-[var(--accent-orange)]"
                      : "bg-[var(--surface)] text-[var(--ink-muted)]"
                  }`}
                >
                  {has ? (
                    <BadgeIcon name={b.icon} className="h-5 w-5" />
                  ) : (
                    <Lock className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-extrabold text-[var(--ink)]">
                      {b.title}
                    </span>
                    <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--ink-muted)]">
                      {b.rarity}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tryout History */}
      {progress.tryoutHistory.length > 0 && (
        <section className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="text-sm font-black">Riwayat Mini Tryout CAT</h2>
          <div className="mt-3 flex flex-col gap-2">
            {progress.tryoutHistory.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] px-4 py-2.5 text-xs font-bold"
              >
                <span>
                  {new Date(rec.at).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span className="text-[var(--ink-muted)]">
                  TWK {rec.twk} · TIU {rec.tiu} · TKP {rec.tkp}
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    rec.allPassed
                      ? "text-[var(--accent-green)]"
                      : "text-[var(--accent-red)]"
                  }`}
                >
                  {rec.totalScore}/{rec.maxTotalScore}{" "}
                  {rec.allPassed ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Lolos
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" /> Belum
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
