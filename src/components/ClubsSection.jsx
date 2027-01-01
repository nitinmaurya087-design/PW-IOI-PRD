import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { CLUBS, CLUB_SCORING_RULES } from '../data/clubs';
import { getCampusLabel } from '../data/config';
import SpatialCardCarousel from './ui/SpatialCardCarousel';
import InteractiveSelector from './ui/InteractiveSelector';
import ScrollHighlightText from './ui/ScrollHighlightText';

const OFFICIAL_CLUB_SHOWCASE = [
  {
    id: 'oc-tech',
    name: 'Tech Club',
    category: 'Engineering & AI',
    campus: 'all',
    members: 240,
    semesterPoints: 640,
    image: '/images/clubs/real/tech-1.jpg',
    altImage: '/images/clubs/real/tech-2.jpg',
    description: 'Hackathons, coding sprints, AI builds, open-source contributions, and peer engineering mentorship.',
  },
  {
    id: 'oc-robotics',
    name: 'Robotics Club',
    category: 'Hardware & IoT',
    campus: 'all',
    members: 165,
    semesterPoints: 585,
    image: '/images/clubs/real/robotics-1.jpg',
    altImage: '/images/clubs/real/robotics-2.jpg',
    description: 'Autonomous rovers, drones, custom PCBs, sensor fusion, and hands-on microcontroller workshops.',
  },
  {
    id: 'oc-business',
    name: 'Business Club',
    category: 'Strategy & Startups',
    campus: 'all',
    members: 150,
    semesterPoints: 540,
    image: '/images/clubs/real/business-1.jpg',
    altImage: '/images/clubs/real/business-2.jpg',
    description: 'Startup pitch nights, case competitions, product teardowns, and founder fireside conversations.',
  },
  {
    id: 'oc-content',
    name: 'Content Club',
    category: 'Media & Design',
    campus: 'all',
    members: 125,
    semesterPoints: 490,
    image: '/images/clubs/real/content-1.jpg',
    altImage: '/images/clubs/real/content-2.jpg',
    description: 'Event filmmaking, editorial photography, storytelling reels, graphic design, and campus journalism.',
  },
  {
    id: 'oc-cultural',
    name: 'Cultural Club',
    category: 'Arts & Music',
    campus: 'all',
    members: 210,
    semesterPoints: 440,
    image: '/images/clubs/real/cultural-1.jpg',
    altImage: '/images/clubs/real/cultural-2.jpg',
    description: 'Acoustic nights, dance showcases, theater jams, festivals, and vibrant inter-campus celebrations.',
  },
  {
    id: 'oc-social',
    name: 'Social Welfare Club',
    category: 'Community Impact',
    campus: 'all',
    members: 140,
    semesterPoints: 410,
    image: '/images/clubs/real/social-welfare-1.jpg',
    altImage: '/images/clubs/real/social-welfare-2.jpg',
    description: 'Community teaching drives, sustainability initiatives, donation camps, and civic impact outreach.',
  },
  {
    id: 'oc-sports',
    name: 'Sports Club',
    category: 'Athletics & Fitness',
    campus: 'all',
    members: 195,
    semesterPoints: 395,
    image: '/images/clubs/real/sports-1.jpg',
    altImage: '/images/clubs/real/sports-2.jpg',
    description: 'INPL cricket tournaments, turf football leagues, badminton ladders, and dawn fitness squads.',
  },
];

