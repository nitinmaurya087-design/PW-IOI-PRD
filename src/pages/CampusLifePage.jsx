import React from 'react';
import { motion } from 'framer-motion';
import {
  Home,
  Utensils,
  Dumbbell,
  Building2,
  BookOpen,
  Users,
  CheckCircle2,
  ExternalLink,
  Info,
} from 'lucide-react';
import { OFFICIAL_CAMPUS_LIFE } from '../data/pwioiData';
import DataStatusBadge from '../components/ui/DataStatusBadge';
import Tilt3DCard from '../components/ui/Tilt3DCard';
import { getCampusLabel } from '../data/config';

const FILMSTRIP_ROW_1 = [
  { title: 'Cultural Unity', tag: 'Fest & Arts', image: '/images/clubs/real/cultural-1.jpg' },
  { title: 'Sports & Turf', tag: 'INPL Cricket', image: '/images/clubs/real/sports-1.jpg' },
  { title: 'Build Sprints', tag: 'Tech Club', image: '/images/clubs/real/tech-1.jpg' },
  { title: 'Bengaluru Hub', tag: 'Campus Life', image: '/images/events/real/bengaluru-1.jpg' },
  { title: 'Robotics Lab', tag: 'Hardware', image: '/images/clubs/real/robotics-1.jpg' },
  { title: 'Pune Cohort', tag: 'Community', image: '/images/events/real/pune-1.jpg' },
];

const FILMSTRIP_ROW_2 = [
  { title: 'Civic Impact', tag: 'Social Welfare', image: '/images/clubs/real/social-welfare-1.jpg' },
  { title: 'The Scroll', tag: 'Content Club', image: '/images/clubs/real/content-1.jpg' },
  { title: 'Lucknow Campus', tag: 'Workshops', image: '/images/events/real/lucknow-1.jpg' },
  { title: 'Pitch Nights', tag: 'Business Club', image: '/images/clubs/real/business-1.jpg' },
  { title: 'Noida Campus', tag: 'Seminars', image: '/images/events/real/noida-1.jpg' },
  { title: 'Evening Jams', tag: 'Culture', image: '/images/clubs/real/cultural-2.jpg' },
];

