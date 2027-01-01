import React, { useLayoutEffect, useRef, useState } from 'react';

/**
 * Adaptive navigation bar with a sliding glowing "limelight" beam over the active item.
 * Adapted cleanly for Vite React JS with support for icon + text labels.
 */
export default function LimelightNav({
  items = [],
  activeIndex = 0,
  onTabChange,
  className = '',
}) {
  const [isReady, setIsReady] = useState(false);
  const itemRefs = useRef([]);
  const limelightRef = useRef(null);

  useLayoutEffect(() => {
    if (items.length === 0) return;

    const limelight = limelightRef.current;
    const activeEl = itemRefs.current[activeIndex];

    if (limelight && activeEl) {
      const newLeft =
        activeEl.offsetLeft + activeEl.offsetWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;

      if (!isReady) {
        const timer = setTimeout(() => setIsReady(true), 50);
        return () => clearTimeout(timer);
      }
    }
  }, [activeIndex, isReady, items]);

  if (items.length === 0) return null;

  return (
    <nav
      role="tablist"
      aria-label="Filter entire site by campus"
      className={`relative inline-flex items-center h-14 rounded-2xl bg-[#11131A] text-white border border-white/15 px-1.5 overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.45)] ${className}`}
    >
      {items.map((item, index) => {
        const active = activeIndex === index;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => {
              onTabChange?.(index);
              item.onClick?.();
            }}
            className={`relative z-20 flex h-full cursor-pointer items-center justify-center gap-1.5 px-3 sm:px-5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-opacity duration-200 ${
              active ? 'text-[#FDE047] opacity-100' : 'text-white/75 opacity-60 hover:opacity-95'
            }`}
          >
            {Icon && <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
            <span>{item.label}</span>
          </button>
        );
      })}

      {/* Sliding Glowing Limelight Spotlight Beam */}
      <div
        ref={limelightRef}
        className={`absolute top-0 z-10 w-12 h-[4px] rounded-full bg-[#FDE047] shadow-[0_0_18px_#FDE047,0_12px_28px_rgba(253,224,71,0.55)] pointer-events-none ${
          isReady ? 'transition-[left] duration-300 ease-out' : ''
        }`}
        style={{ left: '-999px' }}
      >
        <div
          className="absolute left-[-40%] top-[4px] w-[180%] h-12 bg-gradient-to-b from-[#FDE047]/35 via-[#FDE047]/10 to-transparent pointer-events-none"
          style={{ clipPath: 'polygon(12% 100%, 30% 0, 70% 0, 88% 100%)' }}
        />
      </div>
    </nav>
  );
}
