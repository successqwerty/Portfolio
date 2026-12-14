import React, { useCallback, useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const NARROW_GLYPHS = '.:;|!';
const STANDARD_GLYPHS = '_^-*~/=+';

function pickWidthMatchedGlyph(originalChar: string): string {
  if (/[ijlItf.,:;!|'\-\s]/.test(originalChar)) {
    return NARROW_GLYPHS[Math.floor(Math.random() * NARROW_GLYPHS.length)];
  }
  return STANDARD_GLYPHS[Math.floor(Math.random() * STANDARD_GLYPHS.length)];
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
}) => {
  const [rendered, setRendered] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedInitialRef = useRef(false);

  const runScramble = useCallback(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setRendered(text);
      setIsScrambling(false);
      return;
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const chars = Array.from(text);
    if (chars.length === 0) return;

    // Calm, deliberate left-to-right decode cadence (~1.15s - 1.75s)
    const duration = Math.min(1750, Math.max(1150, chars.length * 58));
    const tickInterval = 85;
    const startTime = performance.now();
    let lastTick = -tickInterval;

    // Pre-seed initial cipher glyphs so unrevealed tail stays steady instead of strobing wildly
    let buffer = chars.map((ch) => {
      if (ch === '\n') return '\n';
      return /\s/.test(ch) ? ch : pickWidthMatchedGlyph(ch);
    });

    setIsScrambling(true);
    setRendered(buffer.join(''));

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress >= 1) {
        setRendered(text);
        setIsScrambling(false);
        rafRef.current = null;
        return;
      }

      if (now - lastTick >= tickInterval) {
        lastTick = now;
        const lockedCount = Math.floor(progress * chars.length);
        const frontierEnd = Math.min(chars.length, lockedCount + 4);

        buffer = chars.map((ch, idx) => {
          if (ch === '\n') return '\n';
          if (/\s/.test(ch)) return ch;
          if (idx < lockedCount) return ch;
          if (idx < frontierEnd) return pickWidthMatchedGlyph(ch);
          return buffer[idx];
        });

        setRendered(buffer.join(''));
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      runScramble();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayedInitialRef.current) {
            hasPlayedInitialRef.current = true;
            runScramble();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [runScramble]);

  useEffect(() => {
    hasPlayedInitialRef.current = false;
    setRendered(text);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [text]);

  const lines = rendered.split('\n');

  return (
    <span
      ref={containerRef}
      className={`inline transition-colors duration-200 ${
        isScrambling ? 'vcard-scramble-active' : ''
      } ${className}`.trim()}
      onMouseEnter={runScramble}
    >
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <span aria-hidden="true">
        {lines.length > 1
          ? lines.map((line, index) => (
              <span key={index} className="block whitespace-nowrap">
                {line}
              </span>
            ))
          : rendered}
      </span>
    </span>
  );
};
