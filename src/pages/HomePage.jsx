import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Award } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import CommunityFeedSection from '../components/CommunityFeedSection';
import StudentResourcesSection from '../components/StudentResourcesSection';
import ClosingCTASection from '../components/ClosingCTASection';
import ScrollHighlightText from '../components/ui/ScrollHighlightText';
import ShinyButton from '../components/ui/ShinyButton';
import Tilt3DCard from '../components/ui/Tilt3DCard';
import MarkerHighlight from '../components/ui/MarkerHighlight';

const EASE = [0.22, 1, 0.36, 1];

const PRIMARY_LEADERS = [
  {
    name: 'Gopal Sharma',
    role: 'COO · Physics Wallah & PWIOI',
    credential: 'B.Tech (Gold Medalist), IIT-BHU · 14+ yrs exp.',
    bio: 'Leads PW Institute of Innovation’s vision of blending rigorous engineering and management foundations with real-world industry exposure across all four campuses.',
    photo: '/images/mentors/real/Gopal-Sharma.jpg',
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
  {
    name: 'Mohammad Fraz',
    role: 'Head of Academics & Director (Bengaluru)',
    credential: 'Ex-Google SDE · Founder, LearnYard · DTU Delhi',
    bio: 'Spearheads academic rigor, DSA mastery, systems engineering, and hands-on mentorship connecting students directly with modern product teams.',
    photo: '/images/mentors/real/Mohammad-Fraz.jpg',
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
];

// All cards have crisp portraits (real headshots can be dropped in anytime for Himanshu / Sapna / Amrit)
const SCHOOL_HEADS = [
  {
    name: 'Himanshu Shekar',
    role: 'Academic Head · School of Technology',
    campus: 'Bengaluru Campus',
    photo: '/images/mentors/real/Himanshu-Shekar.jpg',
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
  {
    name: 'Dr. Sapna Nibsaiya',
    role: 'Head · School of Management',
    campus: 'PWIOI National',
    photo: '/images/mentors/real/Dr-Sapna-Nibsaiya.jpg',
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
  {
    name: 'Amrit Raj',
    role: 'Head · School of Startup & Higher Ed',
    campus: 'PWIOI National',
    photo: '/images/mentors/real/Amrit-Raj.jpg',
    linkedin: 'https://www.linkedin.com/school/pw-ioi',
  },
];

export default function HomePage({ onOpenVideoModal, onOpenPortal, activeCampus = 'all', onChangeCampus }) {
  const navigate = useNavigate();

  return (
    <>
      <HeroSection
        onExploreCampuses={() => navigate('/campuses')}
        onOpenVideoModal={onOpenVideoModal}
      />

      {/* Focused Editorial About Section with Scroll-Lit & Hover-to-Black Reading Reveal */}
      <section id="about" className="py-24 sm:py-32 bg-[#FAFAF7]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="font-hand text-2xl sm:text-3xl text-[#FF4D29] font-bold mb-4">
            What makes PWIOI different?
          </p>

          <ScrollHighlightText
            color="#714B67"
            text="A student-powered hub built for clarity, not clutter. PW Institute of Innovation unites Bengaluru, Noida, Pune, and Lucknow around real engineering, mentorship, and student leadership."
            className="font-hand font-bold text-4xl sm:text-5xl lg:text-[3.8rem] leading-[1.1]"
          />

          <div className="mt-10 max-w-2xl">
            <ScrollHighlightText
              color="#017E84"
              text="Every page is built with purpose — explore campus life, inspect the 4-year SOT and SOM roadmap, join official student clubs, or meet the 24 industry mentors guiding each cohort."
              className="font-display font-semibold text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.45]"
            />
          </div>

          <div className="mt-14 pt-8 border-t border-[#E4E2DA] grid grid-cols-3 gap-6 max-w-xl">
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#714B67]">820+</div>
              <div className="text-xs font-mono text-[#5F6672] mt-1">754 SOT · 66 SOM</div>
            </div>
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#017E84]">28</div>
              <div className="text-xs font-mono text-[#5F6672] mt-1">Active Clubs</div>
            </div>
            <div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#FF4D29]">24</div>
              <div className="text-xs font-mono text-[#5F6672] mt-1">Real Mentors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Campus Community Feed (All 4 Campuses + Dynamic Filters) */}
      <CommunityFeedSection
        activeCampus={activeCampus}
        onChangeCampus={onChangeCampus}
      />

      {/* Luxury Odoo Plum-to-Teal Portrait Leadership & HODs Showcase (ALL 5 with portraits + 3D tilt!) */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-[#2B1726] via-[#4A2545] to-[#0D2E35] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF4D29] font-semibold mb-3">
                Leadership &amp; Directors
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-white leading-tight">
                Guided by <MarkerHighlight color="#FBBF24">builders</MarkerHighlight> &amp;{' '}
                <MarkerHighlight color="#2DD4BF">educators.</MarkerHighlight>
              </h2>
            </div>
            <ShinyButton onClick={() => navigate('/mentors')} size="sm">
              <span>Meet All 24 Mentors</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </ShinyButton>
          </div>

          {/* Row 1: Primary Real-Photo Leaders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8">
            {PRIMARY_LEADERS.map((leader, idx) => (
              <Tilt3DCard
                key={leader.name}
                as="article"
                maxTilt={4}
                glare={false}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="group rounded-3xl overflow-hidden bg-[#161A23] border border-white/12 hover:border-[#FF4D29]/50 transition-colors shadow-2xl flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1D222D]">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161A23] via-transparent to-transparent" />
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${leader.name} on LinkedIn`}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0E1116]/80 hover:bg-[#FF4D29] text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors z-10"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#FF4D29] font-semibold">
                    {leader.role}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1.5">
                    {leader.name}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60 mt-2 mb-4">
                    <Award className="w-3.5 h-3.5 text-[#6D71FF] shrink-0" />
                    <span>{leader.credential}</span>
                  </p>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>

          {/* Row 2: School & Campus Heads — FULL Tall Portrait Cards with Grayscale -> Color Hover */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOOL_HEADS.map((head, idx) => (
              <Tilt3DCard
                key={head.name}
                as="article"
                maxTilt={5}
                glare={false}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="group rounded-3xl overflow-hidden bg-[#161A23] border border-white/12 hover:border-[#FF4D29]/50 transition-colors shadow-2xl"
              >
                <div className="relative h-80 sm:h-96 overflow-hidden bg-[#1D222D]">
                  <img
                    src={head.photo}
                    alt={head.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/25 to-transparent" />

                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white/90">
                    {head.campus}
                  </span>

                  <a
                    href={head.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${head.name} on LinkedIn`}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0E1116]/75 hover:bg-[#FF4D29] text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#0E1116]/75 backdrop-blur-md border border-white/15 p-4">
                    <h3 className="font-display font-bold text-xl text-white">{head.name}</h3>
                    <p className="text-xs text-white/75 mt-0.5">{head.role}</p>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      <StudentResourcesSection onOpenPortal={onOpenPortal} />

      <ClosingCTASection
        onExploreCampuses={() => navigate('/campuses')}
        onOpenVideoModal={onOpenVideoModal}
      />
    </>
  );
}