export default function CampusLifePage({ activeCampus = 'all' }) {
  const showHostel = activeCampus === 'all' || activeCampus === 'bengaluru';

  return (
    <section id="campus-life" className="relative py-16 sm:py-24 bg-[#07080B] text-white overflow-x-clip">
      {/* Subtle Ambient Animated Glow Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 -left-24 w-96 h-96 rounded-full bg-[#714B67]/25 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 20, 0], x: [0, -14, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-80 -right-20 w-96 h-96 rounded-full bg-[#017E84]/20 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF6B4A] font-semibold mb-3">
              Campus Life &amp; Facilities
            </p>
            <h1 className="font-hand font-bold text-6xl sm:text-7xl lg:text-8xl text-[#FDE047] leading-[0.98] drop-shadow-[0_6px_26px_rgba(253,224,71,0.24)]">
              {activeCampus === 'all'
                ? 'Life at PWIOI.'
                : `Life at ${getCampusLabel(activeCampus)}.`}
            </h1>
            <p className="mt-4 text-sm sm:text-base font-medium text-white/80 max-w-2xl leading-relaxed">
              Verified campus-life overview extracted from the official PWIOI Campus Life page,
              including diversity stats, Bengaluru hostel facilities, dining schedule, sports, and
              student publication highlights.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-start lg:items-end gap-2"
          >
            <DataStatusBadge status="official" tone="dark" compact={false} />
            <a
              href={OFFICIAL_CAMPUS_LIFE.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#2DD4BF] hover:underline"
            >
              <span>Source: pwioi.club/campus-life</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Kinetic Dual-Track Campus Life Filmstrip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
          className="relative -mx-4 sm:-mx-6 lg:-mx-8 py-10 sm:py-12 bg-[#0B0D12] border-y border-white/10 overflow-hidden space-y-5"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0B0D12] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0B0D12] to-transparent z-10" />

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
              className="flex gap-4 sm:gap-5 w-max px-4"
            >
              {[...FILMSTRIP_ROW_1, ...FILMSTRIP_ROW_1].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="group relative w-64 sm:w-80 aspect-[16/10] rounded-2xl overflow-hidden shrink-0 border border-white/12 bg-[#161A23] shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#FDE047]">
                      {item.tag}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg leading-tight">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="overflow-hidden">
            <motion.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
              className="flex gap-4 sm:gap-5 w-max px-4"
            >
              {[...FILMSTRIP_ROW_2, ...FILMSTRIP_ROW_2].map((item, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="group relative w-64 sm:w-80 aspect-[16/10] rounded-2xl overflow-hidden shrink-0 border border-white/12 bg-[#161A23] shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#2DD4BF]">
                      {item.tag}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg leading-tight">
                      {item.title}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Verification Notice */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 flex items-start gap-3 text-xs sm:text-sm text-white/75 backdrop-blur-md">
          <Info className="w-4 h-4 text-[#FDE047] shrink-0 mt-0.5" />
          <p>
            Public statistics and facility details below are reproduced from{' '}
            <strong className="text-white">pwioi.club/campus-life</strong> (verified{' '}
            {OFFICIAL_CAMPUS_LIFE.lastVerifiedAt}) and should be reconfirmed with admissions before
            being treated as current intake figures.
          </p>
        </div>

        {/* 3D Tilt Dark Glass Official Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {OFFICIAL_CAMPUS_LIFE.stats.map((stat, idx) => (
            <Tilt3DCard
              key={stat.label}
              as="article"
              maxTilt={6}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="bg-[#0E1116] rounded-2xl border border-white/12 hover:border-[#FDE047]/50 hover:shadow-xl transition-colors p-5 flex flex-col justify-between gap-3"
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#FDE047]">
                {stat.value}
              </div>
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-semibold text-white">{stat.label}</p>
                <DataStatusBadge status={stat.status} tone="dark" />
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Diversity & Hostel Grid with 3D Tilt */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Tilt3DCard
            as="article"
            maxTilt={3}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-gradient-to-br from-[#2B1726] via-[#4A2545] to-[#0D2E35] text-white p-7 sm:p-9 shadow-xl border border-white/12 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[11px] font-mono uppercase tracking-wider mb-5">
                <Users className="w-3.5 h-3.5 text-[#FDE047]" />
                <span>Diversity &amp; Inclusion</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl mb-4">
                {OFFICIAL_CAMPUS_LIFE.diversity.title}
              </h2>
              <ul className="space-y-3">
                {OFFICIAL_CAMPUS_LIFE.diversity.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#FDE047]">
                  Campus Stories · {OFFICIAL_CAMPUS_LIFE.stories.volume}
                </p>
                <p className="font-display font-bold text-lg mt-0.5">
                  {OFFICIAL_CAMPUS_LIFE.stories.title} — {OFFICIAL_CAMPUS_LIFE.stories.tagline}
                </p>
                <p className="text-xs text-white/70 mt-0.5">
                  {OFFICIAL_CAMPUS_LIFE.stories.edition} · {OFFICIAL_CAMPUS_LIFE.stories.pages}
                </p>
              </div>
              <BookOpen className="w-8 h-8 text-white/50 shrink-0" />
            </div>
          </Tilt3DCard>

          <Tilt3DCard
            as="article"
            maxTilt={3}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#0E1116] border border-white/12 p-7 sm:p-9 shadow-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] text-[#FDE047] text-[11px] font-mono uppercase tracking-wider font-semibold mb-5">
              <Home className="w-3.5 h-3.5" />
              <span>Bengaluru Campus Only</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
              {OFFICIAL_CAMPUS_LIFE.hostelBengaluruOnly.title}
            </h2>
            {!showHostel ? (
              <div className="mt-5 p-5 rounded-2xl bg-white/[0.05] border border-white/10 text-sm text-white/75">
                Hostel details published on the official site apply to{' '}
                <strong className="text-white">Bengaluru Campus only</strong>. Switch to{' '}
                <strong className="text-white">Bengaluru</strong> or{' '}
                <strong className="text-white">All Campuses</strong> to inspect verified amenities.
              </div>
            ) : (
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFICIAL_CAMPUS_LIFE.hostelBengaluruOnly.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/85 p-3 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Tilt3DCard>
        </div>

        {/* Dining, Sports & Infrastructure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Tilt3DCard
            as="article"
            maxTilt={5}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-[#0E1116] border border-white/12 hover:border-[#FF4D29]/45 transition-colors p-6 sm:p-7"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#FF4D29]/15 text-[#FF6B4A] flex items-center justify-center mb-4">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-white mb-3">
              {OFFICIAL_CAMPUS_LIFE.dining.title}
            </h3>
            <ul className="space-y-1.5 text-sm text-white/70 mb-5">
              {OFFICIAL_CAMPUS_LIFE.dining.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <div className="space-y-2 pt-4 border-t border-white/12">
              {OFFICIAL_CAMPUS_LIFE.dining.timings.map((t) => (
                <div key={t.meal} className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-white">{t.meal}</span>
                  <span className="font-mono text-[#FDE047]">{t.time}</span>
                </div>
              ))}
            </div>
          </Tilt3DCard>

          <Tilt3DCard
            as="article"
            maxTilt={5}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-3xl bg-[#0E1116] border border-white/12 hover:border-[#2DD4BF]/45 transition-colors p-6 sm:p-7"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#017E84]/20 text-[#2DD4BF] flex items-center justify-center mb-4">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-white mb-3">Sports</h3>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_CAMPUS_LIFE.sports.map((sport) => (
                <span
                  key={sport}
                  className="px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/12 text-sm font-medium text-white/90"
                >
                  {sport}
                </span>
              ))}
            </div>
          </Tilt3DCard>

          <Tilt3DCard
            as="article"
            maxTilt={5}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="rounded-3xl bg-[#0E1116] border border-white/12 hover:border-[#A5B4FC]/45 transition-colors p-6 sm:p-7"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#714B67]/25 text-[#D8B4FE] flex items-center justify-center mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-white mb-3">Infrastructure</h3>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_CAMPUS_LIFE.infrastructure.map((infra) => (
                <span
                  key={infra}
                  className="px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/12 text-sm font-medium text-white/90"
                >
                  {infra}
                </span>
              ))}
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
