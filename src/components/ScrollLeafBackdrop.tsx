import React, { useEffect, useMemo, useRef } from 'react';

interface LeafBlade {
  cx: number;
  cy: number;
  angleDeg: number;
  length: number;
  width: number;
  curl: number;
}

// Upper-left botanical leaf cluster (visible at top, dissolves as user scrolls down)
const UPPER_LEAF_BLADES: LeafBlade[] = [
  { cx: 0.14, cy: -0.02, angleDeg: 68, length: 0.68, width: 0.155, curl: 0.14 },
  { cx: 0.25, cy: -0.04, angleDeg: 46, length: 0.62, width: 0.14, curl: -0.1 },
  { cx: 0.04, cy: 0.04, angleDeg: 82, length: 0.56, width: 0.13, curl: 0.09 },
  { cx: 0.36, cy: -0.02, angleDeg: 34, length: 0.52, width: 0.125, curl: 0.11 },
  { cx: 0.45, cy: 0.0, angleDeg: 58, length: 0.46, width: 0.115, curl: -0.08 },
];

// Lower-right botanical leaf cluster (forms progressively toward end of portfolio)
const LOWER_LEAF_BLADES: LeafBlade[] = [
  { cx: 0.78, cy: 1.04, angleDeg: -112, length: 0.74, width: 0.165, curl: -0.14 },
  { cx: 0.64, cy: 1.06, angleDeg: -132, length: 0.66, width: 0.145, curl: 0.1 },
  { cx: 0.9, cy: 1.02, angleDeg: -96, length: 0.6, width: 0.135, curl: -0.09 },
  { cx: 0.52, cy: 1.05, angleDeg: -146, length: 0.56, width: 0.13, curl: -0.11 },
  { cx: 0.96, cy: 0.88, angleDeg: -124, length: 0.48, width: 0.115, curl: 0.08 },
];

const ASCII_DENSE = ['@', '#', '%', '*', 'w', 'm', 'o', 'a', 'k'];
const ASCII_MID = ['+', '=', ':', ';', '~', '/', 'x', 'c', 'n'];
const ASCII_EDGE = ['.', ',', "'", '`', '-', '^', ':'];

const STAGE_COUNT = 8;
const COLS = 124;
const ROWS = 48;

function sampleLeafField(
  blades: LeafBlade[],
  nx: number,
  ny: number
): { density: number; progressAlongBlade: number } {
  let maxVal = 0;
  let bestU = 0;

  for (const leaf of blades) {
    const rad = (leaf.angleDeg * Math.PI) / 180;
    const dx = nx - leaf.cx;
    const dy = ny - leaf.cy;

    const u = (dx * Math.cos(rad) + dy * Math.sin(rad)) / leaf.length;
    if (u < 0 || u > 1) continue;

    const rawV = (-dx * Math.sin(rad) + dy * Math.cos(rad)) / leaf.width;
    const curveShift = leaf.curl * Math.sin(u * Math.PI);
    const v = rawV - curveShift;

    const halfProfile = Math.sin(Math.pow(u, 0.72) * Math.PI) * (1 - 0.18 * u);
    if (halfProfile <= 0.04) continue;

    const normDist = Math.abs(v) / halfProfile;
    if (normDist <= 1) {
      const vein = Math.abs(v) < 0.055 ? 0.24 : 0;
      const fill = Math.max(0, 1 - normDist * normDist) + vein;
      if (fill > maxVal) {
        maxVal = fill;
        bestU = u;
      }
    }
  }

  return { density: Math.min(1, maxVal), progressAlongBlade: bestU };
}

