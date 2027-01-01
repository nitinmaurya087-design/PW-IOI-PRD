import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

// Persistent 4-Campus Switcher (PRD Section 4.2 & 6.3)
// Exact 5 states: All | Bengaluru | Noida | Pune | Lucknow
// Touch target >= 44x44px, < 400ms feedback with layoutId transition
export default function CampusSwitcher({ activeCampus, onChangeCampus, compact = false }) {
  return (
    <div
      className={`sticky ${
        compact ? 'top-16 sm:top-18' : 'top-16 sm:top-18'
      } z-40 bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#E4E2DA]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <div className="hidden md:flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#5F6672] shrink-0">
          <MapPin className="w-3.5 h-3.5 text-[#FF4D29]" />
          <span>Active Campus</span>
        </div>

        <div
          role="tablist"
          aria-label="Filter entire site by campus"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full md:w-auto py-0.5"
        >
          {SITE_CONFIG.campusStates.map((campus) => {
            const isActive = activeCampus === campus.slug;
            return (
              <button
                key={campus.slug}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onChangeCampus(campus.slug)}
                className={`relative px-2.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer min-h-[44px] flex items-center justify-center shrink-0 ${
                  isActive ? 'text-white' : 'text-[#4A515E] hover:text-[#0E1116] hover:bg-[#F2F1EC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="campus-switcher-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-[#0E1116] shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D29]" aria-hidden="true" />
                  )}
                  {campus.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#5F6672] shrink-0">
          <span className="inline-block w-2 h-2 rounded-full bg-[#0F8A5F]" aria-hidden="true" />
          <span>Synced across all views</span>
        </div>
      </div>
    </div>
  );
}
