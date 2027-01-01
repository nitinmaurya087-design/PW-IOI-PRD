import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import ShinyButton from './ui/ShinyButton';

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection({ onExploreCampuses, onOpenVideoModal }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] bg-[#0B0D12] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Background Real PWIOI Orientation 2026 Video */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: mediaY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={SITE_CONFIG.media.heroPosterUrl}
          className="w-full h-full object-cover opacity-70 scale-[1.03]"
          aria-hidden="true"
        >
          <source src={SITE_CONFIG.media.heroVideoUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B1726]/72 via-[#0B0D12]/35 to-[#017E84]/45" />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-20 shrink-0" />

      {/* ONE Clean Vertical Flex Column — Zero Overlap on Any Screen Height! */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center my-auto py-10 flex flex-col items-center justify-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-center select-none"
        >
          <h1 className="font-hand font-bold text-8xl sm:text-[9.5rem] lg:text-[11rem] leading-[0.82] text-white/90 drop-shadow-[0_10px_40px_rgba(0,0,0,0.55)]">
            PW
          </h1>
          <p className="font-hand font-bold text-4xl sm:text-6xl lg:text-7xl leading-none text-[#FDE047]/90 text-center mt-2 drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
            Institute of Innovation
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 sm:mt-12"
        >
          <ShinyButton onClick={onExploreCampuses} size="lg" className="w-full sm:w-auto">
            <span>Explore Campuses</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </ShinyButton>

          <ShinyButton
            onClick={onOpenVideoModal}
            size="lg"
            fillColor="#161A24"
            accentColor="#2D31FA"
            accentSoftColor="#818CF8"
            className="w-full sm:w-auto"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>Watch Our Story</span>
          </ShinyButton>
        </motion.div>
      </div>

      {/* Bottom Hairline Bar: CENTERED Stats (No sound/pause clutter!) */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full pb-8 pt-6 border-t border-white/15">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-5 max-w-4xl mx-auto text-center">
          {[
            { value: '820+', label: 'Students' },
            { value: '4', label: 'Campuses' },
            { value: '28', label: 'Student Clubs' },
            { value: '24', label: 'Industry Mentors' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-hand font-bold text-3xl sm:text-4xl tracking-tight text-white">
                {stat.value}
              </div>
              <div className="text-xs font-mono uppercase tracking-[0.12em] text-white/65 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
