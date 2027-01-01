import React, { useState } from 'react';
import { BookOpen, Info, ExternalLink, Layers } from 'lucide-react';
import { OFFICIAL_SCHOOLS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';

const DEMO_SEMESTERS = {
  1: ['Sem 1: Programming Foundations & Web Core (Demo)', 'Sem 2: DSA Essentials & UI Prototyping (Demo)'],
  2: ['Sem 3: Systems, SQL & API Engineering (Demo)', 'Sem 4: Applied ML & Product Analytics (Demo)'],
  3: ['Sem 5: LLMs, Cloud & DevOps Pipelines (Demo)', 'Sem 6: Industry Internship Preparation (Demo)'],
  4: ['Sem 7: Capstone Engineering Studio (Demo)', 'Sem 8: Pre-Placement Residency (Demo)'],
};

export default function OfficialAcademicsSkills() {
  const [selectedYear, setSelectedYear] = useState(1);

  return (
    <section className="relative py-16 sm:py-24 bg-[#07080B] text-white border-t border-white/10 overflow-hidden">
      {/* Subtle Ambient Color Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/4 w-[480px] h-[480px] rounded-full bg-[#714B67]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-[#017E84]/18 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Schools Overview */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#2DD4BF] font-semibold mb-2">
                Official Schools &amp; Core Skillsets
              </p>
              <h2 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#FDE047] leading-[1.02] drop-shadow-[0_6px_26px_rgba(253,224,71,0.22)]">
                3 Schools · 3 Programs · 30+ Faculty
              </h2>
            </div>
            <a
              href={OFFICIAL_URLS.skills}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-white/70 hover:text-[#FDE047] transition-colors shrink-0"
            >
              <span>Source: pwioi.club/showcase/skills</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Sleek High-Contrast Black & White 3-Box Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICIAL_SCHOOLS.map((school, idx) => {
              const isInverted = idx === 1; // Center box pure crisp white/black contrast
              return (
                <article
                  key={school.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-300 shadow-2xl border ${
                    isInverted
                      ? 'bg-white text-[#07080B] border-white hover:shadow-[0_0_36px_rgba(255,255,255,0.18)]'
                      : 'bg-[#0E1116] text-white border-white/20 hover:border-white/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold tracking-wider ${
                          isInverted
                            ? 'bg-[#07080B] text-white'
                            : 'bg-white text-[#07080B]'
                        }`}
                      >
                        {school.id}
                      </span>
                      <DataStatusBadge
                        status={school.dataStatus}
                        tone={isInverted ? 'light' : 'dark'}
                      />
                    </div>
                    <h3 className="font-display font-bold text-2xl leading-tight">
                      {school.name}
                    </h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {school.focusAreas.map((area) => (
                        <span
                          key={area}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                            isInverted
                              ? 'bg-[#07080B]/[0.05] text-[#07080B] border-[#07080B]/15'
                              : 'bg-white/[0.06] text-white/90 border-white/15'
                          }`}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                  {school.notes && (
                    <p
                      className={`text-[11px] pt-4 border-t leading-relaxed ${
                        isInverted
                          ? 'border-[#07080B]/15 text-[#4A515E]'
                          : 'border-white/15 text-white/60'
                      }`}
                    >
                      {school.notes}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Interactive Demo Year / Semester Explorer in Matching Dark Obsidian Style */}
        <div className="rounded-3xl bg-[#0E1116] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-2xl text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#FDE047]" />
                <span>Year &amp; Semester Explorer</span>
              </h3>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Interactive curriculum preview demonstrating year-by-year progression.
              </p>
            </div>
            <DataStatusBadge status="demo" tone="dark" compact={false} />
          </div>

          <div className="rounded-2xl bg-[#FDE047]/10 border border-[#FDE047]/25 p-3.5 flex items-start gap-2.5 text-xs text-[#FEF08A]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Detailed semester curriculum requires official academic verification.</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer min-h-[40px] transition-all ${
                  selectedYear === yr
                    ? 'bg-[#FDE047] text-[#07080B] border-[#FDE047]'
                    : 'bg-white/[0.05] text-white/80 border-white/15 hover:bg-white/[0.12]'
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
                className="p-4 rounded-2xl bg-white/[0.05] border border-white/12 flex items-center gap-3 text-white/90"
              >
                <BookOpen className="w-5 h-5 text-[#2DD4BF] shrink-0" />
                <span className="text-sm font-medium">{sem}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
