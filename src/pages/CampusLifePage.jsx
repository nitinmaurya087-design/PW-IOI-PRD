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
import { getCampusLabel } from '../data/config';

export default function CampusLifePage({ activeCampus = 'all' }) {
  const showHostel = activeCampus === 'all' || activeCampus === 'bengaluru';

  return (
    <section id="campus-life" className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D29] font-semibold mb-3">
              Campus Life &amp; Facilities
            </p>
            <h1 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#0E1116] leading-[1.02]">
              {activeCampus === 'all'
                ? 'Life at PWIOI.'
                : `Life at ${getCampusLabel(activeCampus)}.`}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#5F6672] max-w-2xl leading-relaxed">
              Verified campus-life overview extracted from the official PWIOI Campus Life page,
              including diversity stats, Bengaluru hostel facilities, dining schedule, sports, and
              student publication highlights.
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2">
            <DataStatusBadge status="official" compact={false} />
            <a
              href={OFFICIAL_CAMPUS_LIFE.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#017E84] hover:underline"
            >
              <span>Source: pwioi.club/campus-life</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Verification Notice */}
        <div className="rounded-2xl bg-white border border-[#E4E2DA] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A515E]">
          <Info className="w-4 h-4 text-[#714B67] shrink-0 mt-0.5" />
          <p>
            Public statistics and facility details below are reproduced from{' '}
            <strong>pwioi.club/campus-life</strong> (verified {OFFICIAL_CAMPUS_LIFE.lastVerifiedAt})
            and should be reconfirmed with admissions before being treated as current intake figures.
          </p>
        </div>

        {/* Official Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {OFFICIAL_CAMPUS_LIFE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="bg-white rounded-2xl border border-[#E4E2DA] p-5 flex flex-col justify-between gap-3"
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#714B67]">
                {stat.value}
              </div>
              <div className="space-y-1.5">
                <p className="text-xs sm:text-sm font-medium text-[#0E1116]">{stat.label}</p>
                <DataStatusBadge status={stat.status} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Diversity & Hostel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Diversity */}
          <div className="rounded-3xl bg-gradient-to-br from-[#2B1726] via-[#4A2545] to-[#0D2E35] text-white p-7 sm:p-9 shadow-xl flex flex-col justify-between">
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
          </div>

          {/* Hostel Life (Bengaluru Campus Only) */}
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-7 sm:p-9 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F1EC] text-[#714B67] text-[11px] font-mono uppercase tracking-wider font-semibold mb-5">
              <Home className="w-3.5 h-3.5" />
              <span>Bengaluru Campus Only</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0E1116] mb-2">
              {OFFICIAL_CAMPUS_LIFE.hostelBengaluruOnly.title}
            </h2>
            {!showHostel ? (
              <div className="mt-5 p-5 rounded-2xl bg-[#F2F1EC] border border-[#E4E2DA] text-sm text-[#4A515E]">
                Hostel details published on the official site apply to{' '}
                <strong>Bengaluru Campus only</strong>. Switch to <strong>Bengaluru</strong> or{' '}
                <strong>All Campuses</strong> to inspect verified amenities.
              </div>
            ) : (
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFICIAL_CAMPUS_LIFE.hostelBengaluruOnly.amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1E242E] p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#017E84] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Dining, Sports & Infrastructure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Dining */}
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-6 sm:p-7">
            <div className="w-11 h-11 rounded-2xl bg-[#FF4D29]/10 text-[#FF4D29] flex items-center justify-center mb-4">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#0E1116] mb-3">
              {OFFICIAL_CAMPUS_LIFE.dining.title}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#4A515E] mb-5">
              {OFFICIAL_CAMPUS_LIFE.dining.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <div className="space-y-2 pt-4 border-t border-[#E4E2DA]">
              {OFFICIAL_CAMPUS_LIFE.dining.timings.map((t) => (
                <div key={t.meal} className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-[#0E1116]">{t.meal}</span>
                  <span className="font-mono text-[#714B67]">{t.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sports */}
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-6 sm:p-7">
            <div className="w-11 h-11 rounded-2xl bg-[#017E84]/10 text-[#017E84] flex items-center justify-center mb-4">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#0E1116] mb-3">Sports</h3>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_CAMPUS_LIFE.sports.map((sport) => (
                <span
                  key={sport}
                  className="px-3.5 py-2 rounded-full bg-[#FAFAF7] border border-[#E4E2DA] text-sm font-medium text-[#0E1116]"
                >
                  {sport}
                </span>
              ))}
            </div>
          </div>

          {/* Infrastructure */}
          <div className="rounded-3xl bg-white border border-[#E4E2DA] p-6 sm:p-7">
            <div className="w-11 h-11 rounded-2xl bg-[#714B67]/10 text-[#714B67] flex items-center justify-center mb-4">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#0E1116] mb-3">Infrastructure</h3>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_CAMPUS_LIFE.infrastructure.map((infra) => (
                <span
                  key={infra}
                  className="px-3.5 py-2 rounded-full bg-[#FAFAF7] border border-[#E4E2DA] text-sm font-medium text-[#0E1116]"
                >
                  {infra}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
