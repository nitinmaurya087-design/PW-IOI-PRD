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
      className="relative min-h-[100svh] bg-[#07080B] text-white overflow-hidden flex flex-col justify-center"
    >
      {/* Background Real PWIOI Orientation 2026 Video — Dark Moody Mode with Center Spotlight */}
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
          className="w-full h-full object-cover opacity-88 brightness-[0.62] contrast-[1.08] saturate-[0.78] scale-[1.03]"
          aria-hidden="true"
        >
          <source src={SITE_CONFIG.media.heroVideoUrl} type="video/mp4" />
        </video>

        {/* Radial Center Spotlight: center stays gently visible/illuminated while all 4 sides fade into deep obsidian dark */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 62% at 50% 48%, rgba(7,8,11,0.06) 0%, rgba(7,8,11,0.36) 54%, rgba(7,8,11,0.78) 84%, #07080B 100%)',
          }}
        />

        {/* Soft subtle light glow right behind center text so 'PW Institute of Innovation' stays luminous */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 48% 38% at 50% 50%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.03) 45%, transparent 75%)',
          }}
        />

        {/* Deep Top & Bottom Edge Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080B]/70 via-transparent to-[#07080B]/92" />

        {/* Deep Left & Right Side Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080B]/62 via-transparent to-[#07080B]/62" />
      </motion.div>

      {/* Center Content — Crisp Light Focus Over Dark-Mode Video */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center pt-20 pb-12 flex flex-col items-center justify-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col items-center select-none"
        >
          <h1 className="font-hand font-bold text-8xl sm:text-[9.5rem] lg:text-[11rem] leading-[0.82] text-white drop-shadow-[0_14px_50px_rgba(0,0,0,0.85)]">
            PW
          </h1>
          <p className="font-hand font-bold text-4xl sm:text-6xl lg:text-7xl leading-none text-[#FACC15] text-center mt-2 drop-shadow-[0_10px_38px_rgba(250,204,21,0.28)]">
            Institute of Innovation
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 sm:mt-12"
        >
          <ShinyButton
            onClick={onExploreCampuses}
            size="lg"
            fillColor="#FACC15"
            labelColor="#07080B"
            accentColor="#F97316"
            accentSoftColor="#FEF08A"
            showSpeckle={false}
            showSheen={true}
            className="w-full sm:w-auto shadow-[0_10px_34px_rgba(250,204,21,0.24)]"
          >
            <span>Explore Campuses</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </ShinyButton>

          <ShinyButton
            onClick={onOpenVideoModal}
            size="lg"
            fillColor="#1E1B4B"
            labelColor="#F8FAFC"
            accentColor="#38BDF8"
            accentSoftColor="#A5B4FC"
            showSpeckle={false}
            showSheen={true}
            className="w-full sm:w-auto backdrop-blur-md shadow-[0_10px_34px_rgba(56,189,248,0.18)]"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            <span>Watch Our Story</span>
          </ShinyButton>
        </motion.div>
      </div>
    </section>
  );
}
