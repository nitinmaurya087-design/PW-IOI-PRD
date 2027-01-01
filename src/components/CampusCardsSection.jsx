import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, Users, Layers, Calendar, ChevronDown } from 'lucide-react';
import { CAMPUSES } from '../data/campuses';
import Tilt3DCard from './ui/Tilt3DCard';
import ShinyButton from './ui/ShinyButton';

gsap.registerPlugin(ScrollTrigger);

const CAMPUS_ACCENTS = {
  bengaluru: {
    text: 'text-[#FF6B4A]',
    border: 'border-[#FF4D29]/45',
    glow: 'from-[#FF4D29]/22 via-[#714B67]/12 to-transparent',
    pill: 'bg-[#FF4D29]/15 text-[#FF9B85] border-[#FF4D29]/30',
    activeCard: 'bg-gradient-to-br from-[#2A141A] to-[#0E1116] border-[#FF4D29]/60 shadow-[0_0_28px_rgba(255,77,41,0.22)]',
    accentHex: '#FF4D29',
    softHex: '#FF9253',
  },
  noida: {
    text: 'text-[#2DD4BF]',
    border: 'border-[#2DD4BF]/40',
    glow: 'from-[#017E84]/25 via-[#2DD4BF]/10 to-transparent',
    pill: 'bg-[#2DD4BF]/15 text-[#99F6E4] border-[#2DD4BF]/30',
    activeCard: 'bg-gradient-to-br from-[#0A2528] to-[#0E1116] border-[#2DD4BF]/60 shadow-[0_0_28px_rgba(45,212,191,0.20)]',
    accentHex: '#017E84',
    softHex: '#5EEAD4',
  },
  pune: {
    text: 'text-[#A5B4FC]',
    border: 'border-[#818CF8]/40',
    glow: 'from-[#4F46E5]/25 via-[#7C3AED]/12 to-transparent',
    pill: 'bg-[#6366F1]/18 text-[#C7D2FE] border-[#818CF8]/30',
    activeCard: 'bg-gradient-to-br from-[#171636] to-[#0E1116] border-[#818CF8]/60 shadow-[0_0_28px_rgba(129,140,248,0.22)]',
    accentHex: '#6366F1',
    softHex: '#C4B5FD',
  },
  lucknow: {
    text: 'text-[#FDE047]',
    border: 'border-[#FACC15]/40',
    glow: 'from-[#CA8A04]/22 via-[#F59E0B]/10 to-transparent',
    pill: 'bg-[#FACC15]/15 text-[#FEF08A] border-[#FACC15]/30',
    activeCard: 'bg-gradient-to-br from-[#28200A] to-[#0E1116] border-[#FACC15]/60 shadow-[0_0_28px_rgba(250,204,21,0.20)]',
    accentHex: '#F59E0B',
    softHex: '#FEF08A',
  },
};

