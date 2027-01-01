import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, UserCircle2 } from 'lucide-react';
import ShinyButton from './ui/ShinyButton';
import TextRoll from './ui/TextRoll';

const NAV_LINKS = [
  { to: '/', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/clubs', label: 'Clubs' },
  { to: '/academics', label: 'Academics' },
  { to: '/campuses', label: 'Campuses' },
  { to: '/campus-life', label: 'Life' },
  { to: '/rockstars', label: 'Rockstars' },
  { to: '/mentors', label: 'Mentors' },
];

// Pages with a dark top hero/canvas keep transparent light-text header until scrolled
const DARK_TOP_ROUTES = new Set(['/', '/gallery', '/academics', '/campuses', '/campus-life', '/rockstars']);

export default function Navbar({ onOpenPortal }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkTop = DARK_TOP_ROUTES.has(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const useLightText = true;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDarkTop && !scrolled
          ? 'bg-gradient-to-b from-[#050608]/95 via-[#07080B]/75 to-transparent text-white border-b border-white/5'
          : 'bg-[#07080B]/95 backdrop-blur-xl border-b border-white/12 text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0 min-h-[44px]"
          aria-label="PWIOI.club Home"
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm tracking-tight transition-colors ${
              useLightText ? 'bg-[#FF4D29] text-white' : 'bg-[#0E1116] text-white'
            }`}
          >
            PW
          </span>
          <div className="leading-none">
            <span className="font-display font-bold text-base sm:text-lg tracking-tight">
              IOI<span className="text-[#FF4D29]">.club</span>
            </span>
            <span
              className={`block text-[10px] font-mono uppercase tracking-[0.14em] mt-0.5 ${
                useLightText ? 'text-white/70' : 'text-[#5F6672]'
              }`}
            >
              4-Campus Hub
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-2.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors min-h-[40px] flex items-center ${
                  isActive
                    ? useLightText
                      ? 'text-white'
                      : 'text-[#0E1116]'
                    : useLightText
                    ? 'text-white/75 hover:text-white'
                    : 'text-[#5F6672] hover:text-[#0E1116]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <TextRoll>{item.label}</TextRoll>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FF4D29]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ShinyButton
            onClick={onOpenPortal}
            size="sm"
            ariaLabel="Student Login"
            className="hidden sm:inline-flex"
          >
            <UserCircle2 className="w-4 h-4 shrink-0" />
            <span>Student Login</span>
          </ShinyButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              useLightText
                ? 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm'
                : 'bg-[#F2F1EC] text-[#0E1116] hover:bg-[#E4E2DA]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAFAF7] text-[#0E1116] border-b border-[#E4E2DA] shadow-xl max-h-[85vh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px] ${
                      isActive ? 'bg-[#0E1116] text-white' : 'hover:bg-[#F2F1EC] text-[#0E1116]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E4E2DA]">
                <ShinyButton
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPortal();
                  }}
                  size="md"
                  className="w-full"
                >
                  <UserCircle2 className="w-4 h-4 shrink-0" />
                  <span>Student Login / Club Portal</span>
                </ShinyButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
