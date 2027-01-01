import React from 'react';
import { MapPin, Globe2, Building2, Sparkles, Compass, Landmark } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import LimelightNav from './ui/LimelightNav';

const CAMPUS_ICONS = {
  all: Globe2,
  bengaluru: Sparkles,
  noida: Building2,
  pune: Compass,
  lucknow: Landmark,
};

export default function CampusSwitcher({ activeCampus, onChangeCampus }) {
  const items = SITE_CONFIG.campusStates.map((campus) => ({
    id: campus.slug,
    label: campus.shortLabel,
    icon: CAMPUS_ICONS[campus.slug] || MapPin,
    onClick: () => onChangeCampus(campus.slug),
  }));

  const activeIndex = Math.max(
    0,
    SITE_CONFIG.campusStates.findIndex((c) => c.slug === activeCampus)
  );

  return (
    <div className="sticky top-16 sm:top-18 z-40 bg-[#07080B]/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <div className="hidden md:flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-white/60 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-[#FDE047]" />
          <span>Active Campus</span>
        </div>

        <div className="w-full md:w-auto overflow-x-auto no-scrollbar flex justify-start md:justify-center">
          <LimelightNav
            items={items}
            activeIndex={activeIndex}
            onTabChange={(idx) => {
              const target = SITE_CONFIG.campusStates[idx];
              if (target) onChangeCampus(target.slug);
            }}
          />
        </div>

        <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-white/60 shrink-0">
          <span className="inline-block w-2 h-2 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
          <span>Synced across all views</span>
        </div>
      </div>
    </div>
  );
}
