import React, { useMemo, useState } from 'react';
import { Search, Info, X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  OFFICIAL_CLUB_REFERENCES,
  ADDITIONAL_CENTER_LABELS,
  OFFICIAL_URLS,
} from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';

export default function OfficialClubsDirectory() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedClub, setSelectedClub] = useState(null);

  const categories = ['All', 'Strategy & Startups', 'Community Impact', 'Engineering & AI', 'Media & Design'];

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
    <section className="py-16 sm:py-24 bg-[#FAFAF7] border-t border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#714B67] font-semibold mb-2">
              Searchable Directory &amp; Official References
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0E1116]">
              Officially Referenced Clubs
            </h2>
            <p className="text-sm text-[#5F6672] mt-2 max-w-2xl">
              These club names appear directly in official PWIOI event descriptions. Active rosters
              are marked <strong>Needs verification</strong> because the public Clubs directory
              returned &ldquo;No Clubs Found&rdquo; during inspection.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#5F6672] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search club name..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E4E2DA] text-sm focus:outline-none focus:border-[#714B67] min-h-[42px]"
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
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer min-h-[38px] ${
                category === cat
                  ? 'bg-[#0E1116] text-white border-[#0E1116]'
                  : 'bg-white text-[#4A515E] border-[#E4E2DA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((club) => (
              <article
                key={club.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E4E2DA] hover:border-[#714B67]/50 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#1D222D] overflow-hidden">
                  <img
                    src={club.image}
                    alt={club.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <DataStatusBadge status={club.dataStatus} />
                    <h3 className="font-display font-bold text-lg text-[#0E1116] mt-2.5">
                      {club.name}
                    </h3>
                    <p className="text-[11px] font-mono text-[#714B67] mt-0.5">{club.category}</p>
                    <p className="text-xs text-[#5F6672] mt-2 line-clamp-3">{club.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedClub(club)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E1116] hover:text-[#FF4D29] cursor-pointer pt-3 border-t border-[#E4E2DA]"
                  >
                    <span>View details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white border border-[#E4E2DA] p-8 text-center text-sm text-[#5F6672]">
            No clubs found matching &ldquo;{search}&rdquo;.
          </div>
        )}

        {/* Secondary Official Center Labels Notice */}
        <div className="rounded-2xl bg-white border border-[#E4E2DA] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A515E]">
            <Info className="w-4 h-4 text-[#017E84] shrink-0 mt-0.5" />
            <span>
              In addition to the 4 core assignment campuses (Bengaluru, Noida, Pune, Lucknow), the
              official{' '}
              <a href={OFFICIAL_URLS.clubs} target="_blank" rel="noreferrer" className="underline text-[#017E84]">
                Clubs selector
              </a>{' '}
              also lists these secondary labels:
            </span>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {ADDITIONAL_CENTER_LABELS.map((lbl) => (
              <span
                key={lbl.slug}
                className="px-3 py-1 rounded-full bg-[#F2F1EC] text-[11px] font-mono text-[#4A515E]"
              >
                {lbl.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Club Detail Modal */}
      {selectedClub && (
        <div
          className="fixed inset-0 z-50 bg-[#0E1116]/80 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedClub(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E4E2DA]"
          >
            <div className="relative h-48 bg-[#1D222D]">
              <img
                src={selectedClub.image}
                alt={selectedClub.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedClub(null)}
                aria-label="Close club details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0E1116]/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-2xl text-[#0E1116]">
                  {selectedClub.name}
                </h3>
                <DataStatusBadge status={selectedClub.dataStatus} />
              </div>
              <p className="text-xs font-mono text-[#714B67]">
                {selectedClub.category} · {selectedClub.campusLabel}
              </p>
              <p className="text-sm text-[#4A515E] leading-relaxed">{selectedClub.description}</p>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6672] mb-2">
                  Referenced Activities
                </p>
                <ul className="space-y-1.5">
                  {selectedClub.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm text-[#0E1116]">
                      <CheckCircle2 className="w-4 h-4 text-[#017E84] shrink-0" />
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
