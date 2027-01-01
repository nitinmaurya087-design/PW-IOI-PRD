import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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

const NODE_COLORS = [
  { name: 'text-[#FDE047]', ring: 'border-[#FDE047] shadow-[0_0_20px_rgba(253,224,71,0.45)]', dot: 'bg-[#FDE047]', avatar: 'from-[#F59E0B] to-[#714B67]' },
  { name: 'text-[#2DD4BF]', ring: 'border-[#2DD4BF] shadow-[0_0_20px_rgba(45,212,191,0.45)]', dot: 'bg-[#2DD4BF]', avatar: 'from-[#017E84] to-[#1E1B4B]' },
  { name: 'text-[#FF8A65]', ring: 'border-[#FF4D29] shadow-[0_0_20px_rgba(255,77,41,0.45)]', dot: 'bg-[#FF4D29]', avatar: 'from-[#FF4D29] to-[#4A2545]' },
  { name: 'text-[#A5B4FC]', ring: 'border-[#818CF8] shadow-[0_0_20px_rgba(129,140,248,0.45)]', dot: 'bg-[#818CF8]', avatar: 'from-[#6366F1] to-[#0D2E35]' },
];

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function AlternatingRoadTimeline({ items }) {
  const roadRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={roadRef} className="relative max-w-5xl mx-auto py-8 sm:py-12">
      {/* Center Road Track (subtle dashed asphalt base) */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-10 rounded-full bg-white/[0.04] border-x border-white/10"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0 border-l-2 border-dashed border-white/20"
      />
      {/* Mobile Left Track */}
      <div
        aria-hidden="true"
        className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-white/15"
      />

      {/* Scroll-Driven Glowing Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScale, transformOrigin: 'top' }}
        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-[#FDE047] via-[#2DD4BF] to-[#FF4D29] shadow-[0_0_24px_rgba(253,224,71,0.55)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScale, transformOrigin: 'top' }}
        className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FDE047] via-[#2DD4BF] to-[#FF4D29]"
      />

      <div className="space-y-12 sm:space-y-16">
        {items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          const color = NODE_COLORS[idx % NODE_COLORS.length];

          return (
            <div
              key={item.id}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${
                isLeft ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              {/* Center Milestone Node */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#07080B] border-2 z-10 flex items-center justify-center ${color.ring}`}
              >
                <span className={`w-2 h-2 rounded-full ${color.dot}`} />
              </motion.div>

              {/* Connecting Branch Line (Desktop) */}
              <div
                aria-hidden="true"
                className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px w-10 bg-white/25 ${
                  isLeft ? 'right-1/2 mr-2.5' : 'left-1/2 ml-2.5'
                }`}
              />

              {/* Editorial Spotlight Item (NO plain boxy grid!) */}
              <motion.article
                initial={{ opacity: 0, x: isLeft ? -48 : 48, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`w-full md:w-[44%] pl-14 md:pl-0 flex flex-col ${
                  isLeft ? 'md:items-end md:text-right md:pr-6' : 'md:items-start md:text-left md:pl-6'
                }`}
              >
                <div
                  className={`flex items-center gap-3.5 mb-2.5 ${
                    isLeft ? 'md:flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color.avatar} text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-xl ring-1 ring-white/20`}
                  >
                    {getInitials(item.name)}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">
                      Stop {String(idx + 1).padStart(2, '0')} · {item.category}
                    </span>
                    <h3
                      className={`font-hand font-bold text-4xl sm:text-5xl leading-[0.98] ${color.name} drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]`}
                    >
                      {item.name}
                    </h3>
                  </div>
                </div>

                <p className="text-base sm:text-lg font-semibold text-white/95 mt-1">
                  {item.role}
                </p>

                <p
                  className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-white/65 ${
                    isLeft ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                  <span>{item.company}</span>
                </p>

                <div className="mt-3">
                  <DataStatusBadge status={item.dataStatus} tone="dark" />
                </div>
              </motion.article>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OutcomesPage() {
  const [activeTab, setActiveTab] = useState('Internships');
  const [search, setSearch] = useState('');

  // Ensure Abhinav Jain, Rutik Mane, and Rishi Raj Jain lead prominently right at the start of Internships
  const officialCards = useMemo(() => {
    const priorityOrder = ['Abhinav Jain', 'Rutik Mane', 'Rishi Raj Jain'];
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
    }).sort((a, b) => {
      const ia = priorityOrder.indexOf(a.name);
      const ib = priorityOrder.indexOf(b.name);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return 0;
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
    <section id="rockstars" className="bg-[#07080B] text-white min-h-[85vh] overflow-x-clip">
      {/* Dark Fanned 5-Card Hero */}
      <HeroWithCards
        eyebrow="Student Stories & Outcomes"
        title="Built by students."
        highlightText="Proven by action."
        subtitle="Verified internship and placement entries extracted from the public PWIOI homepage — scroll down the animated journey road to meet our Rockstars."
        cards={ROCKSTAR_HERO_CARDS}
        action={
          <ShinyButton onClick={scrollToDirectory} size="md">
            <span>Explore Verified Outcomes</span>
            <ArrowDown className="w-4 h-4 shrink-0" />
          </ShinyButton>
        }
      />

      {/* Animated Road Journey Directory Below */}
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

        {/* Alternating Animated Road Timeline for Official Outcomes */}
        {isOfficialTab ? (
          officialCards.length > 0 ? (
            <AlternatingRoadTimeline items={officialCards} />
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