export default function ClubsSection({ activeCampus }) {
  const [viewMode, setViewMode] = useState('directory'); // 'directory' | 'leaderboard'
  const [timeframe, setTimeframe] = useState('semester'); // 'month' | 'semester' | 'allTime'
  const [expandedClubId, setExpandedClubId] = useState(null);
  const [showScoringInfo, setShowScoringInfo] = useState(false);

  const pointsKey =
    timeframe === 'month'
      ? 'monthPoints'
      : timeframe === 'semester'
      ? 'semesterPoints'
      : 'allTimePoints';

  // Top clubs scoped to active campus (strictly 6 featured for clean InteractiveSelector!)
  const featuredClubs = useMemo(() => {
    const base = activeCampus === 'all' ? CLUBS : CLUBS.filter((c) => c.campus === activeCampus);
    const ranked = [...base].sort((a, b) => b[pointsKey] - a[pointsKey]);
    if (activeCampus !== 'all') return ranked.slice(0, 6);
    // Pick 6 diverse flagship categories when showing All Campuses
    const wanted = ['Tech & AI', 'Robotics', 'Entrepreneurship', 'Engineering', 'Design & Media', 'Culture & Arts'];
    const picked = wanted
      .map((cat) => ranked.find((c) => c.category === cat))
      .filter(Boolean);
    return picked.length >= 5 ? picked : ranked.slice(0, 6);
  }, [activeCampus, pointsKey]);

  const rankedClubs = useMemo(() => {
    const base = activeCampus === 'all' ? CLUBS : CLUBS.filter((c) => c.campus === activeCampus);
    return [...base].sort((a, b) => b[pointsKey] - a[pointsKey]);
  }, [activeCampus, pointsKey]);

  const spatialItems = useMemo(() => {
    return OFFICIAL_CLUB_SHOWCASE.map((club, idx) => ({
      id: club.id,
      title: club.name,
      subtitle: `${club.category} · #${idx + 1} · ${club.semesterPoints} pts`,
      renderContent: () => (
        <div className="relative h-full w-full bg-[#0E1116] text-white flex flex-col justify-between p-5 overflow-hidden">
          <img
            src={club.altImage || club.image}
            alt={club.name}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116] via-[#0E1116]/35 to-[#0E1116]/25" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#0E1116]/75 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider border border-white/15">
              #{idx + 1} Flagship
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#FF4D29] text-white text-[10px] font-mono font-bold">
              {club.semesterPoints} pts
            </span>
          </div>
          <div className="relative z-10">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">
              {club.category}
            </span>
            <h3 className="font-display font-bold text-2xl leading-tight mt-1 mb-1.5">
              {club.name}
            </h3>
            <p className="text-xs text-white/85 line-clamp-2 mb-2.5">{club.description}</p>
            <div className="flex items-center justify-between pt-2.5 border-t border-white/20 text-[11px] font-mono">
              <span>PWIOI Official</span>
              <span className="text-white/80 shrink-0">{club.members} members</span>
            </div>
          </div>
        </div>
      ),
    }));
  }, []);

  return (
    <section id="clubs" className="py-16 sm:py-24 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold mb-3">
              05 / Student Clubs &amp; Leaderboard
            </p>
            <h1 className="font-hand font-bold text-5xl sm:text-6xl text-[#0E1116] leading-[1.02]">
              Find your people.
            </h1>
            <div className="mt-3 max-w-xl">
              <ScrollHighlightText
                color="#0A0B0F"
                text="Explore our top 6 flagship student collectives in the expanding showcase below — or switch to the live cross-campus Leaderboard."
                className="text-sm sm:text-base font-medium leading-relaxed"
              />
            </div>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-[#F2F1EC] border border-[#E4E2DA] self-start lg:self-auto">
            {[
              { id: 'directory', label: 'Featured Clubs' },
              { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
            ].map((m) => {
              const active = viewMode === m.id;
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer min-h-[44px] ${
                    active ? 'text-white' : 'text-[#5F6672] hover:text-[#0E1116]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="clubs-mode-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-full bg-[#0E1116]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Spatial Orbital Club & Leaderboard Showcase */}
        <div className="mb-14">
          <SpatialCardCarousel
            items={spatialItems}
            theme="dark"
            autoPlay
            interval={3200}
            pauseOnHover
            ariaLabel="3D spatial top clubs and leaderboard showcase"
          />
        </div>

        {/* BELOW: Clean 6-Club Interactive Selector Accordion OR Leaderboard */}
        <AnimatePresence mode="wait">
          {viewMode === 'directory' ? (
            <motion.div
              key="selector"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#FF4D29] font-semibold">
                    Interactive Club Selector
                  </p>
                  <h2 className="font-hand font-bold text-3xl sm:text-4xl text-[#0E1116] mt-1">
                    Click any pillar to expand
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#5F6672]">
                  7 official clubs · All 4 Campuses
                </span>
              </div>

              <InteractiveSelector clubs={OFFICIAL_CLUB_SHOWCASE} />
            </motion.div>
          ) : (
            <motion.div
              key="lb"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'month', label: 'This Month' },
                    { id: 'semester', label: 'This Semester' },
                    { id: 'allTime', label: 'All Time' },
                  ].map((tf) => (
                    <button
                      key={tf.id}
                      type="button"
                      onClick={() => setTimeframe(tf.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer min-h-[40px] transition-colors ${
                        timeframe === tf.id
                          ? 'bg-[#FF4D29] text-white border-[#FF4D29]'
                          : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowScoringInfo((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D31FA] hover:underline cursor-pointer self-start sm:self-auto"
                >
                  <Info className="w-4 h-4" />
                  <span>{showScoringInfo ? 'Hide Scoring Rules' : 'How points are earned'}</span>
                </button>
              </div>

              <AnimatePresence>
                {showScoringInfo && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-6"
                  >
                    <div className="bg-white rounded-2xl border border-[#E4E2DA] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {CLUB_SCORING_RULES.map((rule) => (
                        <div key={rule.label} className="p-3 rounded-xl bg-[#FAFAF7]">
                          <div className="font-mono font-bold text-[#0F8A5F] text-lg">
                            +{rule.points} pts
                          </div>
                          <div className="text-xs font-semibold text-[#0E1116] mt-1">
                            {rule.label}
                          </div>
                          <div className="text-[11px] text-[#5F6672] mt-0.5">{rule.cap}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-white rounded-2xl border border-[#E4E2DA] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E4E2DA] bg-[#F2F1EC]/70 text-[11px] font-mono uppercase tracking-wider text-[#5F6672]">
                        <th className="py-3.5 px-4 sm:px-5">Rank</th>
                        <th className="py-3.5 px-4">Club</th>
                        <th className="py-3.5 px-4">Campus</th>
                        <th className="py-3.5 px-4 text-right hidden sm:table-cell">Events</th>
                        <th className="py-3.5 px-4 text-right hidden md:table-cell">Work Logs</th>
                        <th className="py-3.5 px-4 sm:px-5 text-right">Points</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E2DA]">
                      {rankedClubs.slice(0, 12).map((club, index) => {
                        const isExpanded = expandedClubId === club.id;
                        return (
                          <React.Fragment key={club.id}>
                            <tr
                              onClick={() => setExpandedClubId(isExpanded ? null : club.id)}
                              className="hover:bg-[#FAFAF7] cursor-pointer transition-colors"
                            >
                              <td className="py-3.5 px-4 sm:px-5 font-mono font-bold text-sm">
                                <span
                                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${
                                    index === 0
                                      ? 'bg-[#FF4D29] text-white'
                                      : index === 1
                                      ? 'bg-[#0E1116] text-white'
                                      : index === 2
                                      ? 'bg-[#F2F1EC] text-[#0E1116] border border-[#C9C6BC]'
                                      : 'text-[#5F6672]'
                                  }`}
                                >
                                  {index + 1}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="font-display font-bold text-[#0E1116] text-sm sm:text-base flex items-center gap-2">
                                  <span>{club.name}</span>
                                  {isExpanded ? (
                                    <ChevronUp className="w-3.5 h-3.5 text-[#5F6672]" />
                                  ) : (
                                    <ChevronDown className="w-3.5 h-3.5 text-[#5F6672]" />
                                  )}
                                </div>
                                <div className="text-xs text-[#5F6672]">{club.president}</div>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="px-2.5 py-1 rounded-full bg-[#F2F1EC] text-[#262B35] text-[11px] font-mono">
                                  {getCampusLabel(club.campus)}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right font-mono text-sm hidden sm:table-cell">
                                {club.approvedEvents}
                              </td>
                              <td className="py-3.5 px-4 text-right font-mono text-sm hidden md:table-cell">
                                {club.workLogs}
                              </td>
                              <td className="py-3.5 px-4 sm:px-5 text-right font-mono font-bold text-[#0E1116]">
                                {club[pointsKey]}{' '}
                                <span className="text-[11px] font-normal text-[#5F6672]">pts</span>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr className="bg-[#FAFAF7]">
                                <td colSpan={6} className="px-5 py-4">
                                  <div className="flex flex-wrap gap-4 text-xs font-mono">
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E2DA]">
                                      Hosted Events: <strong>+{club.breakdown.hosted} pts</strong>
                                    </span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E2DA]">
                                      Gallery Recaps: <strong>+{club.breakdown.gallery} pts</strong>
                                    </span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E2DA]">
                                      Work Logs: <strong>+{club.breakdown.workLog} pts</strong>
                                    </span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E2DA]">
                                      Attendance Milestone:{' '}
                                      <strong>+{club.breakdown.milestone} pts</strong>
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
