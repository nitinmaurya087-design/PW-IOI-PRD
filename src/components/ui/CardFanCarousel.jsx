import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Calendar, MapPin } from 'lucide-react';
import { getCampusLabel } from '../../data/config';

const MAX_VISIBLE = 7;
const HALF = 3;

const FAN_POSITIONS = [
  { rot: -21, scale: 0.7756, x: -24, y: 6.2, zIndex: 1 },
  { rot: -14, scale: 0.8498, x: -17, y: 3.4, zIndex: 2 },
  { rot: -7, scale: 0.9346, x: -9, y: 1.1, zIndex: 3 },
  { rot: 0, scale: 1.0, x: 0, y: 0.0, zIndex: 10 },
  { rot: 7, scale: 0.9346, x: 9, y: 1.1, zIndex: 3 },
  { rot: 14, scale: 0.8498, x: 17, y: 3.4, zIndex: 2 },
  { rot: 21, scale: 0.7756, x: 24, y: 6.2, zIndex: 1 },
];

function getResponsiveMultiplier(width) {
  if (width < 480) return 0.28;
  if (width < 640) return 0.42;
  if (width < 768) return 0.58;
  if (width < 1024) return 0.78;
  return 1.0;
}

function getHeightMultiplier(width) {
  let idealPx;
  if (width < 480) idealPx = 22 * 16;
  else if (width < 640) idealPx = 24 * 16;
  else if (width < 768) idealPx = 26 * 16;
  else if (width < 1024) idealPx = 29 * 16;
  else idealPx = 31 * 16;

  const available = window.innerHeight * 0.65;
  if (available >= idealPx) return 1;
  return Math.max(0.55, available / idealPx);
}

