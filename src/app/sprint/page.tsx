"use client";

import { encodeHistory } from "@/lib/questions/history";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RefreshCw,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { ComboOverlay } from "@/components/ComboOverlay";
import { FiguralPromptView, FiguralSVG } from "@/components/FiguralSVG";
import { HoloRewardCard } from "@/components/HoloRewardCard";
import { OyenAvatar, type OyenMood } from "@/components/OyenAvatar";
import {
  generateFiguralQuestion,
  generateRandomNumerikQuestion,
  getDrillQuestions,
  scoreAnswer,
  type Question,
} from "@/lib/questions";
import { sfx, unlockAudio } from "@/lib/sfx";
import {
  createDefaultProgress,
  loadProgress,
  recordQuestionResult,
  recordSeenQuestions,
  recordSprintComplete,
  saveProgress,
  type UserProgress,
} from "@/lib/store";

const LETTERS = ["A", "B", "C", "D", "E"];
const SPRINT_SECONDS = 60;

export default function SprintPage() {
  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress());
  const [phase, setPhase] = useState<"intro" | "active" | "result">("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_SECONDS);
  const [picked, setPicked] = useState<string | null>(null);
  const [flash, setFlash] = useState<{ ok: boolean; xp: number } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [combo, setCombo] = useState(0);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [oyenMood, setOyenMood] = useState<OyenMood>("barbar");
  const [bounceKey, setBounceKey] = useState(0);
  const [showComboOverlay, setShowComboOverlay] = useState(false);
  const [loading, setLoading] = useState(false);

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const statsRef = useRef({ correctCount: 0, totalAnswered: 0, maxCombo: 0 });
  statsRef.current = { correctCount, totalAnswered, maxCombo };

  useEffect(() => {
    setProgress(loadProgress());
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const finishSprint = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    const { correctCount: cc, totalAnswered: ta, maxCombo: mc } = statsRef.current;
    const bonusXp = cc >= 8 ? 30 : cc >= 4 ? 15 : 5;
    const { next, isNewRecord: rec } = recordSprintComplete(progressRef.current, {
      correctCount: cc,
      totalAnswered: ta,
      maxCombo: mc,
      bonusXp,
    });
    setProgress(next);
    setSessionXp((x) => x + bonusXp);
    setIsNewRecord(rec);
    setOyenMood(cc >= 6 ? "asn" : "barbar");
    setPhase("result");
    sfx.unlock(next.sfxEnabled);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  useEffect(() => {
    if (phase !== "active") return;
    if (secondsLeft <= 0) {
      finishSprint();
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startSprint = async () => {
    if (loading) return;
    unlockAudio();
    sfx.click(progress.sfxEnabled);
    setLoading(true);
    setIdx(0);
    setSecondsLeft(SPRINT_SECONDS);
    setPicked(null);
    setFlash(null);
    setCorrectCount(0);
    setTotalAnswered(0);
    setCombo(0);
    setWrongStreak(0);
    setMaxCombo(0);
    setSessionXp(0);
    setIsNewRecord(false);
    setOyenMood("barbar");

    try {
      const qsParams = new URLSearchParams({ mode: "sprint" });
      if (progress.seenIds.length > 0) {
        qsParams.set("seen", encodeHistory(progress.seenIds));
      }
      const res = await fetch(`/api/questions?${qsParams.toString()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { questions?: Question[] };
        if (data.questions && data.questions.length > 0) {
          setQuestions(data.questions);
          const withSeen = recordSeenQuestions(
            progress,
            data.questions.map((q) => q.id)
          );
          setProgress(withSeen);
          setPhase("active");
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fallback below
    }

    const fallback = getDrillQuestions("sprint", [], progress.seenIds);
    setQuestions(fallback);
    setProgress(recordSeenQuestions(progress, fallback.map(q => q.id)));
    setPhase("active");
    setLoading(false);
  };

  const toggleSfx = () => {
    const next = { ...progress, sfxEnabled: !progress.sfxEnabled };
    saveProgress(next);
    setProgress(next);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const current = questions[idx];

  const handlePick = (optionId: string) => {
    if (!current || picked || phase !== "active") return;
    const { points, isOptimal } = scoreAnswer(current, optionId);
    const nextCombo = isOptimal ? combo + 1 : 0;
    const nextWrongStreak = isOptimal ? 0 : wrongStreak + 1;
    const nextMaxCombo = Math.max(maxCombo, nextCombo);

    const gainedXp = isOptimal
      ? points * 2 + Math.min(10, nextCombo * 2)
      : nextWrongStreak === 1
        ? 0
        : -(nextWrongStreak - 1);

    setPicked(optionId);
    setFlash({ ok: isOptimal, xp: gainedXp });
    setCombo(nextCombo);
    setWrongStreak(nextWrongStreak);
    setMaxCombo(nextMaxCombo);
    setTotalAnswered((t) => t + 1);
    if (isOptimal) setCorrectCount((c) => c + 1);
    setSessionXp((x) => x + gainedXp);
    setBounceKey((k) => k + 1);

    if (isOptimal) {
      if (nextCombo > 0 && nextCombo % 3 === 0) {
        sfx.comboFanfare(progress.sfxEnabled);
        setShowComboOverlay(true);
      } else {
        sfx.correct(progress.sfxEnabled, nextCombo);
      }
      setOyenMood(nextCombo >= 4 ? "asn" : "barbar");
    } else {
      sfx.wrong(progress.sfxEnabled);
      setOyenMood("tiu");
    }

    const updated = recordQuestionResult(progress, {
      questionId: current.id,
      category: current.category,
      points,
      isOptimal,
      xpGained: gainedXp,
      combo: nextCombo,
      procedural: current.procedural,
      silentCelebration: true, // Show celebrations cleanly after Sprint ends!
    });
    setProgress(updated);
    window.dispatchEvent(new Event("oyen-progress-updated"));

    advanceTimerRef.current = setTimeout(() => {
      setPicked(null);
      setFlash(null);
      setIdx((prevIdx) => {
        const nextIdx = prevIdx + 1;
        if (nextIdx >= questions.length - 2) {
          setQuestions((prevQs) => [
            ...prevQs,
            generateRandomNumerikQuestion(prevQs.length),
            generateFiguralQuestion(-1),
          ]);
        }
        return nextIdx;
      });
    }, 440);
  };

  if (phase === "intro") {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-4 pb-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="Kembali"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
          >
            <X className="h-4 w-4" />
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[var(--accent-orange)]">
            <Zap className="h-4 w-4 fill-current" />
            SPRINT 60 DETIK
          </span>
          <div className="w-9" />
        </div>

        <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-6 text-center shadow-sm">
          <div className="relative rounded-2xl border-2 border-[var(--line)] bg-[var(--surface-warm)] px-4 py-2">
            <p className="text-xs font-black text-[var(--ink)]">
              “Jawab secepat kilat dalam 60 detik! Siap pecahin rekor?”
            </p>
            <div className="absolute -bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface-warm)]" />
          </div>

          <OyenAvatar mood="barbar" size={142} frameless streak={3} />

          <div>
            <h1 className="text-xl font-black tracking-tight text-[var(--ink)]">
              Mode Adrenalin · Time Attack SKD
            </h1>
            <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--ink-muted)]">
              Soal campuran TWK, TIU, dan TKP langsung auto-lanjut dalam 0.4
              detik. Kejar combo &amp; bonus XP maksimal!
            </p>
          </div>

          <div className="grid w-full grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-sm font-black text-[var(--accent-orange)]">
                60d
              </div>
              <div className="text-[10.5px] font-bold text-[var(--ink-muted)]">
                Waktu
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-sm font-black text-[var(--accent-green)]">
                {progress.sprintBestCount}
              </div>
              <div className="text-[10.5px] font-bold text-[var(--ink-muted)]">
                Rekor Benar
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-sm font-black text-[var(--accent-blue)]">
                +30 XP
              </div>
              <div className="text-[10.5px] font-bold text-[var(--ink-muted)]">
                Target 8+
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={startSprint}
            className="btn-3d btn-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-black disabled:opacity-60"
          >
            <Play className="h-4 w-4 fill-current" />
            {loading ? "Menyiapkan Soal..." : "GAS SPRINT 60 DETIK!"}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const acc =
      totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 pb-10 pt-2 text-center animate-spring-pop">
        {isNewRecord && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-orange)] px-3.5 py-1 text-xs font-black text-white shadow-sm">
            <Trophy className="h-3.5 w-3.5" />
            REKOR PRIBADI BARU!
          </span>
        )}

        <div className="relative rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 shadow-sm">
          <p className="text-base font-black text-[var(--ink)]">
            {correctCount >= 8
              ? "“Gila cepet banget! Refleks calon NIP!”"
              : correctCount >= 4
                ? "“Mantap! Satu putaran lagi pasti tembus 8+!”"
                : "“Pemanasan oke! Yuk gas lagi biar makin ngebut!”"}
          </p>
          <div className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface)]" />
        </div>

        <OyenAvatar
          mood={correctCount >= 6 ? "asn" : "barbar"}
          size={152}
          frameless
          streak={maxCombo >= 4 ? 4 : 3}
        />

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--ink)]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-green)]" />
            {correctCount}/{totalAnswered} Benar ({acc}%)
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--accent-orange)]">
            <Flame className="h-3.5 w-3.5 fill-current" /> x{maxCombo}
          </span>
          <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--accent-green)]">
            {sessionXp >= 0 ? `+${sessionXp}` : sessionXp} XP
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--accent-blue)]">
            <Trophy className="h-3.5 w-3.5" /> Best: {progress.sprintBestCount}
          </span>
        </div>

        <div className="w-full pt-1">
          <HoloRewardCard
            title={
              correctCount >= 8 ? "Sprinter Kilat SKD" : "Pejuang Sprint 60d"
            }
            subtitle={`Benar ${correctCount} · Combo x${maxCombo}`}
            scoreLabel={`${acc}% AKURAT`}
            sfxEnabled={progress.sfxEnabled}
          />
        </div>

        <div className="relative z-20 grid w-full grid-cols-2 gap-2.5 pt-1">
          <Link
            href="/"
            className="btn-3d btn-neutral flex items-center justify-center rounded-2xl py-3 text-sm font-extrabold"
          >
            ← Peta Misi
          </Link>
          <button
            type="button"
            onClick={startSprint}
            className="btn-3d btn-primary inline-flex items-center justify-center gap-1.5 rounded-2xl py-3 text-sm font-extrabold"
          >
            <RefreshCw className="h-4 w-4" />
            Sprint Lagi
          </button>
        </div>
      </div>
    );
  }

  const timePct = Math.max(0, Math.round((secondsLeft / SPRINT_SECONDS) * 100));
  const isDangerTime = secondsLeft <= 10;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3 pb-8">
      <ComboOverlay
        combo={combo}
        visible={showComboOverlay}
        onDone={() => setShowComboOverlay(false)}
      />

      {/* Sticky 48px Sprint HUD */}
      <header className="sticky top-0 z-20 -mx-3 flex items-center gap-2 bg-[var(--bg-canvas)]/95 px-3 py-2 backdrop-blur sm:-mx-4 sm:px-4">
        <Link
          href="/"
          aria-label="Keluar sprint"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
        >
          <X className="h-4 w-4" />
        </Link>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-xl border-2 px-2.5 py-1 font-mono text-xs font-black tabular-nums ${
            isDangerTime
              ? "animate-pulse border-[var(--accent-red)] bg-[var(--accent-red-soft)] text-[var(--accent-red-ink)]"
              : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {secondsLeft}s
        </span>

        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--bar-track)]">
          <div
            className={`h-full rounded-full transition-[width] duration-700 ${
              isDangerTime ? "bg-[var(--accent-red)]" : "bar-solid"
            }`}
            style={{ width: `${timePct}%` }}
          />
        </div>

        <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-black tabular-nums text-[var(--accent-green)]">
          {correctCount}
        </span>

        {combo > 0 && (
          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[oklch(93%_0.11_78)] px-2 py-0.5 text-[11px] font-extrabold text-[oklch(38%_0.14_48)]">
            <Flame className="h-3 w-3 fill-current" />
            x{combo}
          </span>
        )}

        <button
          type="button"
          onClick={toggleSfx}
          aria-label="Toggle suara"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
        >
          {progress.sfxEnabled ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
        </button>

        <OyenAvatar
          mood={oyenMood}
          size={36}
          bounceKey={bounceKey}
          streak={combo}
          className="rounded-xl"
        />
      </header>

      {current && (
        <div className="relative flex flex-col gap-3 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:rounded-3xl sm:p-5">
          {/* Instant Micro-Feedback Pill */}
          {flash && (
            <span
              className={`animate-spring-pop pointer-events-none absolute right-4 top-3 rounded-full px-2.5 py-0.5 text-xs font-black shadow-sm ${
                flash.ok
                  ? "bg-[var(--accent-green)] text-white"
                  : "bg-[var(--accent-red)] text-white"
              }`}
            >
              {flash.ok ? `+${flash.xp} XP` : `${flash.xp} XP`}
            </span>
          )}

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[var(--tag-bg)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--tag-ink)]">
              {current.category} · {current.subtopic}
            </span>
          </div>

          <p className="text-[14.5px] font-bold leading-snug text-[var(--ink)] sm:text-base">
            {current.prompt}
          </p>

          {current.sequence && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-[oklch(30%_0.02_245)] bg-[oklch(17%_0.018_245)] p-2.5">
              {current.sequence.map((num, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="inline-flex h-9 min-w-[38px] items-center justify-center rounded-lg border border-[oklch(38%_0.03_245)] bg-[oklch(24%_0.02_245)] px-2 font-mono text-sm font-extrabold text-[oklch(86%_0.17_150)]">
                    {num}
                  </span>
                  <span className="text-[11px] font-bold text-[oklch(60%_0.04_245)]">
                    →
                  </span>
                </div>
              ))}
              <span className="inline-flex h-9 min-w-[38px] items-center justify-center rounded-lg border-2 border-[oklch(72%_0.21_38)] bg-[oklch(67%_0.21_38/0.22)] px-2 font-mono text-sm font-extrabold text-[oklch(84%_0.19_55)]">
                ?
              </span>
            </div>
          )}

          {current.figuralPrompt && (
            <FiguralPromptView prompt={current.figuralPrompt} />
          )}

          {current.figuralPrompt || current.figuralSteps ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {current.options.map((opt, i) => {
                const isSelected = picked === opt.id;
                let stateClass =
                  "border-[var(--line)] bg-[var(--surface)] shadow-[0_3px_0_var(--line)] hover:border-[var(--accent-blue)]";
                if (picked) {
                  if (opt.correct) {
                    stateClass =
                      "border-[var(--accent-green)] bg-[oklch(62%_0.2_148/0.14)] shadow-[0_3px_0_var(--accent-green-dark)]";
                  } else if (isSelected) {
                    stateClass =
                      "border-[var(--accent-red)] bg-[oklch(58%_0.22_25/0.14)] shadow-[0_3px_0_var(--accent-red-dark)]";
                  }
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(picked)}
                    onClick={() => handlePick(opt.id)}
                    className={`btn-3d flex flex-col items-center gap-1 rounded-2xl border-2 p-2 ${stateClass}`}
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[var(--surface-warm)] text-[11px] font-extrabold">
                      {LETTERS[i]}
                    </span>
                    {opt.figural && <FiguralSVG spec={opt.figural} size={56} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {current.options.map((opt, i) => {
                const isSelected = picked === opt.id;
                const isOptimalOpt =
                  current.category === "TKP" ? opt.score === 5 : Boolean(opt.correct);
                let stateClass =
                  "border-[var(--line)] bg-[var(--surface)] shadow-[0_3px_0_var(--line)] hover:border-[var(--accent-blue)]";
                if (picked) {
                  if (isOptimalOpt) {
                    stateClass =
                      "border-[var(--accent-green)] bg-[oklch(62%_0.2_148/0.14)] shadow-[0_3px_0_var(--accent-green-dark)]";
                  } else if (isSelected && current.category === "TKP" && opt.score === 4) {
                    stateClass = "border-[var(--accent-blue)] bg-[var(--surface-warm)]";
                  } else if (isSelected) {
                    stateClass =
                      "border-[var(--accent-red)] bg-[oklch(58%_0.22_25/0.14)] shadow-[0_3px_0_var(--accent-red-dark)]";
                  }
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(picked)}
                    onClick={() => handlePick(opt.id)}
                    className={`btn-3d flex w-full items-start gap-2.5 rounded-2xl border-2 px-3 py-2.5 text-left text-[13.5px] font-semibold leading-snug ${stateClass}`}
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-warm)] text-[11px] font-extrabold">
                      {LETTERS[i]}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
