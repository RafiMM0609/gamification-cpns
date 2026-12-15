import type { Question } from "./types";

export function randInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function shuffle<T>(items: T[]): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function numeric(subtopic: string, prompt: string, answer: number, explanation: string, sequence?: number[]): Question {
  const values = [answer, ...shuffle([-5, -3, -2, -1, 1, 2, 3, 5].filter(d => answer+d > 0)).slice(0, 4).map(d => answer + d)];
  return {
    id: `tiu-num-var-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    category: "TIU", sourceTag: "Latihan numerik", procedural: true,
    subtopic, prompt, explanation, sequence,
    options: shuffle(values).map((v, i) => ({
      id: "abcde"[i], text: String(v), correct: v === answer,
    })),
  };
}

