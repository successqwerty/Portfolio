import React, { useEffect, useRef, useState } from 'react';

interface LoadingScreenProps {
  theme?: 'light' | 'dark';
  onComplete: () => void;
}

const PILLAR_WORDS = [
  { label: 'DEFINE.', lightColor: 'text-emerald-700', darkColor: 'text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.65)]' },
  { label: 'DESIGN.', lightColor: 'text-teal-700', darkColor: 'text-teal-300 drop-shadow-[0_0_8px_rgba(45,212,191,0.65)]' },
  { label: 'BUILD.', lightColor: 'text-lime-700', darkColor: 'text-lime-300 drop-shadow-[0_0_8px_rgba(163,230,53,0.65)]' },
  { label: 'LAUNCH.', lightColor: 'text-rose-600', darkColor: 'text-rose-300 drop-shadow-[0_0_8px_rgba(251,113,133,0.65)]' },
];

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  colorIndex: number;
}

const DARK_PALETTE = [
  '52, 211, 153',  // Emerald
  '45, 212, 191',  // Teal
  '163, 230, 53',  // Lime
  '251, 113, 133', // Coral Rose
];

const LIGHT_PALETTE = [
  '5, 150, 105',   // Emerald 600
  '13, 148, 136',  // Teal 600
  '101, 163, 13',  // Lime 600
  '225, 29, 72',   // Rose 600
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  theme = 'dark',
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDark = theme === 'dark';

  // Ambient emerald / teal / lime / coral constellation particles matching portfolio accents
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
    const count = Math.min(68, Math.max(36, Math.floor(width / 22)));
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.1,
      vy: 0.32 + Math.random() * 0.72,
      vx: (Math.random() - 0.5) * 0.34,
      alpha: isDark ? 0.28 + Math.random() * 0.52 : 0.24 + Math.random() * 0.4,
      colorIndex: idx % palette.length,
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y -= p.vy;
          p.x += p.vx;
          if (p.y < -12) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const rgb = palette[p.colorIndex];
        const edgeFade = Math.min(1, Math.max(0.2, p.y / (height * 0.55)));
        const opacity = p.alpha * edgeFade;

        // Subtle neural links between nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 11500) {
            const lineAlpha = (1 - distSq / 11500) * (isDark ? 0.14 : 0.1);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${opacity})`;
        ctx.shadowColor = `rgba(${rgb}, ${opacity * 0.75})`;
        ctx.shadowBlur = isDark ? 9 : 4;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  // Progress bar 0 -> 100 timeline
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const totalDuration = prefersReducedMotion ? 650 : 2400;
    const holdDuration = prefersReducedMotion ? 140 : 280;
    const fadeDuration = 450;

    let rafId = 0;
    let holdTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / totalDuration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(() => {
          setIsFadingOut(true);
          doneTimer = window.setTimeout(() => {
            onComplete();
          }, fadeDuration);
        }, holdDuration);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  const activeWordIndex =
    progress >= 75 ? 3 : progress >= 50 ? 2 : progress >= 25 ? 1 : 0;

  return (
    <div
      className={`vcard-preloader fixed inset-0 z-50 flex flex-col items-center justify-center px-6 select-none transition-all duration-[450ms] ease-out ${
        isFadingOut ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio loading screen"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-[680px] w-full">
        {/* Portfolio Name Lockup: Balla + Gayathri in matching Script font & gradient */}
        <h1 className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 mb-4">
          <span className="inline-block font-[family-name:var(--ff-script)] text-[48px] sm:text-[62px] md:text-[72px] font-bold tracking-normal leading-[1.55] py-2 pb-5 px-2.5 vcard-preloader-name-gradient">
            Balla
          </span>
          <span className="inline-block font-[family-name:var(--ff-script)] text-[48px] sm:text-[62px] md:text-[72px] font-bold tracking-normal leading-[1.55] py-2 pb-5 px-2.5 vcard-preloader-name-gradient">
            Gayathri
          </span>
        </h1>

        {/* Emerald-Teal-Lime Progress Bar + Counter */}
        <div className="w-full max-w-[340px] sm:max-w-[370px] mb-5">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-2">
            <span>Initializing</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
              {progress}%
            </span>
          </div>
          <div
            className="w-full h-[5px] rounded-full bg-zinc-900/10 dark:bg-white/12 overflow-hidden"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Portfolio loading progress"
          >
            <div
              className="vcard-preloader-bar-fill h-full rounded-full transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Sequential Workflow Pillar Words (Define -> Design -> Build -> Launch) */}
        <div className="flex items-center justify-center gap-3.5 sm:gap-5 flex-wrap">
          {PILLAR_WORDS.map((word, idx) => {
            const isActive = idx === activeWordIndex;
            const isPast = idx < activeWordIndex;
            return (
              <span
                key={word.label}
                className={`text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? `${isDark ? word.darkColor : word.lightColor} scale-105`
                    : isPast
                      ? 'text-zinc-700 dark:text-white/60'
                      : 'text-zinc-400 dark:text-white/22'
                }`}
              >
                {word.label}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
