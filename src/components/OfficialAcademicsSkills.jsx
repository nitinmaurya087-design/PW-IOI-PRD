import React, { useState } from 'react';
import { BookOpen, Info, ExternalLink, Layers } from 'lucide-react';
import { OFFICIAL_SCHOOLS, OFFICIAL_CORE_SKILLSETS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';
import PanoramicSpreadHero from './ui/PanoramicSpreadHero';

const DOMAIN_IMAGES = [
  '/images/clubs/real/tech-1.jpg',
  '/images/events/real/bengaluru-4.jpg',
  '/images/clubs/real/robotics-1.jpg',
  '/images/events/real/bengaluru-2.jpg',
  '/images/events/real/lucknow-2.jpg',
  '/images/clubs/real/content-1.jpg',
  '/images/clubs/real/business-1.jpg',
  '/images/events/real/noida-1.jpg',
];

const DEMO_SEMESTERS = {
  1: ['Sem 1: Programming Foundations & Web Core (Demo)', 'Sem 2: DSA Essentials & UI Prototyping (Demo)'],
  2: ['Sem 3: Systems, SQL & API Engineering (Demo)', 'Sem 4: Applied ML & Product Analytics (Demo)'],
  3: ['Sem 5: LLMs, Cloud & DevOps Pipelines (Demo)', 'Sem 6: Industry Internship Preparation (Demo)'],
  4: ['Sem 7: Capstone Engineering Studio (Demo)', 'Sem 8: Pre-Placement Residency (Demo)'],
};

export default function OfficialAcademicsSkills() {
  const [schoolFilter, setSchoolFilter] = useState('ALL');
  const [selectedYear, setSelectedYear] = useState(1);

  const visibleSkillsets =
    schoolFilter === 'ALL'
      ? OFFICIAL_CORE_SKILLSETS
      : OFFICIAL_CORE_SKILLSETS.filter((s) => s.school === schoolFilter);

  return (
    <section className="py-16 sm:py-24 bg-[#FAFAF7] text-[#0E1116] border-t border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Schools Overview */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#714B67] font-semibold mb-2">
                Official Schools &amp; Core Skillsets
              </p>
              <h2 className="font-hand font-bold text-5xl sm:text-6xl text-[#0E1116] leading-[1.02]">
                3 Schools · 3 Programs · 30+ Faculty
              </h2>
            </div>
            <a
              href={OFFICIAL_URLS.skills}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#017E84] hover:underline"
            >
              <span>Source: pwioi.club/showcase/skills</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICIAL_SCHOOLS.map((school) => (
              <article
                key={school.id}
                className="bg-white rounded-3xl border border-[#E4E2DA] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#F2F1EC] text-[#714B67] font-mono text-[11px] font-bold">
                      {school.id}
                    </span>
                    <DataStatusBadge status={school.dataStatus} />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#0E1116]">{school.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {school.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-full bg-[#FAFAF7] border border-[#E4E2DA] text-xs text-[#4A515E]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
                {school.notes && (
                  <p className="text-[11px] text-[#5F6672] pt-3 border-t border-[#E4E2DA]">
                    {school.notes}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Interactive Demo Year / Semester Explorer with Required Verification Notice */}
        <div className="rounded-3xl bg-white border border-[#E4E2DA] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-2xl text-[#0E1116] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#FF4D29]" />
                <span>Year &amp; Semester Explorer</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6672] mt-1">
                Interactive curriculum preview demonstrating year-by-year progression.
              </p>
            </div>
            <DataStatusBadge status="demo" compact={false} />
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Detailed semester curriculum requires official academic verification.</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer min-h-[40px] ${
                  selectedYear === yr
                    ? 'bg-[#0E1116] text-white border-[#0E1116]'
                    : 'bg-[#FAFAF7] text-[#4A515E] border-[#E4E2DA]'
                }`}
              >
                Year {yr}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEMO_SEMESTERS[selectedYear].map((sem) => (
              <div
                key={sem}
                className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E4E2DA] flex items-center gap-3"
              >
                <BookOpen className="w-5 h-5 text-[#714B67] shrink-0" />
                <span className="text-sm font-medium text-[#0E1116]">{sem}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All 12 Official Core Skillsets Domains — Panoramic 3D Spread Hero */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-hand font-bold text-4xl sm:text-5xl text-[#714B67]">
                12 Verified Core Skillsets Domains
              </h3>
              <p className="text-sm text-[#5F6672] mt-1">
                Extracted directly from pwioi.club/showcase/skills — scroll below to unspool the 3D
                polaroid spread.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {['ALL', 'SOT', 'SOM'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSchoolFilter(key)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border cursor-pointer min-h-[38px] ${
                    schoolFilter === key
                      ? 'bg-[#714B67] text-white border-[#714B67]'
                      : 'bg-white text-[#4A515E] border-[#E4E2DA]'
                  }`}
                >
                  {key === 'ALL' ? 'All Domains' : key}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <PanoramicSpreadHero
          eyebrow={schoolFilter === 'ALL' ? 'SOT & SOM Core Skillsets' : `${schoolFilter} Domains`}
          title="12 Core Skillsets."
          description="Scroll to unspool every verified PWIOI skill domain across engineering, AI, data, product, marketing, and leadership."
          items={visibleSkillsets.slice(0, 8).map((dom, idx) => ({
            src: DOMAIN_IMAGES[idx % DOMAIN_IMAGES.length],
            alt: dom.domain,
            badge: dom.school,
            title: dom.domain,
            subtitle: dom.skills.slice(0, 3).join(' · '),
          }))}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap gap-2 justify-center">
          {visibleSkillsets.map((dom) => (
            <span
              key={dom.domain}
              className="px-3.5 py-2 rounded-full bg-white border border-[#E4E2DA] text-xs font-medium text-[#0E1116]"
            >
              <strong className="text-[#714B67]">{dom.school}</strong> · {dom.domain}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
