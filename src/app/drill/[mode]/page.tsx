"use client";

import { encodeHistory } from "@/lib/questions/history";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Flag,
  Flame,
  RefreshCw,
  Volume2,
  VolumeX,
  X,
  XCircle,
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
  type DrillMode,
  type Question,
} from "@/lib/questions";
import { sfx } from "@/lib/sfx";
import {
  createDefaultProgress,
  loadProgress,
  recordDrillComplete,
  recordQuestionResult,
  recordSeenQuestions,
  saveProgress,
  type UserProgress,
} from "@/lib/store";

const LETTERS = ["A", "B", "C", "D", "E"];

export default function DrillPage() {
  const params = useParams<{ mode: string }>();
  const mode = (params?.mode || "campuran") as DrillMode;

  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress());
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<{
    points: number;
    isOptimal: boolean;
    gainedXp: number;
  } | null>(null);
  const [combo, setCombo] = useState(0);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [sessionPts, setSessionPts] = useState(0);
  const [finished, setFinished] = useState(false);
  const [oyenMood, setOyenMood] = useState<OyenMood>("hero");
  const [bounceKey, setBounceKey] = useState(0);
  const [showComboOverlay, setShowComboOverlay] = useState(false);
  const [reportedIds, setReportedIds] = useState<Record<string, boolean>>({});

  const startFresh = async (prog: UserProgress) => {
    setIdx(0);
    setPicked(null);
    setLastResult(null);
    setCombo(0);
    setWrongStreak(0);
    setMaxCombo(0);
    setSessionXp(0);
    setSessionPts(0);
    setFinished(false);
    setOyenMood("hero");

    try {
      const qsParams = new URLSearchParams({ mode });
      if (mode === "vault" && prog.vaultIds.length > 0) {
        qsParams.set("vaultIds", prog.vaultIds.join(","));
      }
      if (mode !== "vault" && prog.seenIds.length > 0) {
        qsParams.set("seen", encodeHistory(prog.seenIds));
      }
      const res = await fetch(`/api/questions?${qsParams.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("API failed");
      const data = (await res.json()) as { questions?: Question[] };
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        if (mode !== "vault") {
          const withSeen = recordSeenQuestions(
            prog,
            data.questions.map((q) => q.id)
          );
          setProgress(withSeen);
        }
        return;
      }
    } catch {
      // Fallback to local bank if offline
    }
    const localQs = getDrillQuestions(mode, prog.vaultIds, prog.seenIds);
    setQuestions(localQs);
    if (mode !== "vault") setProgress(recordSeenQuestions(prog, localQs.map(q => q.id)));
  };

  useEffect(() => {
    const prog = loadProgress();
    setProgress(prog);
    startFresh(prog);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const current = questions[idx];

  const toggleSfx = () => {
    const next = { ...progress, sfxEnabled: !progress.sfxEnabled };
    saveProgress(next);
    setProgress(next);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const handlePick = (optionId: string) => {
    if (!current || picked) return;
    const { points, isOptimal } = scoreAnswer(current, optionId);
    const nextCombo = isOptimal ? combo + 1 : 0;
    const nextWrongStreak = isOptimal ? 0 : wrongStreak + 1;
    const nextMaxCombo = Math.max(maxCombo, nextCombo);

    // XP rule:
    // - Optimal/correct: points * 2 + combo bonus (max +10)
    // - Wrong #1: 0 XP
    // - Wrong streak >= 2: -1, -2, -3, ... XP
    const gainedXp = isOptimal
      ? points * 2 + Math.min(10, nextCombo * 2)
      : nextWrongStreak === 1
        ? 0
        : -(nextWrongStreak - 1);

    setPicked(optionId);
    setLastResult({ points, isOptimal, gainedXp });
    setCombo(nextCombo);
    setWrongStreak(nextWrongStreak);
    setMaxCombo(nextMaxCombo);
    setSessionXp((x) => x + gainedXp);
    setSessionPts((p) => p + points);
    setBounceKey((k) => k + 1);

    if (isOptimal) {
      if (nextCombo > 0 && nextCombo % 3 === 0) {
        sfx.comboFanfare(progress.sfxEnabled);
        setShowComboOverlay(true);
      } else {
        sfx.correct(progress.sfxEnabled, nextCombo);
      }
      if (nextCombo >= 4) setOyenMood("asn");
      else if (nextCombo >= 2) setOyenMood("barbar");
      else setOyenMood("hero");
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
      fromVault: mode === "vault",
    });
    setProgress(updated);
    window.dispatchEvent(new Event("oyen-progress-updated"));
  };

  const handleRegen = () => {
    if (!current || !current.procedural) return;
    const isFigural = Boolean(current.figuralPrompt || current.figuralSteps);
    const fresh: Question = isFigural
      ? generateFiguralQuestion(-1)
      : generateRandomNumerikQuestion(idx);
    const copy = questions.slice();
    copy[idx] = fresh;
    setQuestions(copy);
    setPicked(null);
    setLastResult(null);
    setBounceKey((k) => k + 1);
    setOyenMood("hero");
    sfx.click(progress.sfxEnabled);
  };

  const handleReport = async (questionId: string) => {
    if (reportedIds[questionId]) return;
    setReportedIds((prev) => ({ ...prev, [questionId]: true }));
    sfx.click(progress.sfxEnabled);
    try {
      await fetch("/api/questions/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId,
          reason: "Dilaporkan user saat drill",
        }),
      });
    } catch {
      // Ignore network errors
    }
  };

  const handleNext = () => {
    sfx.click(progress.sfxEnabled);
    if (idx + 1 >= questions.length) {
      const updated = recordDrillComplete(progress, 15);
      setProgress(updated);
      setSessionXp((x) => x + 15);
      setFinished(true);
      setPicked(null);
      setLastResult(null);
      setOyenMood("asn");
      window.dispatchEvent(new Event("oyen-progress-updated"));
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setLastResult(null);
    setOyenMood(combo >= 2 ? "barbar" : "hero");
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-8 text-center text-sm font-bold text-[var(--ink-muted)]">
        Menyiapkan soal latihan bersama Oyen...
      </div>
    );
  }

  const maxSessionPts = questions.length * 5;
  const pctScore = Math.round((sessionPts / Math.max(1, maxSessionPts)) * 100);
  const progressPct = finished
    ? 100
    : Math.round(((idx + (picked ? 1 : 0)) / questions.length) * 100);

  return (
    <div className={`mx-auto flex max-w-2xl flex-col gap-3 ${picked ? "pb-52" : "pb-6"}`}>
      <ComboOverlay
        combo={combo}
        visible={showComboOverlay}
        onDone={() => setShowComboOverlay(false)}
      />
      {/* Single-Row Compact Focus Top Bar (~48px) */}
      <header className="sticky top-0 z-20 -mx-3 flex items-center gap-2.5 bg-[var(--bg-canvas)]/95 px-3 py-2 backdrop-blur sm:-mx-4 sm:px-4">
        <Link
          href="/"
          aria-label="Keluar latihan"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <X className="h-4 w-4" />
        </Link>

        {/* Progress Track (Solid Single-Hue — No Rainbow) */}
        <div className="flex flex-1 flex-col gap-1">
          <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bar-track)]">
            <div
              className="bar-solid h-full rounded-full transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <span className="shrink-0 text-[11px] font-extrabold tabular-nums text-[var(--ink-muted)]">
          {Math.min(idx + 1, questions.length)}/{questions.length}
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

        {/* Reactive Mini Oyen Avatar (hidden on finished screen so hero Oyen shines alone) */}
        {!finished && (
          <OyenAvatar
            mood={oyenMood}
            size={38}
            bounceKey={bounceKey}
            streak={combo}
            className="rounded-xl"
          />
        )}
      </header>

      {finished ? (
        <div className="flex flex-col items-center gap-5 pt-2 text-center animate-spring-pop">
          {/* Speech Bubble Directly From Big Celebrating Oyen */}
          <div className="relative rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 shadow-sm">
            <p className="text-base font-black text-[var(--ink)]">
              {pctScore >= 80
                ? "“Gacor! NIP makin dekat nih!”"
                : pctScore >= 60
                  ? "“Lumayan banget! Gas lagi yuk!”"
                  : "“Santai, ulang lagi biar makin jago!”"}
            </p>
            <div className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface)]" />
          </div>

          <OyenAvatar
            mood={pctScore >= 60 ? "asn" : "barbar"}
            size={156}
            bounceKey={bounceKey + 1}
            frameless
          />

          {/* Compact 3-Stat Pill Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--ink)]">
              Skor {sessionPts}/{maxSessionPts} ({pctScore}%)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--accent-orange)]">
              <Flame className="h-3.5 w-3.5 fill-current" /> x{maxCombo}
            </span>
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[var(--accent-green)]">
              +{sessionXp} XP
            </span>
          </div>

          {/* Press & Hold Directly on the Holographic Badge Card */}
          <div className="w-full pt-1">
            <HoloRewardCard
              title={pctScore >= 80 ? "Pejuang NIP Emas" : "Pejuang Konsisten"}
              subtitle={`Combo x${maxCombo} · +${sessionXp} XP`}
              scoreLabel={`SKD ${pctScore}%`}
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
              onClick={() => startFresh(progress)}
              className="btn-3d btn-primary inline-flex items-center justify-center gap-1.5 rounded-2xl py-3 text-sm font-extrabold"
            >
              <RefreshCw className="h-4 w-4" />
              Main Lagi
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:rounded-3xl sm:p-5">
          {/* Compact Question Meta */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-lg bg-[var(--tag-bg)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--tag-ink)]">
                {current.category} · {current.subtopic}
              </span>
              {picked && (
                <span className="rounded-lg border border-[var(--line)] bg-[var(--surface-warm)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--ink-muted)]">
                  {current.sourceTag}
                </span>
              )}
            </div>
            {current.procedural && (
              <button
                type="button"
                onClick={handleRegen}
                className="btn-3d btn-primary inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-extrabold"
              >
                <RefreshCw className="h-3 w-3" />
                Acak
              </button>
            )}
          </div>

          <p className="text-[14.5px] font-bold leading-snug text-[var(--ink)] sm:text-base sm:leading-relaxed">
            {current.prompt}
          </p>

          {/* Numerik Sequence LCD Display */}
          {current.sequence && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-[oklch(30%_0.02_245)] bg-[oklch(17%_0.018_245)] p-2.5 shadow-inner">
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

          {/* Figural Prompt View (All 5 CPNS Modes: Analogy, Odd-One-Out, 3x3 Matrix, Mirror, Series) */}
          {current.figuralPrompt && (
            <FiguralPromptView prompt={current.figuralPrompt} />
          )}

          {/* Compact Tactile Options */}
          {current.figuralPrompt || current.figuralSteps ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {current.options.map((opt, i) => {
                const isSelected = picked === opt.id;
                let stateClass =
                  "border-[var(--line)] bg-[var(--surface)] shadow-[0_3px_0_var(--line)] hover:border-[var(--accent-blue)]";
                if (picked) {
                  if (opt.correct) {
                    stateClass =
                      "border-[var(--accent-green)] bg-[oklch(62%_0.2_148/0.12)] shadow-[0_3px_0_var(--accent-green-dark)]";
                  } else if (isSelected) {
                    stateClass =
                      "border-[var(--accent-red)] bg-[oklch(58%_0.22_25/0.12)] shadow-[0_3px_0_var(--accent-red-dark)]";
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
                    {opt.figural && <FiguralSVG spec={opt.figural} size={58} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {current.options.map((opt, i) => {
                const isSelected = picked === opt.id;
                const isTkp = current.category === "TKP";
                let stateClass =
                  "border-[var(--line)] bg-[var(--surface)] shadow-[0_3px_0_var(--line)] hover:border-[var(--accent-blue)]";
                if (picked) {
                  if (isTkp) {
                    if (isSelected) {
                      stateClass =
                        "border-[var(--accent-blue)] bg-[oklch(58%_0.2_252/0.1)] shadow-[0_3px_0_var(--accent-blue-dark)]";
                    } else if (opt.score === 5) {
                      stateClass =
                        "border-[var(--accent-green)] bg-[oklch(62%_0.2_148/0.1)] shadow-[0_3px_0_var(--accent-green-dark)]";
                    }
                  } else {
                    if (opt.correct) {
                      stateClass =
                        "border-[var(--accent-green)] bg-[oklch(62%_0.2_148/0.12)] shadow-[0_3px_0_var(--accent-green-dark)]";
                    } else if (isSelected) {
                      stateClass =
                        "border-[var(--accent-red)] bg-[oklch(58%_0.22_25/0.12)] shadow-[0_3px_0_var(--accent-red-dark)]";
                    }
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
                    {picked && isTkp && typeof opt.score === "number" && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                          opt.score === 5
                            ? "bg-[oklch(62%_0.2_148/0.18)] text-[oklch(42%_0.18_148)]"
                            : opt.score === 4
                              ? "bg-[oklch(58%_0.2_252/0.15)] text-[oklch(42%_0.18_252)]"
                              : "bg-[var(--surface-warm)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {opt.score}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Zero-Scroll Slide-Up Feedback Sheet (Thumb Zone) */}
      {picked && lastResult && !finished && (
        <div
          className={`animate-slide-up fixed inset-x-0 bottom-0 z-30 border-t-2 px-4 pb-5 pt-3.5 shadow-[0_-10px_30px_rgba(0,0,0,0.18)] ${
            lastResult.isOptimal
              ? "border-[var(--accent-green)] bg-[var(--accent-green-soft)]"
              : "border-[var(--accent-red)] bg-[var(--accent-red-soft)]"
          }`}
        >
          <div className="mx-auto flex max-w-2xl flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <OyenAvatar
                mood={oyenMood}
                size={48}
                bounceKey={bounceKey}
                streak={combo}
                className="rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 text-sm font-black ${
                      lastResult.isOptimal
                        ? "text-[var(--accent-green-ink)]"
                        : "text-[var(--accent-red-ink)]"
                    }`}
                  >
                    {lastResult.isOptimal ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        {current.category === "TKP"
                          ? `Skor TKP +${lastResult.points}/5!`
                          : combo >= 2
                            ? `Mode Barbar x${combo}!`
                            : "Benar!"}
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        {current.category === "TKP"
                          ? `Skor ${lastResult.points}/5 (Cek skor 5)`
                          : "Kurang Tepat"}
                      </>
                    )}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-xs font-extrabold shadow-xs ${
                        lastResult.gainedXp > 0
                          ? "text-[var(--accent-green-ink)]"
                          : lastResult.gainedXp < 0
                            ? "text-[var(--accent-red-ink)]"
                            : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {lastResult.gainedXp > 0
                        ? `+${lastResult.gainedXp} XP`
                        : `${lastResult.gainedXp} XP`}
                    </span>
                    <button
                      type="button"
                      disabled={Boolean(reportedIds[current.id])}
                      onClick={() => handleReport(current.id)}
                      title="Laporkan soal/kunci perlu dicek"
                      className="inline-flex h-6 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 text-[10px] font-bold text-[var(--ink-muted)] hover:text-[var(--accent-red)] disabled:opacity-60"
                    >
                      <Flag className="h-3 w-3" />
                      {reportedIds[current.id] ? "Tercatat" : "Lapor"}
                    </button>
                  </div>
                </div>
                <p className="mt-0.5 max-h-20 overflow-y-auto text-xs leading-relaxed text-[var(--ink)]">
                  {current.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="btn-3d btn-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-extrabold"
            >
              {idx + 1 >= questions.length
                ? "LIHAT HASIL & KLAIM LENCANA"
                : "LANJUT SOAL BERIKUTNYA"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
