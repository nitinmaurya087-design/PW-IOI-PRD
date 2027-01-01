import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, ArrowUpRight, RotateCcw, ArrowUpDown, Info } from 'lucide-react';
import {
  OFFICIAL_EVENTS_2026,
  DEMO_UPCOMING_EVENTS,
  OFFICIAL_EVENT_CATEGORIES,
  OFFICIAL_URLS,
} from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';
import EventDetailModal from './EventDetailModal';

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

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setStatusTab('upcoming')}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer min-h-[42px] transition-colors ${
                statusTab === 'upcoming'
                  ? 'bg-[#0E1116] text-white border-[#0E1116]'
                  : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
              }`}
            >
              Upcoming Events
            </button>
            <button
              type="button"
              onClick={() => setStatusTab('past')}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer min-h-[42px] transition-colors ${
                statusTab === 'past'
                  ? 'bg-[#714B67] text-white border-[#714B67]'
                  : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#714B67]'
              }`}
            >
              Past Events ({OFFICIAL_EVENTS_2026.length} Official)
            </button>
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

        {/* Filters Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {OFFICIAL_EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer min-h-[38px] transition-colors ${
                  category === cat
                    ? 'bg-[#FF4D29] text-white border-[#FF4D29]'
                    : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E4E2DA] text-xs font-mono text-[#0E1116] hover:border-[#0E1116] cursor-pointer min-h-[38px]"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>{sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}</span>
            </button>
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

        {/* Editorial Bento Grid (matching reference model: first card featured wide) */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((evt, idx) => {
              const isFeatured = idx === 0;
              return (
                <article
                  key={evt.id}
                  onClick={() => setSelectedEvent(evt)}
                  className={`group bg-white rounded-3xl overflow-hidden border border-[#E4E2DA] hover:border-[#714B67]/50 hover:shadow-xl transition-all cursor-pointer flex flex-col ${
                    isFeatured ? 'md:col-span-2 lg:flex-row' : ''
                  }`}
                >
                  <div
                    className={`relative bg-[#1D222D] overflow-hidden shrink-0 ${
                      isFeatured
                        ? 'aspect-[16/10] lg:w-[52%] lg:aspect-auto min-h-[240px]'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={evt.image}
                      alt={evt.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#0E1116]/80 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider">
                      {evt.category}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <DataStatusBadge status={evt.dataStatus} />
                        <span className="text-[11px] font-mono text-[#5F6672] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {evt.displayDate}
                        </span>
                      </div>
                      <h3
                        className={`font-display font-bold text-[#0E1116] group-hover:text-[#714B67] transition-colors leading-snug ${
                          isFeatured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {evt.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5F6672] mt-2 leading-relaxed line-clamp-3">
                        {evt.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E4E2DA] flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#4A515E] flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#017E84] shrink-0" />
                        <span className="truncate">{evt.location || evt.campusDisplay}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0E1116] group-hover:text-[#FF4D29] shrink-0">
                        <span>View details</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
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
