import React, { useState, useEffect } from 'react';
import { Cpu, Bot, Briefcase, Camera, Music2, HeartHandshake, Trophy } from 'lucide-react';
import { getCampusLabel } from '../../data/config';

const CLUB_ICON_MAP = {
  'Tech Club': Cpu,
  'Robotics Club': Bot,
  'Business Club': Briefcase,
  'Content Club': Camera,
  'Cultural Club': Music2,
  'Social Welfare Club': HeartHandshake,
  'Sports Club': Trophy,
};

// Sleek expanding horizontal accordion selector (@minhxthanh/interactive-selector inspired)
// Displays all 7 official PWIOI clubs with real club photography.
export default function InteractiveSelector({ clubs = [] }) {
  const items = clubs.slice(0, 7);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState([]);

  useEffect(() => {
    setActiveIndex(0);
    setRevealed([]);
    const timers = items.map((_, i) =>
      window.setTimeout(() => {
        setRevealed((prev) => (prev.includes(i) ? prev : [...prev, i]));
      }, 95 * i)
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [items.length]);

  if (!items.length) return null;

  return (
    <div className="w-full">
      {/* Desktop / Tablet Expanding Horizontal Accordion */}
      <div className="hidden md:flex w-full h-[430px] lg:h-[470px] items-stretch overflow-hidden rounded-3xl border border-[#E4E2DA] shadow-2xl bg-[#0E1116]">
        {items.map((club, index) => {
          const isActive = activeIndex === index;
          const Icon = CLUB_ICON_MAP[club.name] || Cpu;
          const bgImage = club.image || '/images/clubs/real/tech-1.jpg';
          const isVisible = revealed.includes(index);

          return (
            <button
              key={club.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-expanded={isActive}
              aria-label={`Expand ${club.name}`}
              style={{
                flex: isActive ? '7 1 0%' : '1 1 0%',
                minWidth: '64px',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-28px)',
                transition:
                  'flex 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, transform 0.45s ease, border-color 0.3s ease',
              }}
              className={`relative h-full overflow-hidden text-left cursor-pointer border-r last:border-r-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D29] ${
                isActive ? 'border-white/40 z-10' : 'border-white/10 z-0'
              }`}
            >
              {/* Real Club Photo */}
              <img
                src={bgImage}
                alt={club.name}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                  isActive ? 'scale-100 opacity-95' : 'scale-125 opacity-50 grayscale'
                }`}
              />

              {/* Rich Bottom Readability Scrim */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? 'bg-gradient-to-t from-[#0E1116] via-[#0E1116]/35 to-transparent opacity-100'
                    : 'bg-[#0E1116]/55 opacity-100'
                }`}
              />

              {/* Top Active Badge */}
              <div
                className={`absolute top-5 left-5 right-5 flex items-center justify-between transition-all duration-500 ${
                  isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                <span className="px-3 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white">
                  {club.campus === 'all' ? 'All 4 Campuses' : getCampusLabel(club.campus)} ·{' '}
                  {club.category}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D29] text-white text-[11px] font-mono font-bold">
                  <Trophy className="w-3 h-3" />
                  {club.semesterPoints} pts
                </span>
              </div>

              {/* Bottom Icon Circle + Animated Club Name & Details */}
              <div className="absolute left-0 right-0 bottom-5 px-4 flex items-end gap-3.5">
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border backdrop-blur-md transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#FF4D29] border-[#FF4D29] text-white shadow-lg shadow-[#FF4D29]/30'
                      : 'bg-[#0E1116]/80 border-white/25 text-white/90'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>

                <div
                  className={`min-w-0 text-white transition-all duration-500 ${
                    isActive
                      ? 'opacity-100 translate-x-0 max-w-lg'
                      : 'opacity-0 translate-x-6 max-w-0 overflow-hidden pointer-events-none'
                  }`}
                >
                  <h3 className="font-display font-bold text-2xl lg:text-3xl tracking-tight leading-tight whitespace-nowrap">
                    {club.name}
                  </h3>
                  <p className="text-sm text-white/85 mt-1 line-clamp-2 leading-relaxed">
                    {club.description}
                  </p>
                  <p className="text-xs font-mono text-white/70 mt-2 whitespace-nowrap">
                    Active across PWIOI · {club.members} members
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile Clean Expandable Stack */}
      <div className="md:hidden space-y-3">
        {items.map((club, index) => {
          const isActive = activeIndex === index;
          const Icon = CLUB_ICON_MAP[club.name] || Cpu;
          const bgImage = club.image || '/images/clubs/real/tech-1.jpg';
          return (
            <button
              key={club.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative w-full overflow-hidden rounded-2xl border text-left transition-all duration-500 cursor-pointer ${
                isActive ? 'h-64 border-[#0E1116] shadow-xl' : 'h-20 border-[#E4E2DA]'
              }`}
            >
              <img
                src={bgImage}
                alt={club.name}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                  isActive ? 'opacity-90' : 'opacity-50 grayscale'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/55 to-transparent" />
              <div className="relative z-10 h-full p-4 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-[#FF4D29]' : 'bg-white/15'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base truncate">{club.name}</h3>
                      <p className="text-[11px] font-mono text-white/70 truncate">
                        {club.category}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#FF7A5C] shrink-0">
                    {club.semesterPoints} pts
                  </span>
                </div>
                {isActive && (
                  <div>
                    <p className="text-xs text-white/85 leading-relaxed mb-1.5">
                      {club.description}
                    </p>
                    <p className="text-[11px] font-mono text-white/65">
                      {club.members} active members across campuses
                    </p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
