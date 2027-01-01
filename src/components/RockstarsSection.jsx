import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Search,
  Github,
  Linkedin,
  FileText,
  ExternalLink,
  Rocket,
  RotateCcw,
  BadgeCheck,
} from 'lucide-react';
import {
  PLACEMENT_STATS,
  STUDENTS,
  PROJECTS,
  STARTUPS,
  CORE_SKILLSETS,
} from '../data/placements';
import { SITE_CONFIG, getCampusLabel } from '../data/config';
import Tilt3DCard from './ui/Tilt3DCard';

export default function RockstarsSection({ activeCampus, onResetCampus }) {
  const [subTab, setSubTab] = useState('students'); // 'students' | 'projects' | 'startups' | 'skills'
  const [search, setSearch] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('all'); // 'all' | 'SOT' | 'SOM'
  const [statusFilter, setStatusFilter] = useState('all');
  const [cohortFilter, setCohortFilter] = useState('all');

  const filteredStudents = useMemo(() => {
    return STUDENTS.filter((st) => {
      if (activeCampus !== 'all' && st.campus !== activeCampus) return false;
      if (schoolFilter !== 'all' && st.school !== schoolFilter) return false;
      if (statusFilter !== 'all' && st.status !== statusFilter) return false;
      if (cohortFilter !== 'all' && st.cohort !== cohortFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          st.name.toLowerCase().includes(q) ||
          st.companyRole.toLowerCase().includes(q) ||
          st.skills.some((sk) => sk.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [activeCampus, schoolFilter, statusFilter, cohortFilter, search]);

  const filteredProjects = useMemo(
    () =>
      activeCampus === 'all' ? PROJECTS : PROJECTS.filter((p) => p.campus === activeCampus),
    [activeCampus]
  );

  const filteredStartups = useMemo(
    () =>
      activeCampus === 'all' ? STARTUPS : STARTUPS.filter((s) => s.campus === activeCampus),
    [activeCampus]
  );

  const resetAllFilters = () => {
    setSearch('');
    setSchoolFilter('all');
    setStatusFilter('all');
    setCohortFilter('all');
    onResetCampus();
  };

  // Real client-side CSV Report download (PRD Section 4.5)
  const handleDownloadCsv = () => {
    const headers = ['Name', 'School', 'Campus', 'Cohort', 'Status', 'Role / Track', 'Skills'];
    const rows = STUDENTS.map((s) => [
      s.name,
      s.school,
      getCampusLabel(s.campus),
      s.cohort,
      s.status,
      s.companyRole,
      s.skills.join(' | '),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PWIOI-Placement-Outcomes-Report-${SITE_CONFIG.lastUpdatedPlacements.replace(/\s+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="rockstars" className="py-16 sm:py-24 bg-[#F2F1EC] border-t border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Download CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#0F8A5F] font-semibold mb-3">
              08 / Verified Student Outcomes
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.035em] text-[#0E1116] leading-[1.05]">
              BUILT BY STUDENTS.
              <br />
              PROVEN BY ACTION.
            </h2>
            <p className="mt-3 text-[#5F6672] max-w-xl text-sm sm:text-base">
              Verified placements, internships, open-source builds, and student startups across
              all four campuses. Aggregate data only for privacy.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-mono text-[#5F6672]">
              Last updated: {SITE_CONFIG.lastUpdatedPlacements}
            </span>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0E1116] text-white font-semibold text-sm hover:bg-[#FF4D29] transition-colors cursor-pointer min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>Download Reports Sheet (CSV)</span>
            </button>
          </div>
        </div>

        {/* Headline Aggregate Placement Stats Bar (PRD Section 4.5) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Full-Time Placed', value: PLACEMENT_STATS.fullTimePlaced, note: 'Verified SOT offers' },
            { label: 'Active Internships', value: PLACEMENT_STATS.activeInternships, note: '17 SOT · 4 SOM' },
            { label: 'Ready to Hire', value: PLACEMENT_STATS.readyToHire, note: 'Consented showcase' },
            { label: 'Hiring Partners', value: `${PLACEMENT_STATS.hiringPartners}+`, note: 'Product & Startup Cos' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-[#E4E2DA] p-5"
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#0E1116]">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#262B35] mt-1">{stat.label}</div>
              <div className="text-[11px] font-mono text-[#5F6672] mt-0.5">{stat.note}</div>
            </div>
          ))}
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
          {[
            { id: 'students', label: `Students (${STUDENTS.length})` },
            { id: 'projects', label: `Projects (${filteredProjects.length})` },
            { id: 'startups', label: `Startups (${filteredStartups.length})` },
            { id: 'skills', label: 'Core Skillsets' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer min-h-[44px] border ${
                subTab === t.id
                  ? 'bg-[#0E1116] text-white border-[#0E1116]'
                  : 'bg-white text-[#4A515E] border-[#E4E2DA] hover:border-[#0E1116]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {subTab === 'students' && (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* Multi-facet Filter Bar */}
              <div className="bg-white rounded-2xl border border-[#E4E2DA] p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="relative lg:col-span-2">
                  <Search className="w-4 h-4 text-[#5F6672] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, company, or skill..."
                    aria-label="Search students by name, company, or skill"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px] focus:outline-none focus:border-[#0E1116]"
                  />
                </div>
                <select
                  aria-label="Filter by school"
                  value={schoolFilter}
                  onChange={(e) => setSchoolFilter(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px] cursor-pointer"
                >
                  <option value="all">All Schools</option>
                  <option value="SOT">SOT</option>
                  <option value="SOM">SOM</option>
                </select>
                <select
                  aria-label="Filter by placement status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px] cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  <option value="Full-Time Placed">Full-Time Placed</option>
                  <option value="Active Internship">Active Internship</option>
                  <option value="Ready to Hire">Ready to Hire</option>
                </select>
                <select
                  aria-label="Filter by batch cohort"
                  value={cohortFilter}
                  onChange={(e) => setCohortFilter(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px] cursor-pointer"
                >
                  <option value="all">All Batches</option>
                  <option value="Class of '27">Class of &apos;27</option>
                  <option value="Class of '28">Class of &apos;28</option>
                  <option value="Class of '29">Class of &apos;29</option>
                </select>
              </div>

              {/* Cleaned Student Cards Grid */}
              {filteredStudents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredStudents.map((st) => (
                    <Tilt3DCard
                      key={st.id}
                      as="article"
                      maxTilt={6}
                      className="bg-white rounded-2xl border border-[#E4E2DA] p-5 flex flex-col hover:border-[#0E1116]/40 hover:shadow-xl transition-all"
                    >
                      <div className="flex items-start gap-3 mb-4">
                        <img
                          src={st.photo}
                          alt={st.name}
                          loading="lazy"
                          className="w-14 h-14 rounded-2xl object-cover object-top border border-[#E4E2DA] shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base text-[#0E1116] truncate">
                            {st.name}
                          </h3>
                          <p className="text-[11px] font-mono text-[#5F6672] mt-0.5">
                            {st.school} · {getCampusLabel(st.campus)}
                          </p>
                          <p className="text-[11px] font-mono text-[#0E1116] font-semibold">
                            {st.cohort}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            st.status === 'Full-Time Placed'
                              ? 'bg-[#0F8A5F]/12 text-[#0F8A5F]'
                              : st.status === 'Active Internship'
                              ? 'bg-[#2D31FA]/10 text-[#2D31FA]'
                              : 'bg-[#F2F1EC] text-[#4A515E]'
                          }`}
                        >
                          {st.status}
                        </span>
                        {st.isPresident && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#FF4D29]/12 text-[#FF4D29] text-[10px] font-mono font-semibold">
                            <BadgeCheck className="w-3 h-3" />
                            President
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-medium text-[#262B35] mb-3">{st.companyRole}</p>

                      <div className="flex flex-wrap gap-1.5 mb-4 flex-1 content-start">
                        {st.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-[#FAFAF7] border border-[#E4E2DA] text-[11px] text-[#4A515E]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Only render verified links present — never broken placeholders */}
                      <div className="pt-3 border-t border-[#E4E2DA] flex items-center gap-2">
                        {st.github && (
                          <a
                            href={st.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${st.name} GitHub`}
                            className="w-9 h-9 rounded-lg bg-[#F2F1EC] hover:bg-[#0E1116] hover:text-white flex items-center justify-center transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {st.linkedin && (
                          <a
                            href={st.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${st.name} LinkedIn`}
                            className="w-9 h-9 rounded-lg bg-[#F2F1EC] hover:bg-[#0E1116] hover:text-white flex items-center justify-center transition-colors"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {st.resume && (
                          <button
                            type="button"
                            onClick={handleDownloadCsv}
                            aria-label={`Download summary sheet including ${st.name}`}
                            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2F1EC] hover:bg-[#0E1116] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Profile</span>
                          </button>
                        )}
                      </div>
                    </Tilt3DCard>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-[#C9C6BC] p-12 text-center">
                  <p className="text-base font-semibold text-[#0E1116]">
                    No matching student profiles found.
                  </p>
                  <p className="text-sm text-[#5F6672] mt-1 mb-5">
                    Try clearing one or more filters to browse the full showcase.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1116] text-white text-sm font-semibold cursor-pointer min-h-[44px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset filters
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {subTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredProjects.map((p) => (
                <Tilt3DCard
                  key={p.id}
                  as="article"
                  maxTilt={6}
                  className="bg-white rounded-2xl border border-[#E4E2DA] p-6 flex flex-col hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#F2F1EC] text-[11px] font-mono font-semibold text-[#262B35]">
                      {p.type} · {getCampusLabel(p.campus)}
                    </span>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${p.title} repository`}
                      className="text-[#5F6672] hover:text-[#0E1116]"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#0E1116] mb-1">{p.title}</h3>
                  <p className="text-xs font-mono text-[#FF4D29] mb-3">{p.team}</p>
                  <p className="text-sm text-[#5F6672] leading-relaxed mb-4 flex-1">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#FAFAF7] border border-[#E4E2DA] text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Tilt3DCard>
              ))}
            </motion.div>
          )}

          {subTab === 'startups' && (
            <motion.div
              key="startups"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {filteredStartups.map((su) => (
                <Tilt3DCard
                  key={su.id}
                  as="article"
                  maxTilt={5}
                  className="bg-[#0E1116] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-2xl border border-white/10"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF4D29] text-white text-xs font-mono font-semibold">
                        <Rocket className="w-3.5 h-3.5" />
                        {su.stage}
                      </span>
                      <span className="text-xs font-mono text-white/60 uppercase">
                        {getCampusLabel(su.campus)}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-3xl mb-2">{su.name}</h3>
                    <p className="text-white/75 text-base leading-relaxed mb-5">{su.tagline}</p>
                  </div>
                  <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span className="text-white/70">Founders: {su.founders}</span>
                    <span className="font-mono text-[#0F8A5F] font-semibold bg-[#0F8A5F]/15 px-3 py-1 rounded-full">
                      {su.metric}
                    </span>
                  </div>
                </Tilt3DCard>
              ))}
            </motion.div>
          )}

          {subTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-3xl border border-[#E4E2DA] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {CORE_SKILLSETS.map((sk) => (
                <div key={sk.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-bold text-base text-[#0E1116]">{sk.name}</span>
                    <span className="font-mono text-xs font-semibold text-[#2D31FA]">
                      {sk.coverage}% cohort depth
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F2F1EC] overflow-hidden mb-1.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${sk.coverage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2D31FA] to-[#FF4D29]"
                    />
                  </div>
                  <p className="text-xs text-[#5F6672]">{sk.detail}</p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
