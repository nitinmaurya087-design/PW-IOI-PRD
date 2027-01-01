import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, GraduationCap, Briefcase, Tag, MoveHorizontal } from 'lucide-react';
import { MENTORS } from '../data/mentors';

const FEATURED_LEADERS = [
  {
    id: 'scroll-lead-gopal',
    name: 'Gopal Sharma',
    photo: '/images/mentors/real/Gopal-Sharma.jpg',
    roleCompany: 'Chief Operating Officer · PW & PWIOI',
    education: 'Gold Medalist, IIT-BHU',
    experience: 'COO at Physics Wallah',
    tags: ['Leadership', 'Education'],
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
  {
    id: 'scroll-lead-fraz',
    name: 'Mohammad Fraz',
    photo: '/images/mentors/real/Mohammad-Fraz.jpg',
    roleCompany: 'Head of Academics · PWIOI',
    education: 'DTU Delhi',
    experience: 'Ex-Google SDE · Founder, LearnYard',
    tags: ['Academics', 'Engineering'],
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
  {
    id: 'scroll-lead-sapna',
    name: 'Dr. Sapna Nibsaiya',
    photo: '/images/mentors/real/Dr-Sapna-Nibsaiya.jpg',
    roleCompany: 'Head, School of Management',
    education: 'PWIOI Leadership',
    experience: 'School of Management',
    tags: ['Management', 'Strategy'],
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
];

const ALL_SCROLL_MENTORS = [...FEATURED_LEADERS, ...MENTORS];

gsap.registerPlugin(ScrollTrigger);

// Awwwards-grade Pinned Horizontal Scroll Gallery (GSAP ScrollTrigger + Lenis)
// On desktop: vertical scroll smoothly glides all 24 mentor cards horizontally.
// On mobile / reduced-motion: tactile native horizontal swipe with scroll snap.
export default function MentorsScrollGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const currentIdx = Math.min(ALL_SCROLL_MENTORS.length, Math.max(1, Math.round(progress * (ALL_SCROLL_MENTORS.length - 1)) + 1));

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-[#0E1116] text-white overflow-hidden py-16 md:py-0 md:h-[100svh] flex flex-col justify-center"
    >
      {/* Subtle architectural background */}
      <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/3 w-[520px] h-[520px] rounded-full bg-[#FF4D29]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top Header Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D29] font-semibold mb-2">
            Scroll to glide · {ALL_SCROLL_MENTORS.length} Leaders &amp; Mentors
          </p>
          <h3 className="font-hand font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
            Industry Mentors Gallery
          </h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-white/60">
            <span>Scroll down to slide</span>
            <MoveHorizontal className="w-4 h-4 text-[#FF4D29]" />
          </span>
          <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 font-mono text-xs font-semibold text-white">
            {String(currentIdx).padStart(2, '0')} / {ALL_SCROLL_MENTORS.length}
          </span>
        </div>
      </div>

      {/* Horizontal Track (GSAP-pinned on md+, native swipe on mobile) */}
      <div className="relative z-10 w-full overflow-x-auto md:overflow-visible no-scrollbar px-4 sm:px-6 lg:px-12 snap-x snap-mandatory md:snap-none">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 w-max will-change-transform pb-4 md:pb-0"
        >
          {ALL_SCROLL_MENTORS.map((m, idx) => (
            <article
              key={m.id}
              className="group relative w-[270px] sm:w-[300px] lg:w-[320px] shrink-0 snap-center rounded-3xl overflow-hidden bg-[#161A23] border border-white/12 hover:border-[#FF4D29]/60 transition-colors duration-300 flex flex-col shadow-2xl"
            >
              {/* Tall Portrait */}
              <div className="relative h-[260px] sm:h-[290px] w-full overflow-hidden bg-[#1D222D]">
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161A23] via-transparent to-transparent" />

                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md border border-white/15 font-mono text-[11px] font-semibold text-white">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${m.name} profile on LinkedIn`}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0E1116]/75 hover:bg-[#FF4D29] backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              {/* Clean Uniform 3-Line Metadata */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-xl text-white tracking-tight truncate">
                    {m.name}
                  </h4>
                  <div className="mt-3 space-y-2 text-xs">
                    <p className="flex items-center gap-2 text-white/90 font-medium truncate">
                      <Briefcase className="w-3.5 h-3.5 text-white/50 shrink-0" />
                      <span className="truncate">{m.roleCompany}</span>
                    </p>
                    <p className="flex items-center gap-2 text-white/65 truncate">
                      <GraduationCap className="w-3.5 h-3.5 text-white/40 shrink-0" />
                      <span className="truncate">{m.education}</span>
                    </p>
                    <p className="flex items-center gap-2 text-[#FF7A5C] font-mono text-[11px] truncate">
                      <Tag className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{m.mentorsIn}</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Horizontal Progress Rail */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 hidden md:block">
        <div className="h-[2px] w-full bg-white/12 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#2D31FA] to-[#FF4D29] transition-[width] duration-75 ease-out"
            style={{ width: `${Math.max(4, progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
