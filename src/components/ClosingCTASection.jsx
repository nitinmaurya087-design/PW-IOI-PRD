import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import ShinyButton from './ui/ShinyButton';
import MarkerHighlight from './ui/MarkerHighlight';

export default function ClosingCTASection({ onExploreCampuses, onOpenVideoModal }) {
  return (
    <section className="relative py-24 sm:py-32 bg-[#0B0D12] text-white overflow-hidden">
      {/* Cinematic Video Backdrop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={SITE_CONFIG.media.heroPosterUrl}
        className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <source src={SITE_CONFIG.media.campusLifeReelUrl} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-br from-[#2B1726]/88 via-[#4A2545]/72 to-[#017E84]/75 pointer-events-none" />
      <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF4D29] font-semibold mb-4"
        >
          Bengaluru · Noida · Pune · Lucknow
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-hand font-bold text-6xl sm:text-7xl lg:text-8xl leading-[0.95] text-white"
        >
          Your story
          <br />
          starts <MarkerHighlight color="#FBBF24"><span className="text-[#FDE047]">here.</span></MarkerHighlight>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-base sm:text-lg text-white/75 max-w-xl mx-auto leading-relaxed"
        >
          Step into a student-powered hub built around real projects, active clubs, and four
          connected cities.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <ShinyButton onClick={onExploreCampuses} size="lg" className="w-full sm:w-auto">
            <span>EXPLORE PWIOI</span>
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
    </section>
  );
}
