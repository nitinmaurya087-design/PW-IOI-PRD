// Single source of truth for configurable PRD brand constants
export const SITE_CONFIG = {
  brandName: 'PWIOI.club',
  instituteName: 'PW Institute of Innovation',
  // PRD Section 2.4 & Sign-Off Checklist: Keep nav label configurable via single constant
  showcaseTabLabel: 'Our Rockstars', // Alt: 'Main Characters'
  contactEmail: 'studentsuccess@pwioi.com',
  copyrightYear: 2026,
  lastUpdatedPlacements: 'Jan 2027',
  storageKey: 'pwioi_active_campus',
  // Strictly 5 states per PRD Section 4.2 & 6.3 (never "Bangalore")
  campusStates: [
    { slug: 'all', label: 'All Campuses', shortLabel: 'All' },
    { slug: 'bengaluru', label: 'Bengaluru', shortLabel: 'Bengaluru' },
    { slug: 'noida', label: 'Noida', shortLabel: 'Noida' },
    { slug: 'pune', label: 'Pune', shortLabel: 'Pune' },
    { slug: 'lucknow', label: 'Lucknow', shortLabel: 'Lucknow' },
  ],
  // Verified live baselines from PRD Section 1.5
  baselines: {
    studentDirectory: 820,
    sotStudents: 754,
    somStudents: 66,
    showcaseTotal: 44,
    showcaseSot: 36,
    showcaseSom: 8,
    activeClubs: 28,
    clubsPerCampus: 7,
    eventsCount: 17,
    galleryCount: 31,
    mentorsCount: 24,
    projectsAndStartups: 21,
  },
  // Real PWIOI event videos (compressed H.264 720p faststart MP4s)
  media: {
    heroVideoUrl: '/videos/hero-orientation-trimmed.mp4',
    heroPosterUrl: '/images/campuses/hero-orientation-poster.jpg',
    campusLifeReelUrl: '/videos/hero-orientation-trimmed.mp4',
    hackathonVideoUrl: '/videos/promptwars-ai.mp4',
    workshopVideoUrl: '/videos/awaaz-elections.mp4',
    cricketVideoUrl: '/videos/inpl-cricket.mp4',
  },
};

export const VALID_CAMPUS_SLUGS = SITE_CONFIG.campusStates.map((c) => c.slug);
export const CITY_SLUGS = ['bengaluru', 'noida', 'pune', 'lucknow'];

export function normalizeCampusSlug(value) {
  if (!value || typeof value !== 'string') return 'all';
  const cleaned = value.trim().toLowerCase();
  if (cleaned === 'bangalore') return 'bengaluru'; // PRD Section 6.3 normalization
  return VALID_CAMPUS_SLUGS.includes(cleaned) ? cleaned : 'all';
}

export function getCampusLabel(slug) {
  const found = SITE_CONFIG.campusStates.find((c) => c.slug === slug);
  return found ? found.label : 'All Campuses';
}

// PRD Section 4.9: Short Cohort Label Format
export function formatCohort(year) {
  if (!year) return '';
  const str = String(year);
  if (str.length === 4 && /^\d{4}$/.test(str)) {
    return `Class of '${str.slice(-2)}`;
  }
  return str;
}
