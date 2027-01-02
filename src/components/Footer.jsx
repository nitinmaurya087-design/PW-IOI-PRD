import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight, Instagram, Linkedin, Send, Globe } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

const OFFICIAL_SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/pw_ioi', icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/school/pw-ioi', icon: Linkedin },
  { label: 'Telegram', href: 'https://t.me/pwioiofficial', icon: Send },
  { label: 'Facebook', href: 'https://www.facebook.com/PWIOI', icon: Globe },
];

const OFFICIAL_POLICIES = [
  'Code of Conduct',
  'Attendance Policy',
  'Scholarship Policy',
  'Examination Policy',
  'Anti-Ragging Policy',
  'Career Services Policy',
];

// Utility Footer per PRD Section 3.1 + verified official pwioi.club details
// (© 2026, dead /attendance link strictly removed, School of Healthcare excluded!)
export default function Footer({ onOpenPortal }) {
  return (
    <footer className="bg-gradient-to-br from-[#241422] via-[#1F1824] to-[#0D282E] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Official Contact */}
          <div>
            <Link to="/" className="inline-flex items-center mb-4">
              <img
                src="/images/pwioi-logo.png"
                alt="PW Institute of Innovation — 4-Campus Hub"
                className="h-11 w-auto object-contain select-none"
              />
            </Link>
            <p className="text-sm text-white/65 leading-relaxed mb-4">
              Student-powered campus hub uniting PW Institute of Innovation across Bengaluru,
              Noida, Pune, and Lucknow.
            </p>
            <div className="space-y-2 text-xs font-mono text-white/75">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="flex items-center gap-2 hover:text-[#FF4D29] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-[#FF4D29]" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <a
                href="mailto:support@pwioi.com"
                className="flex items-center gap-2 hover:text-[#FF4D29] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-white/45" />
                <span>support@pwioi.com</span>
              </a>
              <a
                href="tel:+919513685909"
                className="flex items-center gap-2 hover:text-[#FF4D29] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#FF4D29]" />
                <span>+91 95136 85909</span>
              </a>
              <p className="flex items-start gap-2 text-white/55 pt-1 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-white/45" />
                <span>
                  12th Floor, Brigade Signature Tower, Old Madras Rd, Bengaluru – 560049
                </span>
              </p>
            </div>
          </div>

          {/* Dedicated Pages */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                { label: 'About', to: '/' },
                { label: 'Events Feed', to: '/events' },
                { label: 'Gallery & Reels', to: '/gallery' },
                { label: 'Student Clubs', to: '/clubs' },
                { label: 'SOT & SOM Curriculum', to: '/academics' },
                { label: 'Four Campuses', to: '/campuses' },
                { label: 'Campus Life', to: '/campus-life' },
                { label: 'Student Outcomes', to: '/rockstars' },
                { label: 'Leadership & Mentors', to: '/mentors' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-[#FF4D29] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Policies */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Official Policies
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {OFFICIAL_POLICIES.map((pol) => (
                <li key={pol}>
                  <a
                    href="https://www.pwioi.club/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FF4D29] transition-colors"
                  >
                    {pol}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Socials */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Portals &amp; Socials
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80 mb-6">
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="hover:text-[#FF4D29] transition-colors cursor-pointer"
                >
                  Club President Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="hover:text-[#FF4D29] transition-colors cursor-pointer"
                >
                  Admin Review Queue
                </button>
              </li>
              <li>
                <a
                  href="https://www.pwioi.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF4D29] transition-colors"
                >
                  Official PWIOI Site
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5">
              {OFFICIAL_SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`PWIOI on ${s.label}`}
                    className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#FF4D29] border border-white/15 flex items-center justify-center text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-mono">
          <span>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.instituteName}. All rights reserved.
          </span>
          <span>Bengaluru · Noida · Pune · Lucknow</span>
        </div>
      </div>
    </footer>
  );
}