function buildLeafStageRows(
  blades: LeafBlade[],
  mode: 'upper' | 'lower'
): string[][] {
  // 8 progressive layers so each scroll step dissolves or forms ASCII cells organically
  const layers: string[][] = Array.from({ length: STAGE_COUNT }, () => []);

  for (let r = 0; r < ROWS; r++) {
    const ny = r / (ROWS - 1);
    const rowBuffers = Array.from({ length: STAGE_COUNT }, () => '');

    for (let c = 0; c < COLS; c++) {
      const nx = c / (COLS - 1);
      const { density, progressAlongBlade } = sampleLeafField(blades, nx, ny);

      if (density <= 0.07) {
        for (let s = 0; s < STAGE_COUNT; s++) rowBuffers[s] += ' ';
        continue;
      }

      const hash = ((r * 73856093) ^ (c * 19349663)) >>> 0;
      const jitter = ((hash % 100) / 100 - 0.5) * 0.22;

      // Upper leaf dissolves from tips (u=1) up toward root (u=0);
      // lower leaf forms from root/stem (u=0) outward to tips (u=1).
      const spatialScore =
        mode === 'upper'
          ? 1 - progressAlongBlade + jitter
          : progressAlongBlade + jitter;

      const stageIdx = Math.min(
        STAGE_COUNT - 1,
        Math.max(0, Math.floor(spatialScore * STAGE_COUNT))
      );

      let ch: string;
      if (density > 0.72) {
        ch = ASCII_DENSE[hash % ASCII_DENSE.length];
      } else if (density > 0.34) {
        ch = ASCII_MID[hash % ASCII_MID.length];
      } else {
        ch = ASCII_EDGE[hash % ASCII_EDGE.length];
      }

      for (let s = 0; s < STAGE_COUNT; s++) {
        rowBuffers[s] += s === stageIdx ? ch : ' ';
      }
    }

    for (let s = 0; s < STAGE_COUNT; s++) {
      layers[s].push(rowBuffers[s]);
    }
  }

  return layers;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export const ScrollLeafBackdrop: React.FC = () => {
  const upperLayers = useMemo(
    () => buildLeafStageRows(UPPER_LEAF_BLADES, 'upper'),
    []
  );
  const lowerLayers = useMemo(
    () => buildLeafStageRows(LOWER_LEAF_BLADES, 'lower'),
    []
  );

  const upperGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const lowerGroupRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      for (let i = 0; i < STAGE_COUNT; i++) {
        const uEl = upperGroupRefs.current[i];
        const lEl = lowerGroupRefs.current[i];
        if (uEl) uEl.style.opacity = '0.75';
        if (lEl) lEl.style.opacity = '0.75';
      }
      return;
    }

    let rafId = 0;

    const applyScrollProgress = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const scrollProgress = clamp01(window.scrollY / maxScroll);

      // Upper leaf starts 100% formed at scroll=0, gradually disappears over 0 -> 0.56
      const upperDissolve = clamp01(scrollProgress / 0.56);

      // Lower leaf starts hidden, gradually blooms over 0.34 -> 0.96 to 100% formed
      const lowerForm = clamp01((scrollProgress - 0.34) / 0.62);

      for (let i = 0; i < STAGE_COUNT; i++) {
        const upperEl = upperGroupRefs.current[i];
        if (upperEl) {
          // Higher index = closer to root (stays longest). Lower index = outer tips (disappear first).
          const threshold = i / STAGE_COUNT;
          const span = 1.65 / STAGE_COUNT;
          const stageVisibility = clamp01(
            1 - (upperDissolve - threshold * 0.72) / span
          );
          const driftY = (1 - stageVisibility) * -18;
          upperEl.style.opacity = stageVisibility.toFixed(3);
          upperEl.style.transform = `translateY(${driftY.toFixed(1)}px)`;
        }

        const lowerEl = lowerGroupRefs.current[i];
        if (lowerEl) {
          // Lower index = base stem (forms first). Higher index = upper tips (form last).
          const threshold = (i / STAGE_COUNT) * 0.78;
          const span = 1.85 / STAGE_COUNT;
          const stageVisibility = clamp01((lowerForm - threshold) / span);
          const driftY = (1 - stageVisibility) * 18;
          lowerEl.style.opacity = stageVisibility.toFixed(3);
          lowerEl.style.transform = `translateY(${driftY.toFixed(1)}px)`;
        }
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(applyScrollProgress);
      }
    };

    applyScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Upper Botanical ASCII Leaf (Visible at top, dissolves upward on scroll) */}
      <svg
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMinYMin slice"
        className="w-full h-full block text-zinc-900/[0.125] dark:text-white/[0.11] transition-colors duration-300"
      >
        <g
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fontSize="14.2"
          letterSpacing="0.8"
          fill="currentColor"
        >
          {upperLayers.map((rows, stageIdx) => (
            <g
              key={`upper-${stageIdx}`}
              ref={(el) => {
                upperGroupRefs.current[stageIdx] = el;
              }}
              className="will-change-[opacity,transform]"
            >
              {rows.map((line, rIdx) =>
                line.trim().length > 0 ? (
                  <text
                    key={rIdx}
                    x="0"
                    y={16 + rIdx * 15.8}
                    xmlSpace="preserve"
                  >
                    {line}
                  </text>
                ) : null
              )}
            </g>
          ))}
        </g>
      </svg>

      {/* Lower Botanical ASCII Leaf (Gradually forms from bottom-right as user approaches end) */}
      <svg
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMaxYMax slice"
        className="absolute inset-0 w-full h-full block text-zinc-900/[0.125] dark:text-white/[0.11] transition-colors duration-300"
      >
        <g
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fontSize="14.2"
          letterSpacing="0.8"
          fill="currentColor"
        >
          {lowerLayers.map((rows, stageIdx) => (
            <g
              key={`lower-${stageIdx}`}
              ref={(el) => {
                lowerGroupRefs.current[stageIdx] = el;
              }}
              style={{ opacity: 0 }}
              className="will-change-[opacity,transform]"
            >
              {rows.map((line, rIdx) =>
                line.trim().length > 0 ? (
                  <text
                    key={rIdx}
                    x="0"
                    y={16 + rIdx * 15.8}
                    xmlSpace="preserve"
                  >
                    {line}
                  </text>
                ) : null
              )}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};
