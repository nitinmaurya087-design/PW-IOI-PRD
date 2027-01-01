import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, CheckCircle2, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';
import { getCampusLabel } from '../data/config';
import CardFanCarousel from './ui/CardFanCarousel';
import Tilt3DCard from './ui/Tilt3DCard';
import ShinyButton from './ui/ShinyButton';

function parseDateParts(displayDate = '') {
  const first = displayDate.split('·')[0].trim();
  const parts = first.split(' ');
  return {
    day: parts[0] || '--',
    month: (parts[1] || 'TBD').toUpperCase(),
    year: parts[2] || '2027',
  };
}

export default function EventsSection({
  events,
  activeCampus,
  onResetCampus,
  onOpenGalleryForEvent,
  middleSlot = null,
}) {
  const [tab, setTab] = useState('upcoming'); // 'upcoming' | 'past'
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [rsvpedIds, setRsvpedIds] = useState(() => new Set());
  const [toast, setToast] = useState(null);

  const filteredEvents = useMemo(() => {
    const base = events.filter((e) => {
      if (e.status !== tab) return false;
      if (activeCampus !== 'all' && e.campus !== activeCampus) return false;
      if (selectedCategory !== 'All Categories' && e.category !== selectedCategory) return false;
      return true;
    });

    // PRD Section 4.3: Upcoming sorted soonest-first; Past sorted newest-first
    return base.sort((a, b) =>
      tab === 'upcoming'
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [events, tab, activeCampus, selectedCategory]);

  const handleRsvp = (evt) => {
    setRsvpedIds((prev) => {
      const next = new Set(prev);
      next.add(evt.id);
      return next;
    });
    setToast(`Spot reserved for ${evt.title} (${getCampusLabel(evt.campus)}).`);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <section id="events" className="py-16 sm:py-24 bg-[#F2F1EC] border-y border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold mb-3">
              03 / Events &amp; Cross-Campus Feed
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-6xl text-[#EAB308] leading-[1.02] drop-shadow-[0_4px_14px_rgba(234,179,8,0.28)]">
              {activeCampus === 'all'
                ? "What's happening."
                : `${getCampusLabel(activeCampus)} events.`}
            </h2>
          </div>

          {/* Upcoming / Past Segmented Tabs — Dark Animated Track */}
          <div className="inline-flex p-1.5 rounded-full bg-[#0E1116] border border-white/15 shadow-lg self-start lg:self-auto">
            {[
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'past', label: 'Past Recaps' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setTab(item.id)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer min-h-[44px] ${
                    active ? 'text-[#07080B]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="events-tab-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#FDE047] shadow-[0_0_20px_rgba(253,224,71,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Pills — Dark Animated Buttons */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-8">
          <Filter className="w-4 h-4 text-[#714B67] shrink-0 mr-1" aria-hidden="true" />
          {EVENT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer min-h-[42px] border shadow-md transition-colors ${
                  active
                    ? 'bg-[#07080B] text-[#FDE047] border-[#FDE047] shadow-[0_6px_22px_rgba(253,224,71,0.28)]'
                    : 'bg-[#0E1116] text-white/90 border-white/15 hover:border-[#FF4D29]/70 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="events-cat-glow"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full ring-2 ring-[#FDE047]/40 pointer-events-none"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive GSAP Card Fan Carousel */}
        {filteredEvents.length > 0 && (
          <CardFanCarousel
            events={filteredEvents}
            onSelectEvent={(evt) => {
              if (evt.status === 'upcoming') {
                handleRsvp(evt);
              } else {
                onOpenGalleryForEvent(evt.campus);
              }
            }}
          />
        )}
      </div>

      {/* Optional Middle Showcase (e.g. Official Events Directory + 3D TiltedGridHero Reel) */}
      {middleSlot}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Events Editorial Ticket List or PRD-Compliant Empty State */}
        <AnimatePresence mode="wait">
          {filteredEvents.length > 0 ? (
            <motion.div
              key={`${tab}-${activeCampus}-${selectedCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {filteredEvents.map((evt, idx) => {
                const isRsvped = rsvpedIds.has(evt.id);
                const dateParts = parseDateParts(evt.displayDate);
                return (
                  <Tilt3DCard
                    key={evt.id}
                    as="article"
                    maxTilt={2.5}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                    className="group bg-white rounded-3xl border border-[#E4E2DA] overflow-hidden hover:border-[#0E1116]/40 hover:shadow-2xl transition-shadow duration-300"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                      {/* Date Ticket Stub */}
                      <div className="md:col-span-2 bg-[#0E1116] text-white p-5 sm:p-6 flex md:flex-col items-center md:justify-center justify-between gap-2 relative overflow-hidden">
                        <div className="text-center">
                          <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF4D29] font-semibold">
                            {dateParts.month}
                          </span>
                          <span className="block font-display font-bold text-4xl sm:text-5xl leading-none mt-1">
                            {dateParts.day}
                          </span>
                          <span className="block text-[11px] font-mono text-white/55 mt-1">
                            {dateParts.year}
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white/90">
                          {getCampusLabel(evt.campus)}
                        </span>
                      </div>

                      {/* Cover Image */}
                      <div className="md:col-span-4 relative aspect-[16/10] md:aspect-auto md:min-h-[210px] overflow-hidden bg-[#161A22]">
                        <img
                          src={evt.coverImage}
                          alt={evt.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/45 via-transparent to-transparent" />
                        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#0E1116] text-[11px] font-semibold shadow-sm">
                            {evt.category}
                          </span>
                          {evt.isNew && (
                            <span className="px-2.5 py-1 rounded-full bg-[#0F8A5F] text-white text-[11px] font-semibold flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Published
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Content + Action */}
                      <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5F6672] mb-2">
                            <span className="flex items-center gap-1.5 text-[#FF4D29] font-medium">
                              <Calendar className="w-3.5 h-3.5" />
                              {evt.displayDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              {evt.attendees} {evt.status === 'upcoming' ? 'going' : 'attended'}
                            </span>
                          </div>

                          <h3 className="font-hand font-bold text-2xl sm:text-3xl text-[#0E1116] leading-tight mb-2 group-hover:text-[#FF4D29] transition-colors">
                            {evt.title}
                          </h3>

                          <p className="text-sm text-[#5F6672] leading-relaxed">{evt.summary}</p>
                        </div>

                        <div className="pt-4 border-t border-dashed border-[#E4E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="text-xs text-[#4A515E] min-w-0">
                            <span className="font-semibold text-[#0E1116]">{evt.club}</span>
                            <span className="flex items-center gap-1.5 text-[#5F6672] mt-0.5 truncate">
                              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF4D29]" />
                              <span className="truncate">{evt.venue}</span>
                            </span>
                          </div>

                          {evt.status === 'upcoming' ? (
                            isRsvped ? (
                              <ShinyButton
                                disabled
                                size="sm"
                                fillColor="#0F8A5F"
                                accentColor="#34D399"
                                accentSoftColor="#6EE7B7"
                              >
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>RSVP Confirmed</span>
                              </ShinyButton>
                            ) : (
                              <ShinyButton
                                onClick={() => handleRsvp(evt)}
                                size="sm"
                                ariaLabel={`RSVP Free for ${evt.title}`}
                              >
                                <span>RSVP Free</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                              </ShinyButton>
                            )
                          ) : (
                            <ShinyButton
                              onClick={() => onOpenGalleryForEvent(evt.campus)}
                              size="sm"
                              fillColor="#161A24"
                              accentColor="#2D31FA"
                              accentSoftColor="#818CF8"
                            >
                              <span>View {evt.recapCount || 12} Recap Photos</span>
                              <ArrowRight className="w-4 h-4 shrink-0" />
                            </ShinyButton>
                          )}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </motion.div>
          ) : (
            /* PRD Section 4.3 & 8.2 Friendly Empty State */
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl border border-dashed border-[#C9C6BC] p-10 sm:p-16 text-center max-w-2xl mx-auto"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F2F1EC] text-[#FF4D29] flex items-center justify-center mx-auto mb-5">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#0E1116] mb-2">
                No {tab === 'upcoming' ? 'upcoming' : 'matching'} events in{' '}
                {getCampusLabel(activeCampus)} right now
              </h3>
              <p className="text-sm sm:text-base text-[#5F6672] mb-7 max-w-md mx-auto">
                Check out upcoming sessions across all four campuses or browse past event recaps
                from {getCampusLabel(activeCampus)}.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <ShinyButton
                  onClick={() => {
                    onResetCampus();
                    setSelectedCategory('All Categories');
                  }}
                  size="md"
                  className="w-full sm:w-auto"
                >
                  View all 4 campuses
                </ShinyButton>
                <button
                  type="button"
                  onClick={() => {
                    setTab(tab === 'upcoming' ? 'past' : 'upcoming');
                    setSelectedCategory('All Categories');
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#F2F1EC] text-[#0E1116] font-semibold text-sm hover:bg-[#E4E2DA] transition-colors cursor-pointer min-h-[44px]"
                >
                  Browse {tab === 'upcoming' ? 'past events' : 'upcoming events'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Inline RSVP Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#0E1116] text-white text-sm font-medium shadow-2xl flex items-center gap-2.5 border border-white/15"
          >
            <CheckCircle2 className="w-4 h-4 text-[#0F8A5F] shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
