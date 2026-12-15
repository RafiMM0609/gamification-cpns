"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import type {
  FiguralFill,
  FiguralPrompt,
  FiguralSpec,
} from "@/lib/questions/types";

interface FiguralSVGProps {
  spec: FiguralSpec;
  size?: number;
}

const DOT_POSITIONS: [number, number][] = [
  [18, 86],
  [39, 86],
  [61, 86],
  [82, 86],
];

const CORNER_POSITIONS: [number, number][] = [
  [16, 16], // 0: Top-Left
  [84, 16], // 1: Top-Right
  [84, 84], // 2: Bottom-Right
  [16, 84], // 3: Bottom-Left
];

function regularPolygonPoints(sides: number, cx = 50, cy = 50, r = 28): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((i * 360) / sides - 90) * (Math.PI / 180);
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(" ");
}

export function FiguralSVG({ spec, size = 76 }: FiguralSVGProps) {
  const patId = useId();
  if (spec.shape === "dial" || spec.shape === "wheel") {
    const ink = (i: number) => (spec.mask ?? 0) & (1 << i) ? "var(--ink)" : "var(--surface)";
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true"
        className="block max-w-full" stroke="var(--ink)" strokeWidth="2.5">
        {[1, 2, 5, 8, 7, 6, 3, 0].map((pos, i) => (
          <g key={pos} transform={`rotate(${i * 45} 50 50)`} fill={ink(pos)}>
            {spec.shape === "dial" ?
              <circle cx="50" cy="14" r="9" /> :
              <path d="M33.2 9.35 A44 44 0 0 1 66.8 9.35 L55.75 36.14 A15 15 0 0 0 44.25 36.14 Z" />}
          </g>
        ))}
        <circle cx="50" cy="50" r={spec.shape === "dial" ? 9 : 12} fill={ink(4)} />
      </svg>
    );
  }
  if (spec.shape === "grid") {
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="block max-w-full">
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={6 + 30 * (i % 3)} y={6 + 30 * Math.floor(i / 3)}
            width={28} height={28} rx={3} stroke="var(--ink)" strokeWidth={2}
            fill={(spec.mask ?? 0) & (1 << i) ? "var(--ink)" : "var(--surface)"} />
        ))}
      </svg>
    );
  }
  const fillMode: FiguralFill =
    spec.fill ?? (spec.filled ? "solid" : "empty");

  const shapeFill =
    fillMode === "solid"
      ? "var(--primary)"
      : fillMode === "striped"
        ? `url(#${patId})`
        : "var(--surface)";

  const sx = spec.flipX ? -1 : 1;
  const sy = spec.flipY ? -1 : 1;
  const hasBottomDots = (spec.dots ?? 0) > 0;
  const cy = hasBottomDots ? 42 : 50;

  // Apply rotation + optional mirror flip around (50, cy)
  const transform = `translate(50 ${cy}) rotate(${spec.angle}) scale(${sx} ${sy}) translate(-50 ${-cy})`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className="block select-none"
    >
      <defs>
        <pattern
          id={patId}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill="var(--surface)" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="var(--ink)"
            strokeWidth="3.2"
          />
        </pattern>
      </defs>

      <g transform={transform}>
        {spec.shape === "arrow" && (
          <>
            <line
              x1="50"
              y1={cy}
              x2="50"
              y2={cy - 28}
              stroke="var(--ink)"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <polygon
              points={`50,${cy - 36} 40,${cy - 21} 60,${cy - 21}`}
              fill="var(--ink)"
            />
            <circle
              cx="50"
              cy={cy}
              r="10.5"
              fill={shapeFill}
              stroke="var(--ink)"
              strokeWidth="4"
            />
          </>
        )}

        {spec.shape === "flag" && (
          /* Asymmetric F-flag with distinct head & side notch -> mirror !== rotation! */
          <>
            <path
              d={`M36 ${cy + 26} L36 ${cy - 26} L68 ${cy - 26} L68 ${cy - 10} L48 ${cy - 10} L48 ${cy + 2} L62 ${cy + 2} L62 ${cy + 13} L48 ${cy + 13} L48 ${cy + 26} Z`}
              fill={shapeFill}
              stroke="var(--ink)"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            <circle cx="64" cy={cy - 18} r="4.2" fill="var(--accent-orange)" />
          </>
        )}

        {spec.shape === "lshape" && (
          /* Asymmetric stepped L-block with accent marker */
          <>
            <path
              d={`M32 ${cy - 26} L50 ${cy - 26} L50 ${cy + 8} L72 ${cy + 8} L72 ${cy + 26} L32 ${cy + 26} Z`}
              fill={shapeFill}
              stroke="var(--ink)"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            <circle cx="41" cy={cy - 16} r="4.5" fill="var(--accent-orange)" />
          </>
        )}

        {spec.shape === "polygon" && (
          <polygon
            points={regularPolygonPoints(spec.sides ?? 5, 50, cy, 28)}
            fill={shapeFill}
            stroke="var(--ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}

        {spec.shape === "circle" && (
          <circle
            cx="50"
            cy={cy}
            r="26"
            fill={shapeFill}
            stroke="var(--ink)"
            strokeWidth="4"
          />
        )}

        {spec.shape === "triangle" && (
          <polygon
            points={regularPolygonPoints(3, 50, cy + 4, 29)}
            fill={shapeFill}
            stroke="var(--ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}

        {spec.shape === "square" && (
          <rect
            x="24"
            y={cy - 26}
            width="52"
            height="52"
            rx="4"
            fill={shapeFill}
            stroke="var(--ink)"
            strokeWidth="4"
          />
        )}

        {spec.shape === "diamond" && (
          <polygon
            points={`50,${cy - 30} 74,${cy} 50,${cy + 30} 26,${cy}`}
            fill={shapeFill}
            stroke="var(--ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
      </g>

      {/* Orbiting Corner Dot */}
      {spec.cornerDot !== undefined && (
        <circle
          cx={CORNER_POSITIONS[spec.cornerDot][0]}
          cy={CORNER_POSITIONS[spec.cornerDot][1]}
          r="6.2"
          fill="var(--accent-orange)"
          stroke="var(--ink)"
          strokeWidth="2"
        />
      )}

      {/* Bottom Counter Dots */}
      {hasBottomDots && (
        <>
          <line
            x1="12"
            y1="72"
            x2="88"
            y2="72"
            stroke="var(--line)"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          {DOT_POSITIONS.slice(0, spec.dots).map(([cx, py], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={py}
              r="4.8"
              fill="var(--accent-orange)"
            />
          ))}
        </>
      )}
    </svg>
  );
}

/**
 * Render current prompts and legacy mirror/odd-one-out questions.
 * - series: 3 or 4 steps + '?'
 * - analogy: A -> B :: C -> ?
 * - odd-one-out: no prompt box (options A-E directly)
 * - matrix: 3x3 Raven grid with bottom-right '?'
 * - mirror: source shape + dashed vertical/horizontal mirror line + '?'
 */
export function FiguralPromptView({ prompt }: { prompt: FiguralPrompt }) {
  if (prompt.kind === "odd-one-out") {
    return null;
  }

  if (prompt.kind === "series") {
    return (
      <div className="grid gap-1 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--surface-warm)] p-1.5"
        style={{ gridTemplateColumns: `repeat(${prompt.steps.length + 1}, minmax(0, 1fr))` }}>
        {prompt.steps.map((spec, i) => (
          <div
            key={i}
            className="relative flex aspect-square items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1 shadow-[0_2px_0_var(--line)]"
          >
            <FiguralSVG spec={spec} size={64} />
          </div>
        ))}
        <div className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[var(--accent-orange)] bg-[oklch(66%_0.21_44/0.08)] text-xl font-black text-[var(--accent-orange)]">
          ?
        </div>
      </div>
    );
  }

  if (prompt.kind === "analogy") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--surface-warm)] p-3">
        <div className="flex items-center gap-1.5">
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1">
            <FiguralSVG spec={prompt.a} size={58} />
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" />
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1">
            <FiguralSVG spec={prompt.b} size={58} />
          </div>
        </div>

        <span className="px-1 text-base font-black text-[var(--ink-muted)]">
          ::
        </span>

        <div className="flex items-center gap-1.5">
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1">
            <FiguralSVG spec={prompt.c} size={58} />
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" />
          <div className="flex h-[68px] w-[68px] items-center justify-center rounded-xl border-2 border-dashed border-[var(--accent-orange)] bg-[oklch(66%_0.21_44/0.08)] text-xl font-black text-[var(--accent-orange)]">
            ?
          </div>
        </div>
      </div>
    );
  }

  if (prompt.kind === "matrix") {
    const is2x2 = prompt.cols === 2;
    return (
      <div
        className={`mx-auto grid w-full gap-2 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--surface-warm)] p-2.5 ${
          is2x2 ? "max-w-[184px] grid-cols-2" : "max-w-[248px] grid-cols-3"
        }`}
      >
        {prompt.cells.map((spec, i) => (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1"
          >
            <FiguralSVG spec={spec} size={is2x2 ? 64 : 56} />
          </div>
        ))}
        <div className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[var(--accent-orange)] bg-[oklch(66%_0.21_44/0.08)] text-xl font-black text-[var(--accent-orange)]">
          ?
        </div>
      </div>
    );
  }

  // Mirror reflection
  const isVertical = prompt.axis === "vertical";
  return (
    <div
      className={`mx-auto flex w-fit items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[var(--surface-warm)] p-3.5 ${
        isVertical ? "flex-row" : "flex-col"
      }`}
    >
      <div className="flex h-[78px] w-[78px] items-center justify-center rounded-xl border-2 border-[var(--line)] bg-[var(--surface)] p-1">
        <FiguralSVG spec={prompt.source} size={66} />
      </div>

      {isVertical ? (
        <div className="flex flex-col items-center gap-1">
          <div className="h-16 w-0 border-l-[3px] border-dashed border-[var(--accent-orange)]" />
          <span className="text-[9px] font-black uppercase tracking-wider text-[var(--accent-orange)]">
            Cermin
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="h-0 w-20 border-t-[3px] border-dashed border-[var(--accent-orange)]" />
          <span className="text-[9px] font-black uppercase tracking-wider text-[var(--accent-orange)]">
            Cermin
          </span>
        </div>
      )}

      <div className="flex h-[78px] w-[78px] items-center justify-center rounded-xl border-2 border-dashed border-[var(--accent-orange)] bg-[oklch(66%_0.21_44/0.08)] text-2xl font-black text-[var(--accent-orange)]">
        ?
      </div>
    </div>
  );
}
