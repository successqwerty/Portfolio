import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  'input',
  'textarea',
  'select',
  'label',
  '.vcard-service-tilt-card',
  '.vcard-interactive-tilt',
  '.vcard-project-item',
].join(',');

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);

  const targetRef = useRef({ x: -120, y: -120 });
  const ringPosRef = useRef({ x: -120, y: -120 });
  const visibleRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle(
        'vcard-custom-cursor-active',
        active
      );
    };

    syncCapability();
    finePointer.addEventListener('change', syncCapability);
    reducedMotion.addEventListener('change', syncCapability);

    return () => {
      finePointer.removeEventListener('change', syncCapability);
      reducedMotion.removeEventListener('change', syncCapability);
      document.documentElement.classList.remove('vcard-custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const updateInteractiveState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setIsInteractive(false);
        return;
      }
      setIsInteractive(Boolean(target.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      targetRef.current = { x: clientX, y: clientY };

      if (!visibleRef.current) {
        visibleRef.current = true;
        ringPosRef.current = { x: clientX, y: clientY };
        setIsVisible(true);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      }

      updateInteractiveState(event.target);
    };

    const handleMouseDown = (event: MouseEvent) => {
      setIsPressed(true);
      if (pulseRef.current) {
        pulseRef.current.style.left = `${event.clientX}px`;
        pulseRef.current.style.top = `${event.clientY}px`;
      }
      setPulseKey((prev) => prev + 1);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIsInteractive(false);
      setIsPressed(false);
    };

    const tick = () => {
      const target = targetRef.current;
      const ring = ringPosRef.current;

      const dx = target.x - ring.x;
      const dy = target.y - ring.y;

      ring.x += dx * 0.17;
      ring.y += dy * 0.17;

      const speed = Math.min(18, Math.hypot(dx, dy));
      const stretch = 1 + speed * 0.008;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x.toFixed(
          2
        )}px, ${ring.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(
          1
        )}deg) scale(${stretch.toFixed(3)}, ${(2 - stretch).toFixed(3)})`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSizeClass = isPressed
    ? 'w-[30px] h-[30px]'
    : isInteractive
    ? 'w-[58px] h-[58px]'
    : 'w-[34px] h-[34px]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Expanding Click Ripple */}
      {pulseKey > 0 && (
        <div
          key={pulseKey}
          ref={pulseRef}
          className="vcard-cursor-pulse fixed -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/75 dark:border-emerald-300/75"
        />
      )}

      {/* Smooth Trailing Orbital Circle */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`relative rounded-full flex items-center justify-center transition-[width,height,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${ringSizeClass} ${
            isInteractive
              ? 'bg-[radial-gradient(circle,rgba(16,185,129,0.16)_0%,rgba(139,92,246,0.1)_55%,transparent_75%)] shadow-[0_0_24px_rgba(16,185,129,0.3)]'
              : 'bg-[radial-gradient(circle,rgba(16,185,129,0.06)_0%,transparent_70%)] shadow-[0_0_12px_rgba(16,185,129,0.16)]'
          }`}
        >
          {/* Outer Rotating Gradient Ring */}
          <svg
            viewBox="0 0 64 64"
            className={`absolute inset-0 w-full h-full ${
              isInteractive ? 'vcard-cursor-orbit-fast' : 'vcard-cursor-orbit'
            }`}
            fill="none"
          >
            <defs>
              <linearGradient
                id="vcardCursorRingGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>
            </defs>

            <circle
              cx="32"
              cy="32"
              r="29"
              className="stroke-black/25 dark:stroke-white/30"
              strokeWidth="1.5"
            />
            <circle
              cx="32"
              cy="32"
              r="29"
              stroke="url(#vcardCursorRingGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={isInteractive ? '72 34 32 34' : '48 134'}
            />
          </svg>

          {/* Inner Counter-Rotating Halo on Interactive Hover */}
          <svg
            viewBox="0 0 64 64"
            className={`absolute inset-1.5 w-[calc(100%-12px)] h-[calc(100%-12px)] transition-opacity duration-300 vcard-cursor-orbit-reverse ${
              isInteractive ? 'opacity-85' : 'opacity-0'
            }`}
            fill="none"
          >
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="rgba(139, 92, 246, 0.7)"
              strokeWidth="1.4"
              strokeDasharray="6 10"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Crisp Instant Center Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            isPressed
              ? 'w-2 h-2 bg-rose-500 dark:bg-rose-300 shadow-[0_0_16px_rgba(244,63,94,0.85)]'
              : isInteractive
              ? 'w-2.5 h-2.5 bg-emerald-600 dark:bg-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.8)]'
              : 'w-2 h-2 bg-zinc-900 dark:bg-white shadow-[0_0_8px_rgba(16,185,129,0.5)]'
          }`}
        />
      </div>
    </div>
  );
};
