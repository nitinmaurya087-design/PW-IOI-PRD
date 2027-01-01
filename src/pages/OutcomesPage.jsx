import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, ExternalLink, RotateCcw, Award, Info } from 'lucide-react';
import { OFFICIAL_OUTCOMES, DEMO_SHOWCASE_ITEMS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from '../components/ui/DataStatusBadge';

const TABS = [
  'Internships',
  'Placements',
  'Projects',
  'Competitions',
  'Student Achievements',
];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function OutcomesPage() {
  const [activeTab, setActiveTab] = useState('Internships');
  const [search, setSearch] = useState('');

  const officialCards = useMemo(() => {
    return OFFICIAL_OUTCOMES.filter((item) => {
      if (item.category !== activeTab) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTab, search]);

  const demoCards = useMemo(() => {
    return DEMO_SHOWCASE_ITEMS.filter((item) => {
      if (item.category !== activeTab) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTab, search]);

  const isOfficialTab = activeTab === 'Internships' || activeTab === 'Placements';

  return (
    <section id="rockstars" className="py-16 sm:py-24 bg-[#FAFAF7] min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#017E84] font-semibold mb-3">
              Student Stories &amp; Outcomes
            </p>
            <h1 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#0E1116] leading-[1.02]">
              Built by students. Proven by action.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#5F6672] max-w-2xl leading-relaxed">
              Verified internship and placement entries extracted from the public PWIOI homepage
              — deduplicated with zero fabricated salary packages or placement percentages.
            </p>
          </div>
          <a
            href={OFFICIAL_URLS.home}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#017E84] hover:underline shrink-0"
          >
            <span>Source: pwioi.club</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Source Transparency Note */}
        <div className="rounded-2xl bg-white border border-[#E4E2DA] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A515E]">
          <Info className="w-4 h-4 text-[#714B67] shrink-0 mt-0.5" />
          <p>
            Entries under <strong>Internships</strong> and <strong>Placements</strong> are
            examples visible on the public <strong>pwioi.club</strong> homepage (not a complete
            placement database). Entries under <strong>Projects</strong>,{' '}
            <strong>Competitions</strong>, and <strong>Student Achievements</strong> are clearly
            marked <strong>DEMO PROJECT</strong> placeholders.
          </p>
        </div>

        {/* Tabs & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer min-h-[42px] border ${
                    active
                      ? 'bg-[#0E1116] text-white border-[#0E1116]'
                      : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#5F6672] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, company, role..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E4E2DA] text-sm focus:outline-none focus:border-[#714B67] min-h-[42px]"
            />
          </div>
        </div>

        {/* Official Outcome Cards */}
        {isOfficialTab ? (
          officialCards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {officialCards.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                  className="bg-white rounded-3xl border border-[#E4E2DA] hover:border-[#714B67]/40 hover:shadow-lg transition-all p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#714B67] to-[#017E84] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg text-[#0E1116] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-sm font-medium text-[#714B67] mt-0.5">{item.role}</p>
                      <p className="text-xs font-mono text-[#5F6672] mt-1 flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.company}</span>
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#E4E2DA] flex items-center justify-between gap-2">
                    <DataStatusBadge status={item.dataStatus} />
                    <span className="text-[11px] font-mono text-[#5F6672]">{item.category}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-[#E4E2DA] p-12 text-center">
              <p className="text-[#4A515E]">No matching records for &ldquo;{search}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-sm font-semibold cursor-pointer min-h-[42px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear search</span>
              </button>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {demoCards.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-amber-200 p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <DataStatusBadge status="demo" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0E1116] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5F6672] leading-relaxed mt-2">{item.description}</p>
                </div>
                <p className="text-[11px] font-mono text-amber-800 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200">
                  DEMO PROJECT — replace with a verified student submission.
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
