import React from 'react';
import { ExternalLink } from 'lucide-react';
import { OFFICIAL_SCHOOLS, OFFICIAL_URLS } from '../data/pwioiData';
import DataStatusBadge from './ui/DataStatusBadge';

export default function OfficialAcademicsSkills() {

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
      </div>
    </section>
  );
}