function getSlotConfig(totalCards, slot) {
  if (totalCards >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  if (totalCards === 1) {
    return { rot: 0, scale: 1, x: 0, y: 0, zIndex: 10 };
  }
  const center = totalCards >> 1;
  const distance = center > 0 ? (slot - center) / center : 0;
  const absDistance = Math.abs(distance);
  return {
    rot: distance * 16,
    scale: 1.0 - 0.18 * absDistance * absDistance,
    x: distance * 19,
    y: absDistance * absDistance * 4.5,
    zIndex: 10 - Math.abs(slot - center),
  };
}

export default function CardFanCarousel({ events, onSelectEvent }) {
  const containerRef = useRef(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef(null);
  const prevVisible = useRef(new Set());

  const totalCards = events.length;
  const needsPagination = totalCards > 1;
  const [centerIndex, setCenterIndex] = useState(
    totalCards >= MAX_VISIBLE ? HALF : totalCards >> 1
  );

  // Reset centerIndex safely whenever the filtered events list changes
  useEffect(() => {
    prevVisible.current = new Set();
    hasEntered.current = false;
    setCenterIndex(totalCards >= MAX_VISIBLE ? HALF : totalCards >> 1);
  }, [totalCards, events]);

  const getVisibleMap = useCallback(
    (center) => {
      const map = new Map();
      if (totalCards <= MAX_VISIBLE) {
        events.forEach((_, i) => map.set(i, i));
        return map;
      }
      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        map.set((((center + slot - HALF) % totalCards) + totalCards) % totalCards, slot);
      }
      return map;
    },
    [totalCards, events]
  );

  const cycle = useCallback(
    (direction) => {
      if (isAnimating.current || totalCards <= 1) return;
      isAnimating.current = true;
      directionRef.current = direction;
      setCenterIndex((prev) =>
        direction === 'right' ? (prev + 1) % totalCards : (prev - 1 + totalCards) % totalCards
      );
    },
    [totalCards]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(container.querySelectorAll('.fan-card'));
    if (!cardElements.length) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const visibleMap = getVisibleMap(centerIndex);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    const slotCount = totalCards >= MAX_VISIBLE ? MAX_VISIBLE : totalCards;
    const config = (slot) => getSlotConfig(slotCount, slot);

    if (isFirstMount) isAnimating.current = true;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      if (++completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (slot !== undefined) {
        const { x, y, rot, scale, zIndex } = config(slot);
        const target = {
          x: `${x * multiplier}rem`,
          y: `${y * hMult}rem`,
          rotation: rot,
          scale,
          opacity: 1,
          zIndex,
        };

        if (prefersReduced) {
          gsap.set(card, target);
          onCardDone();
        } else if (isFirstMount) {
          gsap.set(card, { x: 0, y: `${8 * hMult}rem`, rotation: 0, scale: 0.55, opacity: 0 });
          gsap.to(card, {
            ...target,
            duration: 1.0,
            ease: 'elastic.out(1.02, 0.8)',
            delay: 0.08 + slot * 0.05,
            onComplete: onCardDone,
          });
        } else if (!wasVisible) {
          const enterX = direction === 'right' ? 32 : -32;
          gsap.set(card, {
            x: `${enterX}rem`,
            y: `${y * hMult}rem`,
            rotation: direction === 'right' ? 24 : -24,
            scale: 0.55,
            opacity: 0,
          });
          gsap.to(card, { ...target, duration: 0.55, ease: 'power2.out', onComplete: onCardDone });
        } else {
          gsap.to(card, { ...target, duration: 0.45, ease: 'power2.out', onComplete: onCardDone });
        }
      } else if (wasVisible) {
        const exitX = direction === 'right' ? -32 : 32;
        gsap.to(card, {
          x: `${exitX}rem`,
          opacity: 0,
          scale: 0.55,
          rotation: direction === 'right' ? -24 : 24,
          duration: 0.35,
          ease: 'power2.in',
          zIndex: 0,
        });
      } else if (isFirstMount) {
        gsap.set(card, { opacity: 0, scale: 0.4, x: 0, y: 0, zIndex: 0 });
      }
    });

    prevVisible.current = new Set(visibleMap.keys());

    // Hover push physics
    const visibleEntries = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot = null;
    let leaveTimer = null;
    const centerSlot = visibleEntries.length >> 1;

    const updateHoverLayout = (hoveredSlot) => {
      if (prefersReduced) return;
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 1.8 * hM;
            targetScale *= 1.07;
          } else {
            const normalized = centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength =
              6 * (1 - Math.abs(normalized) * 0.6) * (1 + 0.2 * Math.max(0, 3 - distance));
            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 2.5 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 2.5 / (distance + 1);
            }
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(el, {
          x: `${targetX}rem`,
          y: `${targetY}rem`,
          rotation: targetRot,
          scale: targetScale,
          duration: 0.45,
          delay,
          ease: 'elastic.out(1, 0.78)',
          overwrite: 'auto',
        });
        gsap.set(el, { zIndex: hoveredSlot === slot ? 20 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      el.addEventListener('mouseenter', handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        activeSlot = null;
        updateHoverLayout(null);
      }, 60);
    };
    container.addEventListener('mouseleave', onMouseLeave);

    const onResize = () => {
      if (!isAnimating.current) updateHoverLayout(activeSlot);
    };
    window.addEventListener('resize', onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) => el.removeEventListener('mouseenter', handler));
      container.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, events]);

  if (!totalCards) return null;

  return (
    <div className="flex flex-col items-center w-full py-2 sm:py-4 overflow-hidden mb-10">
      <div
        ref={containerRef}
        className="fan-layout flex relative justify-center items-center w-full max-w-7xl mx-auto"
      >
        {events.map((evt, index) => (
          <button
            key={evt.id}
            type="button"
            onClick={() => onSelectEvent?.(evt)}
            className="fan-card group text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FF4D29]"
            aria-label={`View event: ${evt.title}`}
          >
            <img
              src={evt.coverImage}
              loading="lazy"
              alt={evt.title}
              className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/30 to-transparent" />

            <div className="relative z-10 h-full p-4 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#0E1116]/80 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider">
                  {getCampusLabel(evt.campus)}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FF4D29] text-white text-[10px] font-semibold">
                  {evt.category}
                </span>
              </div>

              <div>
                <p className="flex items-center gap-1 text-[10px] font-mono text-white/80 mb-1">
                  <Calendar className="w-3 h-3 text-[#FF4D29]" />
                  <span>{evt.displayDate.split('·')[0].trim()}</span>
                </p>
                <h3 className="font-display font-bold text-base sm:text-lg leading-snug text-white line-clamp-2">
                  {evt.title}
                </h3>
                <p className="flex items-center gap-1 text-[11px] text-white/70 mt-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{evt.club}</span>
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Controls: Prev / Counter / Next (PRD-compliant, >= 44x44px!) */}
      {needsPagination && (
        <div className="flex items-center justify-center gap-4 mt-4 sm:mt-6 z-30">
          <button
            type="button"
            onClick={() => cycle('left')}
            aria-label="Previous featured event"
            className="w-11 h-11 rounded-full bg-white border border-[#E4E2DA] text-[#0E1116] hover:bg-[#0E1116] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="px-4 py-1.5 rounded-full bg-white border border-[#E4E2DA] font-mono text-xs font-semibold text-[#0E1116]">
            {centerIndex + 1} / {totalCards}
          </span>
          <button
            type="button"
            onClick={() => cycle('right')}
            aria-label="Next featured event"
            className="w-11 h-11 rounded-full bg-white border border-[#E4E2DA] text-[#0E1116] hover:bg-[#0E1116] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
