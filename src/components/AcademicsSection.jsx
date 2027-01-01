import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, BookOpen, Lightbulb, Target, Clock, Flag, PlayCircle } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];

// Rich opposite-side visual card for each year so ZERO row ever looks empty!
const YEAR_MEDIA = {
  1: {
    type: 'video',
    src: '/videos/orientation-2026.mp4',
    poster: '/images/events/real/bengaluru-1.jpg',
    tag: 'Year 01 · Orientation 2026',
    headline: 'Ship real products from Week 1.',
    stat: '3 Live Apps · 100+ DSA Problems',
  },
  2: {
    type: 'image',
    src: '/images/events/real/bengaluru-2.jpg',
    tag: 'Year 02 · Systems Architecture',
    headline: 'Scale APIs, databases & ML models.',
    stat: 'PostgreSQL · OS · PyTorch Foundations',
  },
  3: {
    type: 'video',
    src: '/videos/promptwars-ai.mp4',
    poster: '/images/events/real/bengaluru-4.jpg',
    tag: 'Year 03 · PROMPTWARS AI',
    headline: 'Build RAG pipelines & join industry teams.',
    stat: 'Agents · Cloud · Internship Track',
  },
  4: {
    type: 'image',
    src: '/images/events/real/bengaluru-1.jpg',
    tag: 'Year 04 · Residency & Launch',
    headline: 'Capstone defense & pre-placement residency.',
    stat: 'Startup Studio · Full-Time Launch',
  },
};

