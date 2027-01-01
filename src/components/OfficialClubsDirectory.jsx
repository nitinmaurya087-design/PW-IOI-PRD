import React, { useMemo, useState } from 'react';
import { Search, Info, X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  OFFICIAL_CLUB_REFERENCES,
  ADDITIONAL_CENTER_LABELS,
  OFFICIAL_URLS,
} from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';

const CLUB_CARD_THEMES = {
  'ref-business-club': {
    bg: 'bg-gradient-to-b from-[#26141F] to-[#111218]',
    border: 'border-[#F59E0B]/30 hover:border-[#FACC15]/60',
    cat: 'text-[#FDE047]',
  },
  'ref-social-welfare': {
    bg: 'bg-gradient-to-b from-[#0A2528] to-[#111218]',
    border: 'border-[#2DD4BF]/30 hover:border-[#2DD4BF]/60',
    cat: 'text-[#5EEAD4]',
  },
  'ref-tech-club': {
    bg: 'bg-gradient-to-b from-[#171636] to-[#111218]',
    border: 'border-[#818CF8]/30 hover:border-[#818CF8]/60',
    cat: 'text-[#A5B4FC]',
  },
  'ref-content-club': {
    bg: 'bg-gradient-to-b from-[#2A141A] to-[#111218]',
    border: 'border-[#FF4D29]/30 hover:border-[#FF4D29]/60',
    cat: 'text-[#FF9B85]',
  },
};

export default function OfficialClubsDirectory() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedClub, setSelectedClub] = useState(null);

  const categories = [
    'All',
    'Strategy & Startups',
    'Community Impact',
    'Engineering & AI',
    'Media & Design',
  ];

  const filtered = useMemo(() => {
    return OFFICIAL_CLUB_REFERENCES.filter((club) => {
      if (category !== 'All' && club.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          club.name.toLowerCase().includes(q) ||
          club.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, category]);

  return (
    <section className="relative py-16 sm:py-24 bg-[#07080B] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle Dark Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/4 w-[480px] h-[480px] rounded-full bg-[#714B67]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[440px] h-[440px] rounded-full bg-[#017E84]/18 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF6B4A] font-semibold mb-2">
              Searchable Directory &amp; Official References
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#FDE047] leading-[1.0] drop-shadow-[0_6px_24px_rgba(253,224,71,0.22)]">
              Officially Referenced Clubs
            </h2>
            <p className="text-sm text-white/75 mt-3 max-w-2xl leading-relaxed">
              These club names appear directly in official PWIOI event descriptions. Active rosters
              are marked <strong className="text-white">Needs verification</strong> because the
              public Clubs directory returned &ldquo;No Clubs Found&rdquo; during inspection.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search club name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FDE047]/60 backdrop-blur-md min-h-[42px]"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer min-h-[38px] transition-all ${
                category === cat
                  ? 'bg-[#FDE047] text-[#07080B] border-[#FDE047] shadow-[0_0_20px_rgba(253,224,71,0.28)]'
                  : 'bg-white/[0.05] text-white/80 border-white/15 hover:bg-white/[0.1] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dark Colored Cards */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((club) => {
              const theme = CLUB_CARD_THEMES[club.id] || CLUB_CARD_THEMES['ref-tech-club'];
              return (
                <article
                  key={club.id}
                  className={`${theme.bg} rounded-3xl overflow-hidden border ${theme.border} hover:shadow-2xl transition-all flex flex-col`}
                >
                  <div className="aspect-[16/10] bg-[#0E1116] overflow-hidden">
                    <img
                      src={club.image}
                      alt={club.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <DataStatusBadge status={club.dataStatus} tone="dark" />
                      <h3 className="font-display font-bold text-lg text-white mt-2.5">
                        {club.name}
                      </h3>
                      <p className={`text-[11px] font-mono mt-0.5 ${theme.cat}`}>
                        {club.category}
                      </p>
                      <p className="text-xs text-white/70 mt-2 line-clamp-3 leading-relaxed">
                        {club.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedClub(club)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#FDE047] cursor-pointer pt-3 border-t border-white/12 transition-colors"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-8 text-center text-sm text-white/70">
            No clubs found matching &ldquo;{search}&rdquo;.
          </div>
        )}

        {/* Secondary Official Center Labels Notice */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-md">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/75">
            <Info className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
            <span>
              In addition to the 4 core assignment campuses (Bengaluru, Noida, Pune, Lucknow), the
              official{' '}
              <a
                href={OFFICIAL_URLS.clubs}
                target="_blank"
                rel="noreferrer"
                className="underline text-[#2DD4BF]"
              >
                Clubs selector
              </a>{' '}
              also lists these secondary labels:
            </span>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {ADDITIONAL_CENTER_LABELS.map((lbl) => (
              <span
                key={lbl.slug}
                className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[11px] font-mono text-white/85"
              >
                {lbl.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Dark Glass Club Detail Modal */}
      {selectedClub && (
        <div
          className="fixed inset-0 z-50 bg-[#07080B]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedClub(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#111218] text-white rounded-3xl overflow-hidden shadow-2xl border border-white/15"
          >
            <div className="relative h-48 bg-[#07080B]">
              <img
                src={selectedClub.image}
                alt={selectedClub.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedClub(null)}
                aria-label="Close club details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#07080B]/80 hover:bg-[#FF4D29] text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-2xl text-white">
                  {selectedClub.name}
                </h3>
                <DataStatusBadge status={selectedClub.dataStatus} tone="dark" />
              </div>
              <p className="text-xs font-mono text-[#FDE047]">
                {selectedClub.category} · {selectedClub.campusLabel}
              </p>
              <p className="text-sm text-white/75 leading-relaxed">{selectedClub.description}</p>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/55 mb-2">
                  Referenced Activities
                </p>
                <ul className="space-y-1.5">
                  {selectedClub.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
