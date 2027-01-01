import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ImageStreamHero from './ui/ImageStreamHero';
import ShinyButton from './ui/ShinyButton';

// Photos moved from removed cards + authentic local PWIOI campus & club photos for the 3D corridor
const STREAM_IMAGES = [
  { src: '/images/events/real/bengaluru-4.jpg', alt: 'PWIOI Bengaluru student achievement highlight' },
  { src: '/images/events/real/bengaluru-2.jpg', alt: 'PWIOI Student Samvaad discussion' },
  { src: '/images/clubs/real/cultural-1.jpg', alt: 'PWIOI IOI Utsav celebration' },
  { src: '/images/clubs/real/sports-1.jpg', alt: 'PWIOI Cricket and Football event' },
  { src: '/images/clubs/real/cultural-2.jpg', alt: 'PWIOI Movie Evening gathering' },
  { src: '/images/events/real/pune-1.jpg', alt: 'PWIOI GARUDA 1.0 workshop' },
  { src: '/images/events/real/bengaluru-1.jpg', alt: 'PWIOI Bengaluru campus moment' },
  { src: '/images/clubs/real/tech-1.jpg', alt: 'PWIOI Tech Club build sprint' },
  { src: '/images/events/real/noida-1.jpg', alt: 'PWIOI Noida campus event' },
  { src: '/images/clubs/real/robotics-1.jpg', alt: 'PWIOI Robotics Club hardware lab' },
  { src: '/images/clubs/real/business-1.jpg', alt: 'PWIOI Business Club pitch session' },
  { src: '/images/events/real/lucknow-1.jpg', alt: 'PWIOI Lucknow campus workshop' },
];

export default function CommunityFeedSection() {
  const navigate = useNavigate();

  return (
    <section
      id="community-feed"
      className="bg-[#0B0D12] border-y border-white/10 overflow-hidden"
    >
      {/* Dramatic 3D Perspective Dual-Rail Image Stream Hero Banner */}
      <ImageStreamHero
        images={STREAM_IMAGES}
        cards={9}
        speed={20}
        axis={56}
        className="w-full h-[520px] sm:h-[600px] lg:h-[660px] bg-[#0B0D12]"
      >
        {/* Subtle dark scrim so foreground headline pops cleanly over the moving 3D corridor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D12]/80 via-[#0B0D12]/25 to-[#0B0D12]/90"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 sm:py-16 px-5 text-center">
          <div className="max-w-4xl mx-auto">
            <p className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FDE047] font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unified Campus Community Feed</span>
            </p>
            <h2 className="font-hand font-bold text-5xl sm:text-7xl lg:text-[5.25rem] text-white leading-[0.98] drop-shadow-[0_10px_40px_rgba(0,0,0,0.85)]">
              Across all four campuses.
            </h2>
          </div>

          <div className="flex flex-col items-center gap-4">
            <p className="max-w-xl text-sm sm:text-base text-white/85 bg-[#0B0D12]/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 leading-relaxed">
              Explore verified PWIOI workshops, seminars, club events, student activities, and
              outcomes from Bengaluru, Noida, Pune, and Lucknow.
            </p>
            <ShinyButton onClick={() => navigate('/events')} size="md">
              <span>Explore All Events &amp; Directory</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </ShinyButton>
          </div>
        </div>
      </ImageStreamHero>
    </section>
  );
}
