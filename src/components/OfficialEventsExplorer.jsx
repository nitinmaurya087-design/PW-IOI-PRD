import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowUpRight, RotateCcw, ArrowUpDown, Info } from 'lucide-react';
import {
  OFFICIAL_EVENTS_2026,
  DEMO_UPCOMING_EVENTS,
  OFFICIAL_EVENT_CATEGORIES,
  OFFICIAL_URLS,
} from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';
import EventDetailModal from './EventDetailModal';
import TiltedGridHero from './ui/TiltedGridHero';

export default function OfficialEventsExplorer({ activeCampus = 'all', onResetCampus }) {
  const [statusTab, setStatusTab] = useState('past'); // 'upcoming' | 'past'
  const [showDemoUpcoming, setShowDemoUpcoming] = useState(true);
  const [category, setCategory] = useState('All Categories');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'
  const [selectedEvent, setSelectedEvent] = useState(null);

  const sourceList = useMemo(() => {
    if (statusTab === 'past') return OFFICIAL_EVENTS_2026;
    return showDemoUpcoming ? DEMO_UPCOMING_EVENTS : [];
  }, [statusTab, showDemoUpcoming]);

  const filtered = useMemo(() => {
    return sourceList
      .filter((evt) => {
        if (activeCampus !== 'all' && evt.campus !== activeCampus && evt.campus !== 'all') {
          return false;
        }
        if (category !== 'All Categories' && evt.category !== category) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const diff = new Date(a.date).getTime() - new Date(b.date).getTime();
        return sortOrder === 'newest' ? -diff : diff;
      });
  }, [sourceList, activeCampus, category, sortOrder]);

  const clearFilters = () => {
    setCategory('All Categories');
    setSortOrder('newest');
    if (onResetCampus) onResetCampus();
  };

  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7] border-t border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#714B67] font-semibold mb-2">
              Verified Event Archive (March–May 2026)
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-6xl text-[#714B67] leading-[1.02]">
              Official Events Directory{' '}
              <span className="text-[#017E84]">({OFFICIAL_EVENTS_2026.length})</span>
            </h2>
            <p className="text-sm text-[#5F6672] mt-2 max-w-2xl">
              Click any event card to open full venue, description, related club, and campus
              moments. All 2026 records are accurately categorized under{' '}
              <strong>Past Events</strong> as of January 2027.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-[#0E1116] border border-white/15 shadow-lg self-start lg:self-auto">
            {[
              { id: 'upcoming', label: 'Upcoming Events' },
              { id: 'past', label: `Past Events (${OFFICIAL_EVENTS_2026.length} Official)` },
            ].map((item) => {
              const active = statusTab === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setStatusTab(item.id)}
                  className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer min-h-[42px] transition-colors ${
                    active ? 'text-[#07080B]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="official-status-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#FDE047] shadow-[0_0_20px_rgba(253,224,71,0.32)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Upcoming Notice */}
        {statusTab === 'upcoming' && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-amber-900">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>No upcoming official events have been published here yet.</strong>{' '}
                {showDemoUpcoming
                  ? 'Showing clearly labeled Demo preview events below.'
                  : 'Toggle below to preview the Upcoming UI with Demo events.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowDemoUpcoming((prev) => !prev)}
              className="px-3.5 py-2 rounded-full bg-white border border-amber-300 text-xs font-semibold hover:bg-amber-100 cursor-pointer shrink-0 min-h-[38px]"
            >
              {showDemoUpcoming ? 'Hide demo events' : 'Show demo preview'}
            </button>
          </div>
        )}

        {/* Filters Row — Dark Animated Category Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1.5">
            {OFFICIAL_EVENT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  onClick={() => setCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border cursor-pointer min-h-[40px] shadow-md transition-colors ${
                    active
                      ? 'bg-[#07080B] text-[#FDE047] border-[#FDE047] shadow-[0_6px_22px_rgba(253,224,71,0.28)]'
                      : 'bg-[#0E1116] text-white/90 border-white/15 hover:border-[#2DD4BF]/70 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="official-cat-glow"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full ring-2 ring-[#FDE047]/40 pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E1116] border border-white/15 text-xs font-mono text-white hover:border-[#FDE047]/60 cursor-pointer min-h-[40px] shadow-md"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#FDE047]" />
              <span>{sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}</span>
            </motion.button>
            {(activeCampus !== 'all' || category !== 'All Categories') && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#0E1116] text-white text-xs font-semibold cursor-pointer min-h-[38px]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Note on 5th official category */}
        <p className="text-[11px] font-mono text-[#5F6672]">
          Note: pwioi.club/events reports 5 event categories; 4 exact labels verified publicly
          (Club Event, Seminar, Activity, Workshop). Source:{' '}
          <a href={OFFICIAL_URLS.events} target="_blank" rel="noreferrer" className="underline text-[#017E84]">
            pwioi.club/events
          </a>
        </p>

        {/* Curved 3D Cylinder TiltedGridHero Showcase + Interactive Event Pills */}
        {filtered.length > 0 ? (
          <div className="space-y-6">
            <TiltedGridHero
              images={filtered.map((evt) => ({
                src: evt.image,
                alt: evt.title,
                event: evt,
              }))}
              speed={4.5}
              tileHeight={34}
              aspectRatio={16 / 10}
              gap={7}
              axis={54}
              curve={78}
              fade={10}
              onSelectImage={(img) => {
                if (img?.event) setSelectedEvent(img.event);
              }}
              className="w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-3xl border border-[#0E1116]/15 bg-[#07080B] shadow-2xl"
            >
              <div className="relative z-10 flex h-full flex-col items-center justify-between py-10 px-6 text-center pointer-events-none">
                <div>
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FDE047]">
                    {statusTab === 'past' ? 'Verified 2026 Reel' : 'Demo Preview Reel'}
                  </span>
                  <h3 className="font-hand font-bold text-4xl sm:text-5xl text-white mt-3 drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
                    Every moment, brought into focus.
                  </h3>
                </div>
                <p className="max-w-md text-xs sm:text-sm text-white/80 bg-[#07080B]/65 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
                  Click any curving frame or select an event below to open its full venue, club,
                  and description details.
                </p>
              </div>
            </TiltedGridHero>

            {/* Quick Clickable Index Row so every filtered event is 1-tap accessible */}
            <div className="flex flex-wrap items-center gap-2">
              {filtered.map((evt) => (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setSelectedEvent(evt)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E4E2DA] hover:border-[#714B67] hover:shadow-md transition-all text-xs font-medium text-[#0E1116] cursor-pointer min-h-[40px]"
                >
                  <span className="font-semibold">{evt.title}</span>
                  <span className="text-[10px] font-mono text-[#5F6672]">{evt.displayDate}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#714B67]" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-12 text-center">
            <p className="font-display font-semibold text-lg text-[#0E1116]">
              {statusTab === 'upcoming'
                ? 'No upcoming official events have been published here yet.'
                : 'No official past events match this campus and category filter.'}
            </p>
            {(activeCampus !== 'all' || category !== 'All Categories') && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-sm font-semibold cursor-pointer min-h-[42px]"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      <EventDetailModal item={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </section>
  );
}
