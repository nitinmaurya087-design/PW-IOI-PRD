import React, { useId, useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function subscribeToReducedMotion(callback) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    () => false
  );
}

const SIZE_STYLES = {
  sm: 'px-4 py-2.5 text-xs sm:text-sm min-h-[42px]',
  md: 'px-6 py-3 text-sm sm:text-base min-h-[48px]',
  lg: 'px-8 py-3.5 text-base min-h-[52px]',
};

// Hyperiux ShinyButton adapted cleanly for React + Vite JS
// Supports label OR children (icons + text), disabled state, and reduced motion.
export default function ShinyButton({
  label,
  children,
  onClick,
  type = 'button',
  disabled = false,
  size = 'md',
  className = '',
  fillColor = '#0E1116',
  labelColor = '#ffffff',
  accentColor = '#FF4D29',
  accentSoftColor = '#FF9253',
  sweepDuration = 3.2,
  easeDuration = 0.75,
  arcWidth = 5,
  cornerRadius = 999,
  showSpeckle = true,
  showSheen = true,
  speckleOpacity = 0.35,
  ariaLabel,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const scope = `gleam-btn-${instanceId}`;

  const css = `
    @property --ga-${instanceId} { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
    @property --gao-${instanceId} { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
    @property --gp-${instanceId} { syntax: "<percentage>"; initial-value: ${arcWidth}%; inherits: false; }
    @property --gs-${instanceId} { syntax: "<color>"; initial-value: white; inherits: false; }

    .${scope} {
      --gb-base: ${fillColor};
      --gb-label: ${labelColor};
      --gb-accent: ${accentColor};
      --gb-accent-soft: ${accentSoftColor};
      --gb-dur: ${sweepDuration}s;
      --gb-ease: ${easeDuration}s cubic-bezier(0.25, 1, 0.5, 1);

      isolation: isolate;
      position: relative;
      overflow: hidden;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-weight: 600;
      line-height: 1.15;
      white-space: nowrap;
      border: 1.5px solid transparent;
      border-radius: ${cornerRadius}px;
      color: var(--gb-label);
      background:
        linear-gradient(var(--gb-base), var(--gb-base)) padding-box,
        conic-gradient(
          from calc(var(--ga-${instanceId}) - var(--gao-${instanceId})),
          transparent,
          var(--gb-accent) var(--gp-${instanceId}),
          var(--gs-${instanceId}) calc(var(--gp-${instanceId}) * 2),
          var(--gb-accent) calc(var(--gp-${instanceId}) * 3),
          transparent calc(var(--gp-${instanceId}) * 4)
        ) border-box;
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08), 0 8px 24px rgba(14,17,22,0.18);
      transition: var(--gb-ease);
      transition-property: --gao-${instanceId}, --gp-${instanceId}, --gs-${instanceId}, transform, box-shadow;
    }

    .${scope}::before,
    .${scope}::after {
      content: "";
      pointer-events: none;
      position: absolute;
      inset-inline-start: 50%;
      inset-block-start: 50%;
      translate: -50% -50%;
      z-index: -1;
    }

    .${scope}::before {
      width: calc(100% - 6px);
      height: calc(100% - 6px);
      background: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.9) 0.5px, transparent 0) padding-box;
      background-size: 6px 6px;
      mask-image: conic-gradient(from calc(var(--ga-${instanceId}) + 45deg), black, transparent 12% 88%, black);
      border-radius: inherit;
      opacity: ${showSpeckle ? speckleOpacity : 0};
    }

    .${scope}::after {
      width: 120%;
      aspect-ratio: 1;
      background: linear-gradient(-50deg, transparent, var(--gb-accent), transparent);
      mask-image: radial-gradient(circle at bottom, transparent 40%, black);
      opacity: ${showSheen ? 0.35 : 0};
    }

    .${scope} > .gb-inner {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .${scope}:not(:disabled) {
      animation: ga-spin-${instanceId} var(--gb-dur) linear infinite;
    }

    .${scope}:not(:disabled):is(:hover, :focus-visible) {
      --gp-${instanceId}: 18%;
      --gao-${instanceId}: 90deg;
      --gs-${instanceId}: var(--gb-accent-soft);
      transform: translateY(-1px);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.16), 0 12px 32px rgba(255,77,41,0.28);
    }

    .${scope}:not(:disabled):active {
      transform: translateY(1px);
    }

    .${scope}:disabled {
      opacity: 0.65;
      cursor: default;
    }

    @keyframes ga-spin-${instanceId} {
      to { --ga-${instanceId}: 360deg; }
    }

    @media (prefers-reduced-motion: reduce) {
      .${scope} { animation: none !important; transition: none !important; }
    }
  `;

  return (
    <>
      <style>{css}</style>
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        aria-label={ariaLabel || (typeof label === 'string' ? label : undefined)}
        data-reduced-motion={reducedMotion ? 'true' : undefined}
        className={`${scope} ${SIZE_STYLES[size] || SIZE_STYLES.md} ${className}`}
      >
        <span className="gb-inner">{children || label}</span>
      </button>
    </>
  );
}
