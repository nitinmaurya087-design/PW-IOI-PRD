import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react';
import {
  CORE_CAMPUSES,
  UNIFIED_FEED_CATEGORIES,
  UNIFIED_FEED_ITEMS,
} from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';
import EventDetailModal from './EventDetailModal';
import ImageStreamHero from './ui/ImageStreamHero';

// Photos moved from removed cards + authentic local PWIOI campus & club photos for the 3D corridor
const STREAM_IMAGES = [
  { src: '/images/events/real/bengaluru-4.jpg', alt: 'PWIOI Bengaluru student achievement highlight' },
  { src: '/images/events/real/bengaluru-2.jpg', alt: 'PWIOI Student Samvaad discussion' },
  { src: '/images/clubs/real/cultural-1.jpg', alt: 'PWIOI IOI Utsav celebration' },
  { src: '/images/clubs/real/sports-1.jpg', alt: 'PWIOI Cricket and Football event' },
  { src: '/images/clubs/real/cultural-2.jpg', alt: 'PWIOI Movie Evening gathering' },
  { src: '/images/events/real/pune-1.jpg', alt: 'PWIOI GARUDA 1.0 workshop' },
  { src: '/images/events/real/bengaluru-1.jpg', alt: 'PWIOI Bengaluru campus moment' },
  { src: '/images/clubs/real/tech-1.jpg', alt: 'PWIOI Tech Club build sprint' },
  { src: '/images/events/real/noida-1.jpg', alt: 'PWIOI Noida campus event' },
  { src: '/images/clubs/real/robotics-1.jpg', alt: 'PWIOI Robotics Club hardware lab' },
  { src: '/images/clubs/real/business-1.jpg', alt: 'PWIOI Business Club pitch session' },
  { src: '/images/events/real/lucknow-1.jpg', alt: 'PWIOI Lucknow campus workshop' },
];

export default function CommunityFeedSection({
  activeCampus = 'all',
  onChangeCampus,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    return UNIFIED_FEED_ITEMS.filter((item) => {
      if (activeCampus !== 'all' && item.campus !== activeCampus && item.campus !== 'all') {
        return false;
      }
      if (selectedCategory !== 'All Categories' && item.category !== selectedCategory) {
        return false;
      }
      return true;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [activeCampus, selectedCategory]);

  const visibleItems = showAll ? filteredItems : filteredItems.slice(0, 7);

  const handleClearFilters = () => {
    setSelectedCategory('All Categories');
    if (onChangeCampus) onChangeCampus('all');
  };

  return (
    <section
      id="community-feed"
      className="bg-[#F2F1EC] border-t border-[#E4E2DA] overflow-hidden"
    >
      {/* Dramatic 3D Perspective Dual-Rail Image Stream Hero Banner */}
      <ImageStreamHero
        images={STREAM_IMAGES}
        cards={9}
        speed={20}
        axis={56}
        className="w-full h-[500px] sm:h-[580px] lg:h-[640px] bg-[#0B0D12] border-b border-white/10"
      >
        {/* Subtle dark scrim so foreground headline pops cleanly over the moving 3D corridor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/80 via-[#0B0D12]/25 to-[#0B0D12]/90"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 sm:py-16 px-5 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FDE047] font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unified Campus Community Feed</span>
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-7xl lg:text-[5.25rem] text-white leading-[0.98] drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)]">
              Across all four campuses.
            </h2>
          </div>

          <p className="max-w-xl text-sm sm:text-base text-white/85 bg-[#0B0D12]/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 leading-relaxed">
            Explore verified PWIOI workshops, seminars, club events, student activities, and
            outcomes from Bengaluru, Noida, Pune, and Lucknow — every card shows its source.
          </p>
        </div>
      </ImageStreamHero>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
        {/* Filter Controls Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeCampus && onChangeCampus('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] border ${
                activeCampus === 'all'
                  ? 'bg-[#0E1116] text-white border-[#0E1116]'
                  : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
              }`}
            >
              All Campuses
            </button>
            {CORE_CAMPUSES.map((c) => {
              const active = activeCampus === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => onChangeCampus && onChangeCampus(c.slug)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] border ${
                    active
                      ? 'bg-[#714B67] text-white border-[#714B67]'
                      : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#714B67]'
                  }`}
                >
                  {c.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {(activeCampus !== 'all' || selectedCategory !== 'All Categories') && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E4E2DA] hover:border-[#0E1116] text-xs font-semibold text-[#0E1116] transition-colors cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear filters</span>
              </button>
            )}
            <span className="px-3.5 py-2 rounded-full bg-white border border-[#E4E2DA] text-xs font-mono text-[#5F6672]">
              {filteredItems.length} item{filteredItems.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-10">
          {UNIFIED_FEED_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer min-h-[38px] border ${
                  active
                    ? 'bg-[#FF4D29] text-white border-[#FF4D29]'
                    : 'bg-white/80 text-[#5F6672] border-[#E4E2DA] hover:border-[#0E1116] hover:text-[#0E1116]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento Feed Grid */}
        {visibleItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visibleItems.map((item, idx) => {
                const isFeatured = idx === 0;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0.92, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                    className={`group bg-white rounded-3xl overflow-hidden border border-[#E4E2DA] hover:border-[#714B67]/40 hover:shadow-xl transition-all flex flex-col ${
                      isFeatured ? 'md:col-span-2 lg:flex-row' : ''
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#1D222D] shrink-0 ${
                        isFeatured ? 'aspect-[16/10] lg:w-[52%] lg:aspect-auto min-h-[240px]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-[#0E1116]/80 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <DataStatusBadge status={item.dataStatus} />
                          <span className="text-[11px] font-mono text-[#5F6672] flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.displayDate}
                          </span>
                        </div>
                        <h3
                          className={`font-display font-bold text-[#0E1116] leading-snug group-hover:text-[#714B67] transition-colors ${
                            isFeatured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#5F6672] leading-relaxed mt-2 line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#E4E2DA] flex items-center justify-between gap-3">
                        <span className="text-xs font-mono text-[#4A515E] flex items-center gap-1 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#017E84] shrink-0" />
                          <span className="truncate">{item.campusDisplay}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0E1116] hover:text-[#FF4D29] transition-colors cursor-pointer shrink-0 min-h-[36px]"
                        >
                          <span>View details</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {filteredItems.length > 7 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-6 py-3 rounded-full bg-[#0E1116] hover:bg-[#714B67] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                >
                  {showAll
                    ? 'Show fewer feed items'
                    : `View all ${filteredItems.length} feed items`}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-12 text-center">
            <p className="font-display font-semibold text-lg text-[#0E1116]">
              No feed items match your selected campus and category.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <EventDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        backLabel="Back to feed"
      />
    </section>
  );
}
