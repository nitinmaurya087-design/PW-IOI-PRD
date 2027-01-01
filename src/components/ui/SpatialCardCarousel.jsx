import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

const ORBITAL_SLOTS = [
  { xPct: 0, yPct: 0, zPx: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, opacity: 1, zIndex: 40, blur: 0 },
  { xPct: -78, yPct: -40, zPx: -80, scale: 0.46, rotateX: 7, rotateY: 15, rotateZ: -4, opacity: 0.94, zIndex: 24, blur: 0 },
  { xPct: -68, yPct: 44, zPx: -60, scale: 0.48, rotateX: -6, rotateY: 13, rotateZ: 4, opacity: 0.96, zIndex: 28, blur: 0 },
  { xPct: 90, yPct: 6, zPx: -95, scale: 0.46, rotateX: 4, rotateY: -16, rotateZ: 3, opacity: 0.92, zIndex: 22, blur: 0 },
  { xPct: 80, yPct: -44, zPx: -140, scale: 0.38, rotateX: 9, rotateY: -14, rotateZ: 5, opacity: 0.88, zIndex: 18, blur: 0.2 },
  { xPct: -106, yPct: 6, zPx: -180, scale: 0.36, rotateX: -5, rotateY: 20, rotateZ: -5, opacity: 0.82, zIndex: 14, blur: 0.35 },
  { xPct: 72, yPct: 46, zPx: -115, scale: 0.4, rotateX: -7, rotateY: -13, rotateZ: -3, opacity: 0.9, zIndex: 20, blur: 0.15 },
  { xPct: -22, yPct: -54, zPx: -240, scale: 0.3, rotateX: 11, rotateY: 8, rotateZ: -2, opacity: 0.72, zIndex: 10, blur: 0.6 },
  { xPct: 16, yPct: 54, zPx: -220, scale: 0.3, rotateX: -9, rotateY: -8, rotateZ: 3, opacity: 0.75, zIndex: 12, blur: 0.5 },
  { xPct: 110, yPct: -16, zPx: -270, scale: 0.28, rotateX: 6, rotateY: -20, rotateZ: 7, opacity: 0.68, zIndex: 8, blur: 0.75 },
];

