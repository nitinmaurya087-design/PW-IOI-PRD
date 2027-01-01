import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Users, ArrowLeft, ExternalLink, Image as ImageIcon } from 'lucide-react';
import DataStatusBadge from './ui/DataStatusBadge';
import { getCampusLabel } from '../data/config';
import { GALLERY_ITEMS } from '../data/gallery';

export default function EventDetailModal({ item, onClose, backLabel = 'Back to events' }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  const relatedGallery = item
    ? GALLERY_ITEMS.filter((g) => {
        if (item.campus && item.campus !== 'all') return g.campus === item.campus;
        return true;
      }).slice(0, 3)
    : [];

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0E1116]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#FAFAF7] text-[#0E1116] rounded-3xl overflow-hidden shadow-2xl border border-[#E4E2DA] my-auto max-h-[90vh] flex flex-col"
          >
            {/* Header Image */}
            <div className="relative h-56 sm:h-72 bg-[#0E1116] shrink-0 overflow-hidden">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/90 via-[#0E1116]/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail view"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0E1116]/75 hover:bg-[#FF4D29] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF4D29] text-white text-xs font-mono font-semibold uppercase tracking-wider">
                  {item.category}
                </span>
                <DataStatusBadge status={item.dataStatus || 'official'} tone="dark" />
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0E1116] leading-tight">
                  {item.title}
                </h2>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#4A515E]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#714B67] shrink-0" />
                    <span>{item.displayDate || item.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#017E84] shrink-0" />
                    <span>
                      {item.campusDisplay || getCampusLabel(item.campus || 'all')}
                      {item.location && item.location !== item.campusDisplay
                        ? ` · ${item.location}`
                        : ''}
                    </span>
                  </div>
                  {item.relatedClub && (
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#FF4D29] shrink-0" />
                      <span>Related club: {item.relatedClub}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E4E2DA]">
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#5F6672] mb-2">
                  Description
                </p>
                <p className="text-sm sm:text-base text-[#1E242E] leading-relaxed">
                  {item.description}
                </p>
                {item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-xs font-mono text-[#017E84] hover:underline"
                  >
                    <span>Source: {item.sourceLabel || 'pwioi.club'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {relatedGallery.length > 0 && (
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5F6672] mb-3">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Related campus moments</span>
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {relatedGallery.map((g) => (
                      <div key={g.id} className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E4E2DA]">
                        <img
                          src={g.thumbnail}
                          alt={g.alt || g.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#E4E2DA]">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1116] hover:bg-[#714B67] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{backLabel}</span>
                </button>
                <span className="text-[11px] font-mono text-[#5F6672] hidden sm:inline">
                  Verified: {item.lastVerifiedAt || '2027-01-01'}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
