import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight, Image as ImageIcon, Video } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { getCampusLabel } from '../data/config';
import Tilt3DCard from './ui/Tilt3DCard';
import PanoramicSpreadHero from './ui/PanoramicSpreadHero';

const GALLERY_SPREAD_PHOTOS = [
  { src: '/images/events/real/bengaluru-1.jpg', alt: 'PWIOI Bengaluru students', badge: 'Bengaluru', title: 'Campus Gathering', subtitle: 'PWIOI Bengaluru' },
  { src: '/images/events/real/noida-1.jpg', alt: 'PWIOI Noida students', badge: 'Noida', title: 'Student Workshop', subtitle: 'PWIOI Noida' },
  { src: '/images/events/real/pune-1.jpg', alt: 'PWIOI Pune students', badge: 'Pune', title: 'Cohort Moments', subtitle: 'PWIOI Pune' },
  { src: '/images/events/real/lucknow-1.jpg', alt: 'PWIOI Lucknow students', badge: 'Lucknow', title: 'Campus Session', subtitle: 'PWIOI Lucknow' },
  { src: '/images/clubs/real/cultural-1.jpg', alt: 'PWIOI Cultural Club event', badge: 'Culture', title: 'IOI Utsav', subtitle: 'Cultural Club' },
  { src: '/images/clubs/real/tech-1.jpg', alt: 'PWIOI Tech Club sprint', badge: 'Tech', title: 'Build Sprint', subtitle: 'Tech Club' },
  { src: '/images/clubs/real/sports-1.jpg', alt: 'PWIOI Sports Club match', badge: 'Sports', title: 'Turf League', subtitle: 'Sports Club' },
  { src: '/images/clubs/real/robotics-1.jpg', alt: 'PWIOI Robotics lab', badge: 'Robotics', title: 'Hardware Lab', subtitle: 'Robotics Club' },
];

export default function GallerySection({ activeCampus }) {
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'photo' | 'video'
  const [yearFilter, setYearFilter] = useState('all'); // 'all' | '2026' | '2025'
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      if (activeCampus !== 'all' && item.campus !== activeCampus) return false;
      if (mediaFilter !== 'all' && item.type !== mediaFilter) return false;
      if (yearFilter !== 'all' && item.year !== yearFilter) return false;
      return true;
    });
  }, [activeCampus, mediaFilter, yearFilter]);

  // Keyboard navigation per PRD Section 4.3 (Esc / ArrowLeft / ArrowRight)
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const currentItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section id="gallery" className="bg-[#0E1116] text-white">
      {/* Top 3D Panoramic Polaroid Spread featuring Real PWIOI Student Photos */}
      <PanoramicSpreadHero
        eyebrow="04 / Visual Archive"
        title="Life in Motion."
        description="Scroll to unspool authentic moments from students across Bengaluru, Noida, Pune, and Lucknow — then explore the full filterable photo & video archive below."
        items={GALLERY_SPREAD_PHOTOS}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold mb-3">
              Full Photo &amp; Video Archive
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-6xl text-[#2DD4BF] leading-[1.02] drop-shadow-[0_6px_26px_rgba(45,212,191,0.28)]">
              Life in Motion.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Media' },
              { id: 'photo', label: 'Photos', icon: ImageIcon },
              { id: 'video', label: 'Videos', icon: Video },
            ].map((opt) => {
              const active = mediaFilter === opt.id;
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMediaFilter(opt.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] border ${
                    active
                      ? 'bg-[#FF4D29] text-white border-[#FF4D29]'
                      : 'bg-white/5 text-white/75 border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {opt.label}
                </button>
              );
            })}

            <select
              aria-label="Filter gallery by year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="px-4 py-2 rounded-full bg-white/10 text-white border border-white/20 text-xs sm:text-sm font-mono min-h-[44px] cursor-pointer focus:outline-none"
            >
              <option value="all" className="bg-[#0E1116]">All Years</option>
              <option value="2026" className="bg-[#0E1116]">2026</option>
              <option value="2025" className="bg-[#0E1116]">2025</option>
            </select>
          </div>
        </div>

        {/* Responsive Editorial Grid */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {items.map((item, idx) => (
              <Tilt3DCard
                key={item.id}
                as="button"
                type="button"
                maxTilt={5}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                onClick={() => setLightboxIdx(idx)}
                className={`group rounded-2xl overflow-hidden text-left bg-[#171B23] border border-white/10 hover:border-white/30 shadow-xl cursor-pointer focus-visible:ring-2 focus-visible:ring-[#FF4D29] ${
                  idx === 0 && items.length >= 4 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
                aria-label={`Open ${item.type}: ${item.title}`}
              >
                <img
                  src={item.thumbnail}
                  onError={(e) => {
                    if (item.fallback) e.currentTarget.src = item.fallback;
                  }}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/90 via-[#0E1116]/25 to-transparent" />

                {/* Type Badge */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#0E1116]/80 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-white">
                    {getCampusLabel(item.campus)}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-mono text-white">
                    {item.year}
                  </span>
                </div>

                {/* Video Play Affordance */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FF4D29]/95 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/70 mt-1 line-clamp-1">{item.event}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/15 bg-white/5 p-12 text-center">
            <p className="text-white/75 text-base">
              No gallery items match the current campus and media filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setMediaFilter('all');
                setYearFilter('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-white text-[#0E1116] font-semibold text-sm cursor-pointer min-h-[44px]"
            >
              Reset media filters
            </button>
          </div>
        )}
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0E1116]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-white/75">
                  <span className="px-2.5 py-1 rounded-full bg-[#FF4D29] text-white font-semibold uppercase">
                    {getCampusLabel(currentItem.campus)}
                  </span>
                  <span>
                    {lightboxIdx + 1} / {items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Media Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-[16/9] border border-white/10">
                {currentItem.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    poster={currentItem.thumbnail}
                    className="w-full h-full object-cover"
                  >
                    <source src={currentItem.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={currentItem.thumbnail}
                    onError={(e) => {
                      if (currentItem.fallback) e.currentTarget.src = currentItem.fallback;
                    }}
                    alt={currentItem.alt}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Caption + Prev/Next */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{currentItem.title}</h3>
                  <p className="text-sm text-white/70 mt-1">{currentItem.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous item"
                    onClick={() =>
                      setLightboxIdx((prev) => (prev - 1 + items.length) % items.length)
                    }
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next item"
                    onClick={() => setLightboxIdx((prev) => (prev + 1) % items.length)}
                    className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
