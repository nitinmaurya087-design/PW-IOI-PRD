import React, { useEffect, useState, useCallback } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Navbar from './components/Navbar';
import CampusSwitcher from './components/CampusSwitcher';
import HomePage from './pages/HomePage';
import CampusLifePage from './pages/CampusLifePage';
import OutcomesPage from './pages/OutcomesPage';
import CampusCardsSection from './components/CampusCardsSection';
import EventsSection from './components/EventsSection';
import OfficialEventsExplorer from './components/OfficialEventsExplorer';
import GallerySection from './components/GallerySection';
import ClubsSection from './components/ClubsSection';
import OfficialClubsDirectory from './components/OfficialClubsDirectory';
import AcademicsSection from './components/AcademicsSection';
import OfficialAcademicsSkills from './components/OfficialAcademicsSkills';
import MentorsSection from './components/MentorsSection';
import PortalDrawer from './components/PortalDrawer';
import GlobalSearchModal from './components/GlobalSearchModal';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import { EVENTS as INITIAL_EVENTS } from './data/events';
import { SITE_CONFIG, normalizeCampusSlug } from './data/config';

function getInitialCampus() {
  if (typeof window === 'undefined') return 'all';
  const params = new URLSearchParams(window.location.search);
  const urlCampus = params.get('campus');
  if (urlCampus) {
    const normalized = normalizeCampusSlug(urlCampus);
    if (normalized === 'all' && urlCampus.toLowerCase() !== 'all') {
      params.delete('campus');
      const nextUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ''}`;
      window.history.replaceState({}, '', nextUrl);
    }
    return normalized;
  }
  const stored = window.localStorage.getItem(SITE_CONFIG.storageKey);
  return normalizeCampusSlug(stored);
}

// Always reset scroll smoothly to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Wrapper adding crisp top spacer for fixed navbar on dedicated pages
function PageFrame({ children, activeCampus, onChangeCampus, showSwitcher = false, dark = false }) {
  return (
    <div className={`min-h-[85vh] pt-16 sm:pt-18 ${dark ? 'bg-[#0E1116]' : 'bg-[#FAFAF7]'}`}>
      {showSwitcher && (
        <CampusSwitcher activeCampus={activeCampus} onChangeCampus={onChangeCampus} />
      )}
      {children}
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const [activeCampus, setActiveCampus] = useState(getInitialCampus);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [portalOpen, setPortalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleChangeCampus = useCallback(
    (slug, goToEvents = false) => {
      const normalized = normalizeCampusSlug(slug);
      setActiveCampus(normalized);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(SITE_CONFIG.storageKey, normalized);
        const url = new URL(window.location.href);
        if (normalized === 'all') url.searchParams.delete('campus');
        else url.searchParams.set('campus', normalized);
        window.history.replaceState({}, '', url.toString());
      }
      if (goToEvents) {
        navigate(`/events${normalized !== 'all' ? `?campus=${normalized}` : ''}`);
      }
    },
    [navigate]
  );

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setReelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reelOpen]);

  const handlePublishEvent = (newEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
    setActiveCampus(newEvent.campus);
    navigate(`/events?campus=${newEvent.campus}`);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#0E1116]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FDE047] focus:text-[#07080B] focus:font-semibold focus:text-sm focus:shadow-xl"
      >
        Skip to main content
      </a>
      <SmoothScroll />
      <ScrollToTop />
      <Navbar
        onOpenPortal={() => setPortalOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content">
        <Routes>
          {/* Dedicated Home / About Page — Hero + About + Unified Campus Community Feed */}
          <Route
            path="/"
            element={
              <HomePage
                onOpenVideoModal={() => setReelOpen(true)}
                onOpenPortal={() => setPortalOpen(true)}
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              />
            }
          />

          {/* Dedicated Campus Life Page (Official Campus Life Content) */}
          <Route
            path="/campus-life"
            element={
              <PageFrame
                dark
                showSwitcher
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              >
                <CampusLifePage activeCampus={activeCampus} />
              </PageFrame>
            }
          />

          {/* Dedicated Four Campuses Page */}
          <Route
            path="/campuses"
            element={
              <PageFrame
                dark
                showSwitcher
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              >
                <CampusCardsSection
                  activeCampus={activeCampus}
                  onSelectCampus={(slug, go) => handleChangeCampus(slug, go)}
                />
              </PageFrame>
            }
          />

          {/* Dedicated Events Page */}
          <Route
            path="/events"
            element={
              <PageFrame
                showSwitcher
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              >
                <EventsSection
                  events={events}
                  activeCampus={activeCampus}
                  onResetCampus={() => handleChangeCampus('all', false)}
                  onOpenGalleryForEvent={(campusSlug) => {
                    handleChangeCampus(campusSlug, false);
                    navigate(`/gallery${campusSlug !== 'all' ? `?campus=${campusSlug}` : ''}`);
                  }}
                  middleSlot={
                    <OfficialEventsExplorer
                      activeCampus={activeCampus}
                      onResetCampus={() => handleChangeCampus('all', false)}
                    />
                  }
                />
              </PageFrame>
            }
          />

          {/* Dedicated Gallery Page */}
          <Route
            path="/gallery"
            element={
              <PageFrame
                dark
                showSwitcher
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              >
                <GallerySection activeCampus={activeCampus} />
              </PageFrame>
            }
          />

          {/* Dedicated Student Clubs & Leaderboard Page */}
          <Route
            path="/clubs"
            element={
              <PageFrame
                showSwitcher
                activeCampus={activeCampus}
                onChangeCampus={(slug) => handleChangeCampus(slug, false)}
              >
                <ClubsSection activeCampus={activeCampus} />
                <OfficialClubsDirectory />
              </PageFrame>
            }
          />

          {/* Dedicated Academics Page */}
          <Route
            path="/academics"
            element={
              <PageFrame dark>
                <AcademicsSection />
                <OfficialAcademicsSkills />
              </PageFrame>
            }
          />

          {/* Dedicated Leadership & Mentors Page */}
          <Route
            path="/mentors"
            element={
              <PageFrame>
                <MentorsSection />
              </PageFrame>
            }
          />

          {/* Dedicated Student Stories & Outcomes (Rockstars) Page */}
          <Route
            path="/rockstars"
            element={
              <PageFrame dark>
                <OutcomesPage />
              </PageFrame>
            }
          />

          {/* Legacy PRD Route Redirects */}
          <Route path="/showcase/skills" element={<Navigate to="/academics" replace />} />
          <Route path="/students/soh" element={<Navigate to="/academics" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onOpenPortal={() => setPortalOpen(true)} />

      {/* Accessible Global Search Modal (Cmd/Ctrl + K) */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Phase 2 Interactive Demo Drawer */}
      <PortalDrawer
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        onPublishEvent={handlePublishEvent}
      />

      {/* Fullscreen Campus Reel Video Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0E1116]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="PWIOI Campus Life Reel"
            onClick={() => setReelOpen(false)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4 text-white">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#FF4D29] font-semibold">
                    Campus Life Showcase
                  </span>
                  <h3 className="font-display font-bold text-xl">
                    Four Campuses. One Student-Powered Hub.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReelOpen(false)}
                  aria-label="Close video reel"
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <video
                  controls
                  autoPlay
                  playsInline
                  poster={SITE_CONFIG.media.heroPosterUrl}
                  className="w-full h-full object-cover"
                >
                  <source src={SITE_CONFIG.media.campusLifeReelUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
