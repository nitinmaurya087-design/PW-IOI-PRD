import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, ExternalLink, RotateCcw, Award, Info, ArrowDown } from 'lucide-react';
import { OFFICIAL_OUTCOMES, DEMO_SHOWCASE_ITEMS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from '../components/ui/DataStatusBadge';
import HeroWithCards from '../components/ui/HeroWithCards';
import ShinyButton from '../components/ui/ShinyButton';

const TABS = [
  'Internships',
  'Placements',
  'Projects',
  'Competitions',
  'Student Achievements',
];

const ROCKSTAR_HERO_CARDS = [
  { src: '/images/clubs/real/tech-1.jpg', tag: 'Engineering', title: 'Tech Builders' },
  { src: '/images/events/real/bengaluru-1.jpg', tag: 'Bengaluru', title: 'Cohort Life' },
  { src: '/images/events/real/bengaluru-4.jpg', tag: 'Outcomes', title: 'PWIOI Rockstars' },
  { src: '/images/clubs/real/business-1.jpg', tag: 'Strategy', title: 'Startup Pitch' },
  { src: '/images/clubs/real/cultural-1.jpg', tag: 'Culture', title: 'IOI Utsav' },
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

  const scrollToDirectory = () => {
    const el = document.getElementById('outcomes-directory');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="rockstars" className="bg-[#07080B] text-white min-h-[85vh]">
      {/* Dark Fanned 5-Card Hero */}
      <HeroWithCards
        eyebrow="Student Stories & Outcomes"
        title="Built by students."
        highlightText="Proven by action."
        subtitle="Verified internship and placement entries extracted from the public PWIOI homepage — deduplicated with zero fabricated salary packages or placement percentages."
        cards={ROCKSTAR_HERO_CARDS}
        action={
          <ShinyButton onClick={scrollToDirectory} size="md">
            <span>Explore Verified Outcomes</span>
            <ArrowDown className="w-4 h-4 shrink-0" />
          </ShinyButton>
        }
      />

      {/* Dark Glass Directory Below */}
      <div
        id="outcomes-directory"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10 border-t border-white/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 flex items-start gap-3 text-xs sm:text-sm text-white/75 flex-1">
            <Info className="w-4 h-4 text-[#FDE047] shrink-0 mt-0.5" />
            <p>
              Entries under <strong className="text-white">Internships</strong> and{' '}
              <strong className="text-white">Placements</strong> are examples visible on{' '}
              <strong className="text-white">pwioi.club</strong>. Other tabs use clearly labeled{' '}
              <strong className="text-[#FDE047]">DEMO PROJECT</strong> placeholders.
            </p>
          </div>
          <a
            href={OFFICIAL_URLS.home}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#2DD4BF] hover:underline shrink-0"
          >
            <span>Source: pwioi.club</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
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
                      ? 'bg-[#FDE047] text-[#07080B] border-[#FDE047]'
                      : 'bg-white/[0.05] text-white/80 border-white/15 hover:bg-white/[0.12] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, company, role..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FDE047]/60 min-h-[42px]"
            />
          </div>
        </div>

        {/* Cards */}
        {isOfficialTab ? (
          officialCards.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {officialCards.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
                  className="bg-[#0E1116] rounded-3xl border border-white/12 hover:border-[#FDE047]/50 hover:shadow-xl transition-all p-6 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#714B67] to-[#017E84] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
                      {getInitials(item.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-lg text-white leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-sm font-medium text-[#FDE047] mt-0.5">{item.role}</p>
                      <p className="text-xs font-mono text-white/60 mt-1 flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.company}</span>
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-2">
                    <DataStatusBadge status={item.dataStatus} tone="dark" />
                    <span className="text-[11px] font-mono text-white/55">{item.category}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#0E1116] border border-white/12 p-12 text-center">
              <p className="text-white/75">No matching records for &ldquo;{search}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FDE047] text-[#07080B] text-sm font-semibold cursor-pointer min-h-[42px]"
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
                className="bg-[#0E1116] rounded-3xl border border-[#FDE047]/30 p-6 flex flex-col justify-between gap-5 shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FDE047]/15 text-[#FDE047] flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <DataStatusBadge status="demo" tone="dark" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mt-2">{item.description}</p>
                </div>
                <p className="text-[11px] font-mono text-[#FEF08A] bg-[#FDE047]/10 px-3 py-2 rounded-xl border border-[#FDE047]/25">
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