// Bold, clearly visible top-down mini car SVG (rotates smoothly with road tangent)
function MiniCarSVG() {
  return (
    <svg width="52" height="84" viewBox="0 0 52 84" fill="none" aria-hidden="true">
      {/* Headlight glow cones pointing forward (-Y) */}
      <path d="M14 14 L3 -20 L25 -20 Z" fill="url(#car-hl)" opacity="0.65" />
      <path d="M38 14 L27 -20 L49 -20 Z" fill="url(#car-hl)" opacity="0.65" />
      {/* Wheels */}
      <rect x="4" y="18" width="6" height="16" rx="2.5" fill="#0B0D12" stroke="#334155" strokeWidth="1" />
      <rect x="42" y="18" width="6" height="16" rx="2.5" fill="#0B0D12" stroke="#334155" strokeWidth="1" />
      <rect x="4" y="52" width="6" height="16" rx="2.5" fill="#0B0D12" stroke="#334155" strokeWidth="1" />
      <rect x="42" y="52" width="6" height="16" rx="2.5" fill="#0B0D12" stroke="#334155" strokeWidth="1" />
      {/* Car body */}
      <rect
        x="8"
        y="10"
        width="36"
        height="64"
        rx="13"
        fill="#FF4D29"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      {/* Racing stripe */}
      <rect x="23" y="12" width="6" height="60" fill="#FFFFFF" opacity="0.22" />
      {/* Cabin / roof */}
      <rect x="13" y="28" width="26" height="27" rx="7" fill="#0E1116" opacity="0.92" />
      {/* Windshield */}
      <path d="M15 27 L37 27 L34 18 L18 18 Z" fill="#93C5FD" opacity="0.92" />
      {/* Rear glass */}
      <path d="M16 56 L36 56 L33 63 L19 63 Z" fill="#64748B" opacity="0.7" />
      {/* Bright headlights */}
      <rect x="12" y="11" width="8" height="4" rx="2" fill="#FEF08A" />
      <rect x="32" y="11" width="8" height="4" rx="2" fill="#FEF08A" />
      {/* Taillights */}
      <rect x="12" y="69" width="8" height="3" rx="1.5" fill="#FCA5A5" />
      <rect x="32" y="69" width="8" height="3" rx="1.5" fill="#FCA5A5" />
      <defs>
        <linearGradient id="car-hl" x1="26" y1="14" x2="26" y2="-20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Smooth winding center-lane S-curve running directly down the middle gap between Stop Cards and Media Cards!
const S_CURVE_PATH =
  'M 500 22 ' +
  'C 420 120, 420 190, 500 265 ' +
  'C 580 340, 580 430, 500 505 ' +
  'C 420 580, 420 675, 500 745 ' +
  'C 580 815, 580 905, 500 978';

// Strictly SOT and SOM ONLY — School of Healthcare completely removed per PRD!
export default function AcademicsSection() {
  const [school, setSchool] = useState('SOT');
  const roadRef = useRef(null);
  const pathRef = useRef(null);
  const trailRef = useRef(null);
  const carRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const currentSchool = CURRICULUM[school];

  useEffect(() => {
    const road = roadRef.current;
    const path = pathRef.current;
    const trail = trailRef.current;
    const car = carRef.current;
    if (!road || !path || !trail || !car) return;

    const totalLen = path.getTotalLength();
    gsap.set(trail, { strokeDasharray: totalLen, strokeDashoffset: totalLen });

    const positionCarAt = (progress) => {
      const len = Math.max(0, Math.min(totalLen, progress * totalLen));
      const pt = path.getPointAtLength(len);
      const nextPt = path.getPointAtLength(Math.min(totalLen, len + 3));
      const angleDeg = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI + 90;

      car.style.left = `${(pt.x / 1000) * 100}%`;
      car.style.top = `${(pt.y / 1000) * 100}%`;
      car.style.transform = `translate(-50%, -50%) rotate(${angleDeg}deg)`;
    };

    // Always park the car clearly right at the START gate before scrolling!
    positionCarAt(0);

    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: road,
        start: 'top 52%',
        end: 'bottom 78%',
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(trail, { strokeDashoffset: totalLen * (1 - p) });
          positionCarAt(p);
        },
      });
      return () => st.kill();
    }, road);

    return () => ctx.revert();
  }, [school, shouldReduceMotion]);

  return (
    <section
      id="academics"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-[#231524] via-[#17212B] to-[#0D2B31] text-white overflow-x-clip"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-20 right-[-140px] w-[480px] h-[480px] rounded-full bg-[#2D31FA]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-32 left-[-140px] w-[460px] h-[460px] rounded-full bg-[#FF4D29]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D29] font-semibold mb-3">
              06 / 4-Year Road Journey
            </p>
            <h1 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-[#FDE047] leading-[1.0] drop-shadow-[0_8px_30px_rgba(253,224,71,0.26)]">
              Learn. Build. Grow.
            </h1>
            <p className="mt-4 text-white/70 max-w-xl text-sm sm:text-base leading-relaxed">
              The car is parked at the starting gate below — scroll down to drive it through all
              four years, with rich lab visuals &amp; videos opposite every stop.
            </p>
          </div>

          {/* School Switcher (Strictly SOT | SOM) */}
          <div className="inline-flex p-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-md self-start lg:self-auto">
            {['SOT', 'SOM'].map((code) => {
              const active = school === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSchool(code)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap ${
                    active ? 'text-[#0E1116]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="academics-curve-school-v2"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">
                    {code === 'SOT' ? 'School of Tech (SOT)' : 'School of Mgmt (SOM)'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CLEAR STARTING GATE BADGE (Car sits right below this BEFORE scrolling!) */}
        <div className="flex flex-col items-center mb-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF4D29] text-white text-xs font-mono font-bold uppercase tracking-[0.14em] shadow-lg shadow-[#FF4D29]/30">
            <span>START · YEAR 1</span>
            <span>↓ Scroll to Drive</span>
          </span>
        </div>

        {/* WINDING S-CURVE ROAD + RICH BALANCED 2-COLUMN STOPS */}
        <div ref={roadRef} className="relative pt-10 pb-10">
          {/* Desktop Winding S-Curve Highway down the center channel */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 pointer-events-none z-10 overflow-visible"
          >
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              {/* Shoulder */}
              <path
                d={S_CURVE_PATH}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="30"
                strokeLinecap="round"
              />
              {/* Asphalt */}
              <path
                ref={pathRef}
                d={S_CURVE_PATH}
                fill="none"
                stroke="#1B202B"
                strokeWidth="22"
                strokeLinecap="round"
              />
              {/* Dashed Lane Markings */}
              <path
                d={S_CURVE_PATH}
                fill="none"
                stroke="rgba(255,255,255,0.38)"
                strokeWidth="2"
                strokeDasharray="10 12"
                strokeLinecap="round"
              />
              {/* Animated Glowing Progress Trail */}
              <path
                ref={trailRef}
                d={S_CURVE_PATH}
                fill="none"
                stroke="url(#road-progress-grad-v2)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="road-progress-grad-v2" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2D31FA" />
                  <stop offset="55%" stopColor="#FF4D29" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
              </defs>
            </svg>

            {/* Clearly Visible Parked & Scroll-Driven Mini Car */}
            <div
              ref={carRef}
              className="absolute z-30 will-change-transform drop-shadow-[0_14px_30px_rgba(255,77,41,0.55)]"
              style={{
                left: '50%',
                top: '2.2%',
                transform: 'translate(-50%, -50%) rotate(180deg)',
              }}
            >
              <MiniCarSVG />
            </div>
          </div>

          {/* Mobile left rail indicator */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-0 bottom-0 left-3 w-1.5 rounded-full bg-gradient-to-b from-[#2D31FA] via-[#FF4D29] to-[#34D399] opacity-75"
          />

          {/* Balanced 2-Column Alternating Stop Rows — ZERO EMPTY SPACE! */}
          <div className="relative z-20 space-y-16 lg:space-y-24 pl-8 lg:pl-0">
            {currentSchool.years.map((yr, idx) => {
              const isReversed = idx % 2 === 1;
              const isLast = idx === currentSchool.years.length - 1;
              const media = YEAR_MEDIA[yr.year] || YEAR_MEDIA[1];

              return (
                <motion.div
                  key={`${school}-stop-${yr.year}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-20 items-stretch"
                >
                  {/* Curriculum Card Column */}
                  <article
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-2 lg:col-start-8' : 'lg:order-1'
                    } rounded-3xl border border-white/15 bg-[#141821]/95 backdrop-blur-md p-6 sm:p-7 shadow-2xl hover:border-[#FF4D29]/50 transition-colors`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${
                          isLast ? 'bg-[#0F8A5F] text-white' : 'bg-[#FF4D29] text-white'
                        }`}
                      >
                        {isLast && <Flag className="w-3 h-3" />}
                        Stop 0{yr.year} / 04
                      </span>
                      <span className="text-[11px] font-mono text-white/50">
                        {isLast ? 'Finish Line' : `Year ${yr.year} Milestone`}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white leading-tight">
                      {yr.title}
                    </h2>
                    <p className="text-sm text-white/70 mt-2 mb-5">{yr.focus}</p>

                    <div className="space-y-4">
                      {yr.semesters.map((sem) => (
                        <div
                          key={sem.sem}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <h3 className="font-display font-bold text-base text-white">
                              {sem.title}
                            </h3>
                            {sem.status === 'review' ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 text-[10px] font-mono font-semibold">
                                <Clock className="w-3 h-3" />
                                In review
                              </span>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#0F8A5F]/15 text-[#34D399] text-[10px] font-mono font-semibold">
                                {sem.modules.length} modules
                              </span>
                            )}
                          </div>

                          {sem.status === 'review' ? (
                            <p className="text-xs text-white/60 leading-relaxed">
                              Syllabus currently being finalized with industry mentors and hiring
                              partners.
                            </p>
                          ) : (
                            <div className="space-y-2.5">
                              {sem.modules.map((mod) => (
                                <div
                                  key={mod.name}
                                  className="rounded-xl border border-white/8 bg-[#0E1116]/75 p-3"
                                >
                                  <h4 className="font-display font-bold text-sm text-white mb-1.5">
                                    {mod.name}
                                  </h4>
                                  <div className="space-y-1 text-xs text-white/75 leading-relaxed">
                                    <p className="flex items-start gap-2">
                                      <BookOpen className="w-3.5 h-3.5 text-[#6D71FF] shrink-0 mt-0.5" />
                                      <span>
                                        <strong className="text-white/95">What:</strong> {mod.what}
                                      </span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                      <Lightbulb className="w-3.5 h-3.5 text-[#FF7A5C] shrink-0 mt-0.5" />
                                      <span>
                                        <strong className="text-white/95">Why:</strong> {mod.why}
                                      </span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                      <Target className="w-3.5 h-3.5 text-[#34D399] shrink-0 mt-0.5" />
                                      <span>
                                        <strong className="text-white/95">Outcomes:</strong>{' '}
                                        {mod.outcomes}
                                      </span>
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {sem.mentors.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                              {sem.mentors.map((mentor) => (
                                <a
                                  key={mentor.name}
                                  href={mentor.linkedin}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`View ${mentor.name} on LinkedIn`}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/8 hover:bg-white hover:text-[#0E1116] border border-white/12 text-[11px] font-medium text-white transition-colors"
                                >
                                  <span>{mentor.name}</span>
                                  <Linkedin className="w-3 h-3 shrink-0" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>

                  {/* Opposite-Side Rich Full-Height Visual Media Card (Video / Photo) */}
                  <div
                    className={`lg:col-span-5 flex ${
                      isReversed ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-8'
                    }`}
                  >
                    <div className="group relative w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] rounded-3xl overflow-hidden border border-white/15 bg-[#151922] shadow-2xl">
                      {media.type === 'video' ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          poster={media.poster}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        >
                          <source src={media.src} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          src={media.src}
                          alt={media.headline}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/30 to-transparent" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white">
                          {media.type === 'video' && (
                            <PlayCircle className="w-3.5 h-3.5 text-[#FF4D29]" />
                          )}
                          {media.tag}
                        </span>
                      </div>

                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <h3 className="font-hand font-bold text-3xl sm:text-4xl leading-tight mb-1.5">
                          {media.headline}
                        </h3>
                        <p className="text-xs font-mono text-[#FF7A5C] font-semibold">
                          {media.stat}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* FINISH GATE BADGE */}
        <div className="flex flex-col items-center mt-2">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0F8A5F] text-white text-xs font-mono font-bold uppercase tracking-[0.14em] shadow-lg shadow-[#0F8A5F]/30">
            <Flag className="w-3.5 h-3.5" />
            <span>FINISH · CAREER LAUNCH READY</span>
          </span>
        </div>
      </div>
    </section>
  );
}
