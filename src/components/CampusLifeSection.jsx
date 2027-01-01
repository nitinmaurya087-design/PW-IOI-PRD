import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Cpu, Users, Flame, Sparkles } from 'lucide-react';
import Tilt3DCard from './ui/Tilt3DCard';

const STORIES = [
  {
    id: 'story-collab',
    eyebrow: 'Student Collaboration',
    title: 'Built together, never in silos.',
    body: 'Small teams across SOT and SOM turn classroom briefs into deployed web apps, AI agents, and working hardware every single week.',
    image: '/images/campuses/bengaluru.jpg',
    icon: Users,
    layout: 'lg:col-span-7 aspect-[16/10]',
    target: 'gallery',
  },
  {
    id: 'story-robotics',
    eyebrow: 'Robotics & Hardware',
    title: 'From circuit boards to autonomous rovers.',
    body: 'Hands-on labs equipped for microcontrollers, sensors, ROS2 navigation, and weekend soldering sprints.',
    image: '/images/clubs/robotics-club.jpg',
    icon: Cpu,
    layout: 'lg:col-span-5 aspect-[4/3] lg:aspect-auto',
    target: 'clubs',
  },
  {
    id: 'story-hackathon',
    eyebrow: 'Hackathons & RIFT',
    title: '36 hours of synchronized pan-India shipping.',
    body: 'Cross-campus coding sprints uniting builders from Bengaluru, Noida, Pune, and Lucknow in real time.',
    image: '/images/events/rift-hackathon.jpg',
    isVideo: true,
    icon: Flame,
    layout: 'lg:col-span-5 aspect-[16/11]',
    target: 'reel',
  },
  {
    id: 'story-workshops',
    eyebrow: 'Workshops & Culture',
    title: 'Design critiques, founder talks, and acoustic nights.',
    body: 'Beyond code — debate finals, music showcases, product teardowns, and club elections led completely by students.',
    image: '/images/events/design-systems.jpg',
    icon: Sparkles,
    layout: 'lg:col-span-7 aspect-[16/10]',
    target: 'events',
  },
];

export default function CampusLifeSection({ onOpenVideoModal }) {
  const handleStoryClick = (target) => {
    if (target === 'reel') {
      onOpenVideoModal();
      return;
    }
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="campus-life" className="py-16 sm:py-24 bg-[#0E1116] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold mb-3">
              02 / Campus Life &amp; Stories
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1.03]">
              MORE THAN JUST
              <br />A CAMPUS.
            </h2>
          </div>
          <p className="text-white/70 max-w-md text-sm sm:text-base leading-relaxed">
            A living editorial look into daily builder culture across labs, hackathons, design
            studios, and student-run clubs in all four cities.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {STORIES.map((story, idx) => {
            const Icon = story.icon;
            return (
              <Tilt3DCard
                key={story.id}
                as="article"
                maxTilt={5}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                onClick={() => handleStoryClick(story.target)}
                className={`group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 bg-[#161A22] cursor-pointer shadow-2xl min-h-[290px] sm:min-h-[340px] ${story.layout}`}
              >
                <img
                  src={story.image}
                  alt={story.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/40 to-transparent" />

                {/* Top pill */}
                <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white">
                    <Icon className="w-3.5 h-3.5 text-[#FF4D29]" />
                    {story.eyebrow}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center group-hover:bg-[#FF4D29] group-hover:border-[#FF4D29] transition-colors">
                    {story.isVideo ? (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </span>
                </div>

                {/* Bottom copy */}
                <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-7">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight text-white mb-2">
                    {story.title}
                  </h3>
                  <p className="text-sm text-white/75 max-w-lg leading-relaxed">{story.body}</p>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
