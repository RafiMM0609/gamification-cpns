"use client";

import { encodeHistory } from "@/lib/questions/history";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Play,
  RefreshCw,
  ShieldAlert,
  X,
  XCircle,
} from "lucide-react";
import { FiguralPromptView, FiguralSVG } from "@/components/FiguralSVG";
import { HoloRewardCard } from "@/components/HoloRewardCard";
import { OyenAvatar } from "@/components/OyenAvatar";
import {
  evaluateTryout,
  generateMiniTryout,
  scoreAnswer,
  type Question,
} from "@/lib/questions";
import { sfx } from "@/lib/sfx";
import {
  createDefaultProgress,
  loadProgress,
  recordSeenQuestions,
  recordTryoutComplete,
  type UserProgress,
} from "@/lib/store";

const LETTERS = ["A", "B", "C", "D", "E"];
const DURATION_SECONDS = 20 * 60;

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function TryoutPage() {
  const [progress, setProgress] = useState<UserProgress>(createDefaultProgress());
  const [phase, setPhase] = useState<"intro" | "active" | "result">("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(DURATION_SECONDS);
  const [gridOpen, setGridOpen] = useState(false);
  const [vaultAddedCount, setVaultAddedCount] = useState(0);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  useEffect(() => {
    if (phase !== "active") return;
    if (secondsLeft <= 0) {
      finishTryout();
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startTryout = async () => {
    sfx.click(progress.sfxEnabled);
    setIdx(0);
    setSelected({});
    setFlagged({});
    setSecondsLeft(DURATION_SECONDS);
    setGridOpen(false);
    setVaultAddedCount(0);
    try {
      const qsParams = new URLSearchParams();
      if (progress.seenIds.length > 0) {
        qsParams.set("seen", encodeHistory(progress.seenIds));
      }
      const url = qsParams.toString()
        ? `/api/tryout?${qsParams.toString()}`
        : "/api/tryout";
      const res = await fetch(url, { cache: "no-store" });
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
          return;
        }
      }
    } catch {
      // Fallback to local generator
    }
    const local = generateMiniTryout(progress.seenIds);
    setQuestions(local);
    setProgress(recordSeenQuestions(progress, local.map(q => q.id)));
    setPhase("active");
  };

  const finishTryout = () => {
    const result = evaluateTryout(questions, selected);
    const twk = result.subtests.find((s) => s.category === "TWK")?.score ?? 0;
    const tiu = result.subtests.find((s) => s.category === "TIU")?.score ?? 0;
    const tkp = result.subtests.find((s) => s.category === "TKP")?.score ?? 0;

    const outcomes = questions.map((q) => {
      const pickedOpt = selected[q.id];
      const scored = pickedOpt
        ? scoreAnswer(q, pickedOpt)
        : { points: 0, isOptimal: false };
      return {
        questionId: q.id,
        category: q.category,
        points: scored.points,
        isOptimal: scored.isOptimal,
        procedural: q.procedural,
      };
    });

    const missedStatic = outcomes.filter((o) => !o.procedural && !o.isOptimal).length;
    setVaultAddedCount(missedStatic);

    const bonusXp = result.allPassed ? 60 : 20;
    const updated = recordTryoutComplete(
      progress,
      {
        id: `to-${Date.now()}`,
        at: new Date().toISOString(),
        totalScore: result.totalScore,
        maxTotalScore: result.maxTotalScore,
        allPassed: result.allPassed,
        twk,
        tiu,
        tkp,
      },
      bonusXp,
      outcomes
    );
    setProgress(updated);
    window.dispatchEvent(new Event("oyen-progress-updated"));
    if (result.allPassed) sfx.comboFanfare(progress.sfxEnabled);
    else sfx.wrong(progress.sfxEnabled);
    setGridOpen(false);
    setPhase("result");
  };

  if (phase === "intro") {
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
          >
            <X className="h-4 w-4" />
          </Link>
          <span className="text-xs font-extrabold text-[var(--ink-muted)]">
            SIMULASI MINI CAT BKN
          </span>
          <div className="w-9" />
        </div>

        <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)] p-5 text-center shadow-sm">
          <OyenAvatar mood="hero" size={104} />
          <div>
            <h1 className="text-lg font-black tracking-tight sm:text-xl">
              Uji Mental & Passing Grade SKD
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              Simulasi 1/5 SKD 2026 dengan <strong>22 soal</strong> (6 TWK, 7 TIU, 9
              TKP) dengan timer <strong>20 menit</strong>. Target latihan disesuaikan dari ambang batas kebutuhan umum. Bobot tiap pilihan TKP dibuat untuk latihan.
            </p>
          </div>

          <div className="grid w-full grid-cols-3 gap-2 text-left">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-xs font-extrabold text-[var(--accent-blue)]">
                TWK · 6
              </div>
              <div className="text-[10.5px] font-semibold text-[var(--ink-muted)]">
                PG: 15/30
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-xs font-extrabold text-[oklch(44%_0.16_195)]">
                TIU · 7
              </div>
              <div className="text-[10.5px] font-semibold text-[var(--ink-muted)]">
                PG: 20/35
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-warm)] p-2.5">
              <div className="text-xs font-extrabold text-[oklch(48%_0.18_50)]">
                TKP · 9
              </div>
              <div className="text-[10.5px] font-semibold text-[var(--ink-muted)]">
                PG: 34/45
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={startTryout}
            className="btn-3d btn-blue inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-extrabold sm:w-auto sm:px-7"
          >
            <Play className="h-4 w-4 fill-current" />
            Mulai Simulasi CAT
          </button>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const evalRes = evaluateTryout(questions, selected);
    const pct = Math.round(
      (evalRes.totalScore / Math.max(1, evalRes.maxTotalScore)) * 100
    );
    return (
      <div className="mx-auto flex max-w-2xl flex-col gap-4 pb-8 animate-spring-pop">
        {/* Celebrating Big Oyen + Speech Bubble */}
        <div className="flex flex-col items-center gap-3 pt-2 text-center">
          <div className="relative rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 shadow-sm">
            <p className="text-base font-black text-[var(--ink)]">
              {evalRes.allPassed
                ? "“Gacor abis! Semua passing grade tembus!”"
                : "“Belum tembus PG, tapi soal salah sudah masuk Vault buat dibalas!”"}
            </p>
            <div className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[var(--line)] bg-[var(--surface)]" />
          </div>

          <OyenAvatar
            mood={evalRes.allPassed ? "asn" : "tiu"}
            size={146}
            frameless
            streak={evalRes.allPassed ? 4 : 0}
          />

          <span
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-black ${
              evalRes.allPassed
                ? "bg-[var(--accent-green-soft)] text-[var(--accent-green-ink)]"
                : "bg-[var(--accent-red-soft)] text-[var(--accent-red-ink)]"
            }`}
          >
            {evalRes.allPassed ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> LOLOS PASSING GRADE · +60 XP
              </>
            ) : (
              <>
                <XCircle className="h-3.5 w-3.5" /> BELUM LOLOS PG · +20 XP
              </>
            )}
          </span>

          <h1 className="text-2xl font-black text-[var(--ink)]">
            Skor CAT: {evalRes.totalScore} / {evalRes.maxTotalScore} ({pct}%)
          </h1>

          {vaultAddedCount > 0 && (
            <Link
              href="/vault"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-extrabold text-[var(--accent-red)]"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              {vaultAddedCount} soal salah masuk Mistake Vault →
            </Link>
          )}
        </div>

        {evalRes.allPassed && (
          <HoloRewardCard
            title="Lulus Passing Grade CAT"
            subtitle={`Skor ${evalRes.totalScore}/${evalRes.maxTotalScore} · +60 XP`}
            scoreLabel={`CAT ${pct}%`}
            sfxEnabled={progress.sfxEnabled}
          />
        )}

        <div className="grid grid-cols-3 gap-2.5">
          {evalRes.subtests.map((sub) => (
            <div
              key={sub.category}
              className={`rounded-2xl border-2 p-3 text-center ${
                sub.passed
                  ? "border-[var(--accent-green)] bg-[var(--accent-green-soft)] text-[var(--accent-green-ink)]"
                  : "border-[var(--accent-red)] bg-[var(--accent-red-soft)] text-[var(--accent-red-ink)]"
              }`}
            >
              <div className="text-xs font-black">{sub.category}</div>
              <div className="mt-1 text-xl font-black">
                {sub.score}
                <span className="text-[11px] font-bold opacity-60">
                  /{sub.maxScore}
                </span>
              </div>
              <div className="inline-flex items-center justify-center gap-1 text-[10.5px] font-extrabold">
                {sub.passed ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-[var(--accent-green)]" />
                    Lolos
                  </>
                ) : (
                  `Min ${sub.passingGrade}`
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-20 grid grid-cols-2 gap-2.5">
          <Link
            href="/"
            className="btn-3d btn-neutral flex items-center justify-center rounded-2xl py-2.5 text-sm font-extrabold"
          >
            ← Peta Misi
          </Link>
          <button
            type="button"
            onClick={startTryout}
            className="btn-3d btn-orange inline-flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-sm font-extrabold"
          >
            <RefreshCw className="h-4 w-4" />
            Ulangi CAT
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <h2 className="text-sm font-black">Review Pembahasan</h2>
          {questions.map((q, i) => {
            const pickId = selected[q.id];
            const pickedOpt = q.options.find((o) => o.id === pickId);
            const bestOpt =
              q.category === "TKP"
                ? q.options.find((o) => o.score === 5)
                : q.options.find((o) => o.correct);
            const isOk =
              q.category === "TKP"
                ? (pickedOpt?.score ?? 0) >= 4
                : Boolean(pickedOpt?.correct);

            return (
              <div
                key={q.id}
                className="rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span>
                    #{i + 1} · {q.category} ({q.subtopic})
                  </span>
                  <span
                    className={
                      isOk
                        ? "text-[var(--accent-green)]"
                        : "text-[var(--accent-red)]"
                    }
                  >
                    {q.category === "TKP"
                      ? `Skor ${pickedOpt?.score ?? 0}/5`
                      : isOk
                        ? "Benar (+5)"
                        : "Salah (0)"}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold sm:text-sm">
                  {q.prompt}
                </p>
                {bestOpt?.text && (
                  <p className="mt-1 text-xs font-bold text-[oklch(40%_0.16_148)]">
                    Optimal: {bestOpt.text}
                  </p>
                )}
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const current = questions[idx];
  const answeredCount = Object.keys(selected).length;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3 pb-24">
      {/* Compact Sticky CAT Top Bar */}
      <header className="sticky top-0 z-20 -mx-3 flex items-center justify-between gap-2 bg-[var(--bg-canvas)]/95 px-3 py-2 backdrop-blur sm:-mx-4 sm:px-4">
        <Link
          href="/"
          aria-label="Keluar CAT"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
        >
          <X className="h-4 w-4" />
        </Link>

        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[var(--accent-blue)] px-2.5 py-1 text-xs font-black text-white">
            {idx + 1}/{questions.length}
          </span>
          <span className="text-xs font-extrabold text-[var(--ink-muted)]">
            {current.category}
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 font-mono text-xs font-extrabold ${
            secondsLeft < 120
              ? "bg-[oklch(58%_0.22_25/0.16)] text-[var(--accent-red)]"
              : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {formatTime(secondsLeft)}
        </div>

        <button
          type="button"
          onClick={() => setGridOpen((v) => !v)}
          className="inline-flex h-9 items-center gap-1 rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs font-extrabold text-[var(--ink)]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>
            {answeredCount}/{questions.length}
          </span>
        </button>
      </header>

      {/* Collapsible CAT Number Grid Drawer */}
      {gridOpen && (
        <div className="animate-spring-pop rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-3.5 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-xs font-extrabold text-[var(--ink-muted)]">
            <span>Pilih Nomor Soal</span>
            <button
              type="button"
              onClick={finishTryout}
              className="rounded-lg bg-[var(--accent-orange)] px-2.5 py-1 text-[11px] font-extrabold text-white"
            >
              Kumpulkan Sekarang
            </button>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {questions.map((q, i) => {
              const isCurr = i === idx;
              const isAns = Boolean(selected[q.id]);
              const isFlag = Boolean(flagged[q.id]);
              let cls =
                "border-[var(--line)] bg-[var(--surface-warm)] text-[var(--ink)]";
              if (isFlag) {
                cls =
                  "border-[oklch(75%_0.18_75)] bg-[oklch(92%_0.14_82)] text-[oklch(34%_0.14_50)]";
              } else if (isAns) {
                cls =
                  "border-[var(--accent-green)] bg-[var(--accent-green)] text-white";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setIdx(i);
                    setGridOpen(false);
                  }}
                  className={`h-9 rounded-xl border-2 text-xs font-extrabold ${cls} ${
                    isCurr ? "ring-2 ring-[var(--accent-blue)] ring-offset-1" : ""
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Question Card */}
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4">
        <span className="w-fit rounded-full bg-[var(--surface-warm)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ink-muted)]">
          {current.category} · {current.subtopic}
        </span>

        <p className="text-[14.5px] font-bold leading-snug sm:text-base">
          {current.prompt}
        </p>

        {current.sequence && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-[oklch(17%_0.018_245)] p-2.5">
            {current.sequence.map((n, i) => (
              <span
                key={i}
                className="rounded-lg bg-[oklch(24%_0.02_245)] px-2.5 py-1 font-mono text-sm font-extrabold text-[oklch(86%_0.17_150)]"
              >
                {n}
              </span>
            ))}
            <span className="rounded-lg border-2 border-[oklch(72%_0.21_38)] px-2.5 py-1 font-mono text-sm font-extrabold text-[oklch(84%_0.19_55)]">
              ?
            </span>
          </div>
        )}

        {current.figuralPrompt && (
          <FiguralPromptView prompt={current.figuralPrompt} />
        )}

        <div
          className={
            current.figuralPrompt || current.figuralSteps
              ? "grid grid-cols-3 gap-2 sm:grid-cols-5"
              : "flex flex-col gap-2"
          }
        >
          {current.options.map((opt, i) => {
            const isSel = selected[current.id] === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  sfx.click(progress.sfxEnabled);
                  setSelected((prev) => ({ ...prev, [current.id]: opt.id }));
                }}
                className={`btn-3d flex rounded-2xl border-2 px-3 py-2.5 text-left text-[13.5px] font-semibold leading-snug ${
                  current.figuralPrompt || current.figuralSteps
                    ? "flex-col items-center gap-1"
                    : "items-start gap-2.5"
                } ${
                  isSel
                    ? "border-[var(--accent-blue)] bg-[oklch(58%_0.2_252/0.12)] shadow-[0_3px_0_var(--accent-blue-dark)]"
                    : "border-[var(--line)] bg-[var(--surface)] shadow-[0_3px_0_var(--line)]"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                    isSel
                      ? "bg-[var(--accent-blue)] text-white"
                      : "bg-[var(--surface-warm)]"
                  }`}
                >
                  {LETTERS[i]}
                </span>
                {opt.figural ? (
                  <FiguralSVG spec={opt.figural} size={56} />
                ) : (
                  <span className="flex-1">{opt.text}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Bottom Thumb-Zone Navigation Dock */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--line)] bg-[var(--surface)]/95 px-3 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <button
            type="button"
            onClick={() =>
              setFlagged((prev) => ({
                ...prev,
                [current.id]: !prev[current.id],
              }))
            }
            className={`btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-xs font-extrabold ${
              flagged[current.id]
                ? "border-[oklch(75%_0.18_75)] bg-[oklch(93%_0.12_80)] text-[oklch(38%_0.14_50)]"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            Ragu
          </button>

          <div className="flex flex-1 justify-end gap-2">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="btn-3d btn-neutral rounded-xl px-4 py-2.5 text-xs font-extrabold disabled:opacity-40"
            >
              ← Prev
            </button>
            {idx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setIdx((i) => i + 1)}
                className="btn-3d btn-blue flex-1 max-w-[160px] rounded-xl px-4 py-2.5 text-xs font-extrabold"
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                onClick={finishTryout}
                className="btn-3d btn-green flex-1 max-w-[160px] rounded-xl px-4 py-2.5 text-xs font-extrabold"
              >
                Selesai & Nilai
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
