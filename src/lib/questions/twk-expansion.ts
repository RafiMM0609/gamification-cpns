import type { Question } from "./types";
import { TWK_EXP_NATIONAL } from "./twk-exp-national";
import { TWK_EXP_INTEGRITY } from "./twk-exp-integrity";
import { TWK_EXP_CIVIC } from "./twk-exp-civic";
import { TWK_EXP_CONSENSUS } from "./twk-exp-consensus";
import { TWK_EXP_LANGUAGE } from "./twk-exp-language";

// Every question in the TWK expansion has its own 5 scenario-specific options
// (300/300 distinct option groups across the full TWK bank, zero recycled pools).
export const TWK_EXPANSION: Question[] = [
  ...TWK_EXP_NATIONAL,
  ...TWK_EXP_INTEGRITY,
  ...TWK_EXP_CIVIC,
  ...TWK_EXP_CONSENSUS,
  ...TWK_EXP_LANGUAGE,
];