function getOrbitalSlot(offset, total) {
  if (offset === 0) return ORBITAL_SLOTS[0];
  if (offset < ORBITAL_SLOTS.length) return ORBITAL_SLOTS[offset];
  const angle = (offset / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2;
  return {
    xPct: Math.cos(angle) * 98,
    yPct: Math.sin(angle) * 50,
    zPx: -240,
    scale: 0.28,
    rotateX: 6,
    rotateY: Math.cos(angle) * -18,
    rotateZ: Math.sin(angle) * 5,
    opacity: 0.7,
    zIndex: 6,
    blur: 0.65,
  };
}

const ORBITAL_SPRING = {
  type: 'spring',
  stiffness: 118,
  damping: 25,
  mass: 1.02,
};

export default function SpatialCardCarousel({
  items = [],
  theme = 'dark',
  autoPlay = true,
  interval = 3000,
  pauseOnHover = true,
  initialIndex = 0,
  onActiveChange,
  ariaLabel = '3D spatial club and leaderboard showcase',
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const total = items.length;
  const safeInitial = total ? ((initialIndex % total) + total) % total : 0;

  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [isHovered, setIsHovered] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const stageRef = useRef(null);
  const wheelAccumulatorRef = useRef(0);
  const wheelLockRef = useRef(0);
  const dragStartRef = useRef(null);
  const didDragRef = useRef(false);

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const smoothTiltY = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
  const smoothTiltX = useSpring(rawPointerY, { stiffness: 120, damping: 24 });
  const stageRotateY = useTransform(smoothTiltY, [-0.5, 0.5], [-6, 6]);
  const stageRotateX = useTransform(smoothTiltX, [-0.5, 0.5], [5, -5]);

  useEffect(() => {
    setActiveIndex(total ? ((initialIndex % total) + total) % total : 0);
  }, [initialIndex, total]);

  useEffect(() => {
    if (items[activeIndex]) {
      onActiveChange?.(activeIndex, items[activeIndex]);
    }
  }, [activeIndex, items, onActiveChange]);

  const selectIndex = useCallback(
    (nextIdx) => {
      if (!total) return;
      setActiveIndex(((nextIdx % total) + total) % total);
      setInteractionTick((t) => t + 1);
    },
    [total]
  );

  const stepBy = useCallback(
    (delta) => {
      if (!total) return;
      setActiveIndex((prev) => (((prev + delta) % total) + total) % total);
      setInteractionTick((t) => t + 1);
    },
    [total]
  );

  useEffect(() => {
    if (!autoPlay || total <= 1) return;
    if (pauseOnHover && isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, Math.max(1200, interval));
    return () => window.clearInterval(timer);
  }, [autoPlay, interval, isHovered, interactionTick, pauseOnHover, total]);

  // Smooth wheel scrubbing
  useEffect(() => {
    const el = stageRef.current;
    if (!el || total <= 1) return;
    const onWheel = (e) => {
      const dominantDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(dominantDelta) < 2) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 260) return;
      wheelAccumulatorRef.current += dominantDelta;
      if (Math.abs(wheelAccumulatorRef.current) >= 36) {
        const direction = wheelAccumulatorRef.current > 0 ? 1 : -1;
        wheelAccumulatorRef.current = 0;
        wheelLockRef.current = now;
        stepBy(direction);
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [stepBy, total]);

  if (!total) return null;

  const activeItem = items[activeIndex] || items[0];

  const handlePointerDown = (e) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.hypot(dx, dy) > 8) didDragRef.current = true;
    }
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawPointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawPointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerUp = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    const primaryDelta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    if (Math.abs(primaryDelta) >= 36) {
      stepBy(primaryDelta < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const stageThemeClass =
    theme === 'dark' ? 'bg-[#0E1116] text-white' : 'bg-white text-[#0E1116] border border-[#E4E2DA]';

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => setIsHovered(true)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartRef.current = null;
        didDragRef.current = false;
      }}
      onPointerLeave={() => {
        setIsHovered(false);
        dragStartRef.current = null;
        rawPointerX.set(0);
        rawPointerY.set(0);
      }}
      className={cn(
        'relative flex h-[480px] sm:h-[580px] lg:h-[620px] w-full touch-pan-y cursor-grab select-none items-center justify-center overflow-hidden rounded-3xl transition-colors duration-700 active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D29]',
        stageThemeClass,
        className
      )}
      style={{ perspective: '1500px' }}
    >
      <div className="sr-only" aria-live="polite">
        {`Showing ${activeItem.title} (${activeIndex + 1} of ${total})`}
      </div>

      {/* Subtle ambient background grid */}
      {theme === 'dark' && (
        <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" aria-hidden="true" />
      )}

      {/* Corner label */}
      <div className="absolute top-4 left-5 z-50 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] opacity-75 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#FF4D29]" />
        <span>Drag, scroll, or click orbiting cards</span>
      </div>
      <div className="absolute top-4 right-5 z-50 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-mono font-semibold border border-white/15 pointer-events-none">
        {activeIndex + 1} / {total}
      </div>

      {/* 3D Orbital Stage */}
      <motion.div
        className="relative flex h-full w-full items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          rotateX: shouldReduceMotion ? 0 : stageRotateX,
          rotateY: shouldReduceMotion ? 0 : stageRotateY,
        }}
      >
        {items.map((item, idx) => {
          const offset = (idx - activeIndex + total) % total;
          const isHero = offset === 0;
          const slot = getOrbitalSlot(offset, total);

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => {
                if (didDragRef.current) return;
                if (isHero) stepBy(1);
                else selectIndex(idx);
              }}
              aria-label={isHero ? `${item.title} (active, click to advance)` : `Focus ${item.title}`}
              aria-current={isHero ? 'true' : undefined}
              initial={false}
              animate={
                shouldReduceMotion
                  ? {
                      x: `${slot.xPct}%`,
                      y: `${slot.yPct}%`,
                      scale: slot.scale,
                      opacity: isHero ? 1 : slot.opacity * 0.85,
                    }
                  : {
                      x: `${slot.xPct}%`,
                      y: `${slot.yPct}%`,
                      z: slot.zPx,
                      scale: slot.scale,
                      rotateX: slot.rotateX,
                      rotateY: slot.rotateY,
                      rotateZ: slot.rotateZ,
                      opacity: slot.opacity,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.25 }
                  : {
                      x: ORBITAL_SPRING,
                      y: ORBITAL_SPRING,
                      z: ORBITAL_SPRING,
                      scale: ORBITAL_SPRING,
                      rotateX: ORBITAL_SPRING,
                      rotateY: ORBITAL_SPRING,
                      rotateZ: ORBITAL_SPRING,
                      opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              whileHover={
                !isHero && !shouldReduceMotion
                  ? {
                      scale: slot.scale * 1.1,
                      opacity: 1,
                      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                    }
                  : undefined
              }
              style={{
                zIndex: slot.zIndex,
                filter: !shouldReduceMotion && slot.blur > 0 ? `blur(${slot.blur}px)` : undefined,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
              className={cn(
                'group absolute aspect-[4/5] w-[205px] sm:w-[255px] md:w-[280px] cursor-pointer overflow-hidden rounded-2xl border border-white/15 text-left shadow-[0_26px_70px_-14px_rgba(0,0,0,0.8)] transition-shadow duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D29]',
                isHero && 'ring-1 ring-[#FF4D29]/50'
              )}
            >
              <motion.div
                className="h-full w-full"
                animate={
                  shouldReduceMotion || isHero
                    ? { y: 0 }
                    : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                }
                transition={
                  shouldReduceMotion || isHero
                    ? { duration: 0.35, ease: 'easeOut' }
                    : { duration: 5 + (idx % 3) * 0.9, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {item.renderContent ? (
                  item.renderContent()
                ) : (
                  <img
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                )}
              </motion.div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