export default function CampusCardsSection({ activeCampus, onSelectCampus }) {
  const containerRef = useRef(null);
  const [inViewId, setInViewId] = useState(CAMPUSES[0].id);

  // Sync scroll jump when user clicks top Campus Switcher
  useEffect(() => {
    if (activeCampus && activeCampus !== 'all') {
      const target = document.getElementById(`campus-story-${activeCampus}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeCampus]);

  // GSAP ScrollTrigger cinematic clip-path reveal + active campus spy
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      CAMPUSES.forEach((campus) => {
        const block = document.getElementById(`campus-story-${campus.id}`);
        if (!block) return;

        // Track which campus is currently in the viewport
        ScrollTrigger.create({
          trigger: block,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setInViewId(campus.id),
          onEnterBack: () => setInViewId(campus.id),
        });

        if (prefersReduced) return;

        const media = block.querySelector('.campus-reveal-media');
        const img = block.querySelector('.campus-reveal-img');
        const copy = block.querySelector('.campus-reveal-copy');

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(12% 0% 12% 0% round 28px)', opacity: 0.6 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 85%',
                end: 'top 35%',
                scrub: 0.6,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: block,
                start: 'top 90%',
                end: 'bottom 20%',
                scrub: 0.6,
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToCampus = (id) => {
    const el = document.getElementById(`campus-story-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={containerRef}
      id="campuses"
      className="relative py-16 sm:py-24 bg-[#07080B] text-white overflow-x-clip"
    >
      {/* Ambient Dark Plum + Teal Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[520px] h-[520px] rounded-full bg-[#714B67]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-64 right-0 w-[480px] h-[480px] rounded-full bg-[#017E84]/18 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF4D29] font-semibold mb-3">
              01 / Campus Discovery
            </p>
            <h1 className="font-hand font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.0]">
              Four Campuses.
              <br />
              <span className="text-[#FDE047]">One Community.</span>
            </h1>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-white/70 max-w-md text-sm sm:text-base leading-relaxed lg:text-right">
              Scroll down to explore all four PWIOI hubs in detail — or jump straight to any city
              below.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/60">
              <span>Scroll to explore all 4</span>
              <ChevronDown className="w-4 h-4 text-[#FDE047] animate-bounce" />
            </span>
          </div>
        </div>

        {/* Jump Index Strip (Highlights Live with City Color Glow as You Scroll!) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-16 sm:mb-20">
          {CAMPUSES.map((c, idx) => {
            const isCurrent = inViewId === c.id;
            const accent = CAMPUS_ACCENTS[c.id] || CAMPUS_ACCENTS.bengaluru;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToCampus(c.id)}
                className={`text-left rounded-2xl p-4 border transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? `${accent.activeCard} text-white`
                    : 'bg-white/[0.04] text-white/85 border-white/10 hover:bg-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      isCurrent ? accent.text : 'text-white/50'
                    }`}
                  >
                    0{idx + 1} / {c.code}
                  </span>
                  <span className="text-[10px] font-mono text-white/55">
                    {c.students} students
                  </span>
                </div>
                <div className="font-display font-bold text-lg">{c.name}</div>
              </button>
            );
          })}
        </div>

        {/* Scroll-Based Alternating Full Campus Stories */}
        <div className="space-y-20 sm:space-y-28">
          {CAMPUSES.map((campus, idx) => {
            const reverse = idx % 2 === 1;
            const isGlobalActive = activeCampus === campus.id;
            const accent = CAMPUS_ACCENTS[campus.id] || CAMPUS_ACCENTS.bengaluru;
            return (
              <article
                key={campus.id}
                id={`campus-story-${campus.id}`}
                className={`relative rounded-[32px] p-5 sm:p-8 lg:p-10 border border-white/10 bg-gradient-to-br ${accent.glow} backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-32`}
              >
                {/* Media Column with GSAP clip-path + scale lens reveal & 3D Tilt */}
                <div
                  className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Tilt3DCard maxTilt={4} className="rounded-[24px]">
                    <div
                      className={`campus-reveal-media relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#0E1116] border ${accent.border} shadow-2xl`}
                    >
                      <img
                        src={campus.image}
                        onError={(e) => {
                          e.currentTarget.src = campus.fallbackImage;
                        }}
                        alt={`PW Institute of Innovation ${campus.name} campus`}
                        loading="lazy"
                        className="campus-reveal-img w-full h-full object-cover will-change-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-transparent to-transparent" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-[#07080B]/80 backdrop-blur-md text-white text-[11px] font-mono font-semibold border border-white/15">
                          0{idx + 1} · {campus.code}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-mono">
                          {campus.coordinates}
                        </span>
                      </div>

                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                          {campus.name}
                        </h2>
                        <span className={`text-xs font-mono font-semibold ${accent.text}`}>
                          {campus.state}
                        </span>
                      </div>
                    </div>
                  </Tilt3DCard>
                </div>

                {/* Details Column */}
                <div
                  className={`campus-reveal-copy lg:col-span-5 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.16em] font-semibold ${accent.text}`}
                    >
                      Campus 0{idx + 1} / 0{CAMPUSES.length}
                    </span>
                    {isGlobalActive && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-semibold">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className={`font-hand font-bold text-4xl sm:text-5xl leading-tight ${accent.text}`}>
                    PWIOI {campus.name}
                  </h3>

                  <p className="flex items-start gap-2 text-sm text-white/65 mt-2.5 mb-5">
                    <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${accent.text}`} />
                    <span>{campus.address}</span>
                  </p>

                  <p className="text-base sm:text-lg font-medium text-white/95 leading-snug mb-3">
                    {campus.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-6">
                    {campus.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 py-4 px-2 rounded-2xl bg-white/[0.05] border border-white/12 mb-6 text-center backdrop-blur-md">
                    <div>
                      <div className="font-display font-bold text-xl sm:text-2xl text-white flex items-center justify-center gap-1">
                        <Users className={`w-4 h-4 ${accent.text}`} />
                        {campus.students}
                      </div>
                      <div className="text-[11px] font-mono text-white/55 mt-0.5">Students</div>
                    </div>
                    <div className="border-x border-white/12">
                      <div className="font-display font-bold text-xl sm:text-2xl text-white flex items-center justify-center gap-1">
                        <Layers className={`w-4 h-4 ${accent.text}`} />
                        {campus.clubsCount}
                      </div>
                      <div className="text-[11px] font-mono text-white/55 mt-0.5">Clubs</div>
                    </div>
                    <div>
                      <div className="font-display font-bold text-xl sm:text-2xl text-white flex items-center justify-center gap-1">
                        <Calendar className={`w-4 h-4 ${accent.text}`} />
                        {campus.upcomingEventsCount}
                      </div>
                      <div className="text-[11px] font-mono text-white/55 mt-0.5">Upcoming</div>
                    </div>
                  </div>

                  {/* Facility Tags */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {campus.highlights.map((h) => (
                      <span
                        key={h}
                        className={`px-3 py-1 rounded-full border text-xs font-medium ${accent.pill}`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Primary Action */}
                  <ShinyButton
                    onClick={() => onSelectCampus(campus.id, true)}
                    size="md"
                    fillColor="#11131A"
                    accentColor={accent.accentHex}
                    accentSoftColor={accent.softHex}
                    className="w-full sm:w-auto"
                  >
                    <span>Explore {campus.name} Events &amp; Feed</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </ShinyButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
