import React from 'react';
import { Linkedin, Sparkles } from 'lucide-react';
import { LEADERSHIP, MENTORS } from '../data/mentors';
import MentorsScrollGallery from './MentorsScrollGallery';

export default function MentorsSection() {
  const marqueeMembers = [...LEADERSHIP, ...MENTORS.slice(0, 9)];

  return (
    <section id="mentors" className="relative w-full overflow-x-clip bg-white border-t border-[#E4E2DA]">
      {/* Part 1: Editorial Team Marquee Header & Ribbon */}
      <div className="relative pt-16 sm:pt-24 pb-16 sm:pb-20 max-w-7xl mx-auto">
        <div className="mx-auto mb-14 flex max-w-4xl flex-col items-center px-4 sm:px-6 text-center">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2D31FA] text-white shadow-lg shadow-[#2D31FA]/20">
            <Sparkles className="w-5 h-5" />
          </div>

          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold mb-3">
            07 / Leadership &amp; Mentors
          </p>

          <h2 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#0E1116] leading-[1.02]">
            Meet the builders guiding PWIOI.
          </h2>

          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#5F6672] leading-relaxed">
            Core SOT &amp; SOM leadership plus 24 verified practitioners from IITs, IIMs, Google,
            Amazon, Razorpay, and high-growth startups — hover any portrait to bring it into color.
          </p>
        </div>

        {/* Infinite Grayscale-to-Color Editorial Marquee */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-16 sm:w-28 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-16 sm:w-28 bg-gradient-to-l from-white to-transparent" />

          <div className="animate-team-marquee py-2 px-4">
            {[...marqueeMembers, ...marqueeMembers].map((member, idx) => (
              <article
                key={`${member.id}-${idx}`}
                className="group relative w-60 sm:w-64 shrink-0 overflow-hidden rounded-2xl bg-[#F2F1EC] border border-[#E4E2DA] shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                  <img
                    alt={member.name}
                    src={member.photo}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl bg-white/90 backdrop-blur-md p-3 border border-white/60 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm sm:text-base text-[#0E1116] truncate">
                          {member.name}
                        </h3>
                        <p className="text-[11px] text-[#5F6672] truncate mt-0.5">
                          {member.roleCompany}
                        </p>
                      </div>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${member.name} on LinkedIn`}
                        className="w-8 h-8 rounded-lg bg-[#F2F1EC] hover:bg-[#0E1116] hover:text-white flex items-center justify-center text-[#0E1116] transition-colors shrink-0"
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Centered Leadership Quote Spotlight */}
        <div className="mx-auto mt-16 max-w-3xl px-4 sm:px-6 text-center">
          <p className="font-display font-medium text-lg sm:text-2xl text-[#0E1116] leading-relaxed tracking-tight">
            “Students don’t learn innovation from slides alone — they learn by shipping real
            systems beside mentors who have built them in production.”
          </p>
          <div className="mt-6 flex flex-col items-center gap-2.5">
            <img
              alt={LEADERSHIP[0].name}
              src={LEADERSHIP[0].photo}
              loading="lazy"
              className="h-14 w-14 rounded-full object-cover object-top border-2 border-[#FF4D29]/30"
            />
            <div>
              <p className="font-display font-bold text-sm text-[#0E1116]">{LEADERSHIP[0].name}</p>
              <p className="text-xs font-mono text-[#5F6672]">
                COO · PW Institute of Innovation · IIT-BHU
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Pinned GSAP Horizontal Scroll Gallery for All 24 Mentors */}
      <MentorsScrollGallery />
    </section>
  );
}
