export type Category = "TWK" | "TIU" | "TKP";

export type FiguralShape =
  | "grid"
  | "dial"
  | "wheel"
  | "arrow"
  | "flag"
  | "lshape"
  | "polygon"
  | "circle"
  | "triangle"
  | "square"
  | "diamond";

export type FiguralFill = "empty" | "striped" | "solid";

export interface FiguralSpec {
  shape: FiguralShape;
  mask?: number; // 9-bit, row-major grid from top left
  angle: number; // degrees clockwise
  flipX?: boolean;
  flipY?: boolean;
  fill?: FiguralFill;
  filled?: boolean; // backward compat alias
  sides?: number; // 3..6 for polygon
  dots?: number; // 0..4 bottom dots
  cornerDot?: 0 | 1 | 2 | 3; // 0=TL, 1=TR, 2=BR, 3=BL
}

export type FiguralPrompt =
  | { kind: "series"; steps: FiguralSpec[] }
  | { kind: "analogy"; a: FiguralSpec; b: FiguralSpec; c: FiguralSpec }
  | { kind: "odd-one-out" }
  | { kind: "matrix"; cells: FiguralSpec[]; cols?: 2 | 3 } // 3 cells (2x2) or 8 cells (3x3)
  | { kind: "mirror"; source: FiguralSpec; axis: "vertical" | "horizontal" };

export interface QuestionOption {
  id: string;
  text?: string;
  figural?: FiguralSpec;
  correct?: boolean;
  score?: number; // 1..5 for TKP
}

export interface Question {
  id: string;
  category: Category;
  subtopic: string;
  sourceTag: string;
  prompt: string;
  sequence?: number[];
  figuralSteps?: FiguralSpec[];
  figuralPrompt?: FiguralPrompt;
  options: QuestionOption[];
  explanation: string;
  procedural?: boolean;
  pattern?: string; // Stable generator name for diagnostics, never used as a hint
}

export type DrillMode =
  | "twk"
  | "tiu-numerik"
  | "tiu-figural"
  | "tiu-verbal"
  | "tkp"
  | "campuran"
  | "sprint"
  | "vault";

export interface SubtestScore {
  category: Category;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  correctCount: number;
  totalCount: number;
}
