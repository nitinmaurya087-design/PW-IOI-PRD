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

export default function Navbar({ onOpenPortal }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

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

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      {/* Floating Sleek Dark Pill Navbar */}
      <div className="pointer-events-auto max-w-7xl mx-auto rounded-full bg-[#07080B]/92 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] h-14 sm:h-16 px-4 sm:px-6 flex items-center justify-between gap-4 text-white">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0 min-h-[40px]"
          aria-label="PWIOI.club Home"
        >
          <span className="w-8 h-8 rounded-full bg-[#FF4D29] text-white flex items-center justify-center font-display font-bold text-xs tracking-tight">
            PW
          </span>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
            IOI<span className="text-[#FF4D29]">.club</span>
          </span>
        </Link>

        {/* Centered Pill Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors min-h-[36px] flex items-center ${
                  isActive
                    ? 'text-white bg-white/10'
                    : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <TextRoll>{item.label}</TextRoll>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FF4D29]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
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
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto xl:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl bg-[#07080B]/95 backdrop-blur-xl text-white border border-white/15 shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="p-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between w-full px-4 py-3 rounded-2xl text-sm font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-white/12 text-white'
                        : 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10">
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
