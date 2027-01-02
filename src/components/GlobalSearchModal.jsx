import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight, Calendar, Users, MapPin, Award, Sparkles, GraduationCap } from 'lucide-react';
import {
  OFFICIAL_EVENTS_2026,
  DEMO_UPCOMING_EVENTS,
  OFFICIAL_CLUB_REFERENCES,
  OFFICIAL_OUTCOMES,
  OFFICIAL_SCHOOLS,
} from '../data/pwioiData';
import { CAMPUSES } from '../data/campuses';
import { LEADERSHIP, MENTORS } from '../data/mentors';
import DataStatusBadge from './ui/DataStatusBadge';

const TYPE_META = {
  Event: { icon: Calendar, color: 'text-[#FDE047]' },
  Club: { icon: Sparkles, color: 'text-[#2DD4BF]' },
  Campus: { icon: MapPin, color: 'text-[#FF8A65]' },
  Mentor: { icon: Users, color: 'text-[#A5B4FC]' },
  Outcome: { icon: Award, color: 'text-emerald-300' },
  School: { icon: GraduationCap, color: 'text-[#D8B4FE]' },
};

export default function GlobalSearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const searchIndex = useMemo(() => {
    const items = [];
    CAMPUSES.forEach((c) => {
      items.push({
        id: `c-${c.id}`,
        type: 'Campus',
        title: `PWIOI ${c.name}`,
        subtitle: `${c.state} · ${c.tagline}`,
        to: `/campuses`,
        status: 'official',
      });
    });
    OFFICIAL_EVENTS_2026.forEach((e) => {
      items.push({
        id: `ev-${e.id}`,
        type: 'Event',
        title: e.title,
        subtitle: `${e.displayDate} · ${e.campusDisplay} · ${e.category}`,
        to: `/events`,
        status: e.dataStatus,
      });
    });
    DEMO_UPCOMING_EVENTS.forEach((e) => {
      items.push({
        id: `dev-${e.id}`,
        type: 'Event',
        title: e.title,
        subtitle: `${e.displayDate} · ${e.campusDisplay} · Demo`,
        to: `/events`,
        status: e.dataStatus,
      });
    });
    OFFICIAL_CLUB_REFERENCES.forEach((cl) => {
      items.push({
        id: `cl-${cl.id}`,
        type: 'Club',
        title: cl.name,
        subtitle: `${cl.category} · ${cl.campusLabel}`,
        to: `/clubs`,
        status: cl.dataStatus,
      });
    });
    OFFICIAL_SCHOOLS.forEach((s) => {
      items.push({
        id: `sch-${s.id}`,
        type: 'School',
        title: s.name,
        subtitle: s.focusAreas.join(' · '),
        to: `/academics`,
        status: s.dataStatus,
      });
    });
    LEADERSHIP.forEach((l) => {
      items.push({
        id: `ld-${l.id}`,
        type: 'Mentor',
        title: l.name,
        subtitle: l.roleCompany || 'PWIOI Leadership',
        to: `/mentors`,
        status: 'official',
      });
    });
    MENTORS.forEach((m) => {
      items.push({
        id: `mn-${m.id}`,
        type: 'Mentor',
        title: m.name,
        subtitle: m.roleCompany,
        to: `/mentors`,
        status: 'official',
      });
    });
    OFFICIAL_OUTCOMES.forEach((o) => {
      items.push({
        id: `ot-${o.id}`,
        type: 'Outcome',
        title: o.name,
        subtitle: `${o.role} · ${o.company}`,
        to: `/rockstars`,
        status: o.dataStatus,
      });
    });
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, searchIndex]);

  const handleSelect = (item) => {
    onClose();
    navigate(item.to);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-[#07080B]/85 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#11131A] text-white rounded-3xl border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/12">
              <Search className="w-5 h-5 text-[#FDE047] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events, clubs, campuses, mentors, outcomes..."
                aria-label="Search PWIOI.club"
                className="w-full bg-transparent text-white placeholder:text-white/45 text-sm sm:text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-3">
              {results.length > 0 ? (
                <div className="space-y-1">
                  {!query.trim() && (
                    <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-white/45">
                      Quick Jump (Real Local Index)
                    </p>
                  )}
                  {results.map((item) => {
                    const meta = TYPE_META[item.type] || TYPE_META.Event;
                    const Icon = meta.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-white/[0.08] focus-visible:bg-white/[0.1] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span className={`mt-0.5 shrink-0 ${meta.color}`}>
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-semibold text-sm text-white truncate">
                                {item.title}
                              </span>
                              <DataStatusBadge status={item.status} tone="dark" />
                            </div>
                            <p className="text-xs text-white/60 truncate mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/40 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 px-6 text-center">
                  <p className="text-sm font-medium text-white/80">
                    No results found for &ldquo;{query}&rdquo;.
                  </p>
                  <p className="text-xs text-white/50 mt-1">
                    Try searching for Bengaluru, AR Workshop, Tech Club, Gopal Sharma, or SOT.
                  </p>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/45">
              <span>{searchIndex.length} indexed local items</span>
              <span>ESC to close · ⌘K to open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
