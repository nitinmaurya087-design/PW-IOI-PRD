import React, { useMemo, useState } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { OFFICIAL_LEADERSHIP, OFFICIAL_MENTORS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';

export default function OfficialLeadershipAndMentors() {
  const [search, setSearch] = useState('');

  const filteredMentors = useMemo(() => {
    if (!search.trim()) return OFFICIAL_MENTORS;
    const q = search.toLowerCase();
    return OFFICIAL_MENTORS.filter(
      (m) => m.name.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7] border-t border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Leadership Directory (Separate from Mentors) */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#714B67] font-semibold mb-2">
                Official Leadership Directory
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0E1116]">
                Academic &amp; Institute Leadership
              </h2>
            </div>
            <a
              href={OFFICIAL_URLS.home}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#017E84] hover:underline"
            >
              <span>Source: pwioi.club</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFICIAL_LEADERSHIP.map((leader) => (
              <article
                key={leader.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E4E2DA] flex flex-col"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-[#2B1726] to-[#0D2E35] flex items-center justify-center overflow-hidden">
                  {leader.photo ? (
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="font-display font-bold text-4xl text-white/90">
                      {leader.initials}
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <DataStatusBadge status={leader.dataStatus} />
                    <h3 className="font-display font-bold text-lg text-[#0E1116] mt-2.5">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-mono text-[#714B67] mt-0.5">{leader.designation}</p>
                    <p className="text-xs text-[#5F6672] mt-2 leading-relaxed">
                      {leader.bio || 'Official bio not published on the public reference page.'}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Official 5 Mentors Directory */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#017E84] font-semibold mb-2">
                Official Homepage Mentors (5 Verified Records)
              </p>
              <h2 className="font-display font-bold text-3xl text-[#0E1116]">
                Mentor Profiles Directory
              </h2>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#5F6672] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search mentors..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E4E2DA] text-sm focus:outline-none focus:border-[#017E84] min-h-[42px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredMentors.map((mentor) => (
              <article
                key={mentor.id}
                className="bg-white rounded-3xl border border-[#E4E2DA] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#017E84] to-[#714B67] text-white font-display font-bold text-lg flex items-center justify-center">
                    {mentor.initials}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0E1116]">
                      {mentor.name}
                    </h3>
                    <p className="text-xs font-mono text-[#017E84] mt-0.5">{mentor.designation}</p>
                  </div>
                  <p className="text-[11px] text-[#5F6672] leading-relaxed">{mentor.bio}</p>
                </div>
                <DataStatusBadge status={mentor.dataStatus} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
