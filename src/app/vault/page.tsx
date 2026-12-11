"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Flame, ShieldAlert } from "lucide-react";
import { OyenAvatar } from "@/components/OyenAvatar";
import { getAllStaticQuestions, type Question } from "@/lib/questions";
import { loadProgress } from "@/lib/store";

export default function VaultPage() {
  const [vaultQuestions, setVaultQuestions] = useState<Question[]>([]);

  useEffect(() => {
    const prog = loadProgress();
    if (prog.vaultIds.length === 0) {
      setVaultQuestions([]);
      return;
    }
    fetch(`/api/questions?ids=${encodeURIComponent(prog.vaultIds.join(","))}`, {
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { questions?: Question[] } | null) => {
        if (data?.questions) {
          setVaultQuestions(data.questions);
        } else {
          const all = getAllStaticQuestions();
          setVaultQuestions(all.filter((q) => prog.vaultIds.includes(q.id)));
        }
      })
      .catch(() => {
        const all = getAllStaticQuestions();
        setVaultQuestions(all.filter((q) => prog.vaultIds.includes(q.id)));
      });
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface)]/92 p-5 text-center backdrop-blur-xs sm:flex-row sm:text-left">
        <OyenAvatar
          mood={vaultQuestions.length > 0 ? "tiu" : "asn"}
          size={148}
          frameless
          interactive
        />
        <div className="flex-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-red)]">
            <ShieldAlert className="h-4 w-4" /> Mistake Vault
          </div>
          <h1 className="mt-1 text-xl font-black">
            {vaultQuestions.length > 0
              ? `${vaultQuestions.length} Soal Perlu Ditaklukkan`
              : "Vault Bersih! Nggak Ada Utang Soal"}
          </h1>
        </div>

        {vaultQuestions.length > 0 && (
          <Link
            href="/drill/vault"
            className="btn-3d btn-primary inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold"
          >
            <Flame className="h-4 w-4" />
            Taklukkan Sekarang
          </Link>
        )}
      </div>

      {vaultQuestions.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-[var(--line)] bg-[var(--surface)] p-8 text-center">
          <CheckCircle2 className="h-10 w-10 text-[var(--accent-green)]" />
          <p className="text-sm font-bold text-[var(--ink)]">
            Semua soal aman terkendali! Yuk lanjut latihan di Peta SKD.
          </p>
          <Link
            href="/"
            className="btn-3d btn-green rounded-2xl px-5 py-2 text-xs font-extrabold"
          >
            Buka Peta Latihan
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {vaultQuestions.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl border-2 border-[var(--line)] bg-[var(--surface)] p-4"
            >
              <span className="rounded-full bg-[oklch(58%_0.22_25/0.12)] px-2.5 py-0.5 text-[11px] font-extrabold text-[oklch(44%_0.18_25)]">
                {q.category} · {q.subtopic}
              </span>
              <p className="mt-2 text-sm font-semibold leading-snug text-[var(--ink)]">
                {q.prompt}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
