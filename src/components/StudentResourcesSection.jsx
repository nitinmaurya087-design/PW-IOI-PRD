import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  MapPin,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/config';

export default function StudentResourcesSection({ onOpenPortal }) {
  const resources = [
    {
      title: 'Student Portal (Demo)',
      desc: 'Preview the Club President submission & admin review drawer (frontend demo only).',
      icon: UserCircle2,
      action: onOpenPortal,
      badge: 'Demo UI',
    },
    {
      title: 'Campus Directory',
      desc: 'Explore Bengaluru, Noida, Pune, and Lucknow locations & facilities.',
      icon: MapPin,
      to: '/campuses',
      badge: '4 Hubs',
    },
    {
      title: 'Events & Calendar',
      desc: 'Browse official 2026 events archive and demo upcoming sprints.',
      icon: Calendar,
      to: '/events',
      badge: 'Updated',
    },
    {
      title: 'Clubs & Leaderboard',
      desc: 'Discover student collectives, activity highlights, and scoring rules.',
      icon: Sparkles,
      to: '/clubs',
      badge: 'Directory',
    },
    {
      title: 'Official Policies',
      desc: 'Code of Conduct, Attendance, Scholarship, Examination & Anti-Ragging policies.',
      icon: ShieldCheck,
      href: 'https://www.pwioi.club/',
      badge: 'External',
    },
    {
      title: 'Student Support',
      desc: `${SITE_CONFIG.contactEmail} · +91 95136 85909`,
      icon: FileText,
      href: `mailto:${SITE_CONFIG.contactEmail}`,
      badge: 'Contact',
    },
  ];

  return (
    <section
      id="student-resources"
      aria-label="Student Resources"
      className="py-16 sm:py-20 bg-[#0B0D12] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#2DD4BF] font-semibold mb-2">
              Quick Access
            </p>
            <h2 className="font-hand font-bold text-4xl sm:text-5xl text-[#FDE047] leading-tight">
              Student Resources.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/65">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FDE047] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>
            <a
              href="tel:+919513685909"
              className="inline-flex items-center gap-1.5 hover:text-[#FDE047] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 95136 85909</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((res) => {
            const Icon = res.icon;
            const cardClass =
              'group rounded-2xl bg-[#11131A] border border-white/12 hover:border-[#FDE047]/55 p-5 transition-all flex items-start justify-between gap-4 text-left w-full';

            const inner = (
              <>
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] text-[#FDE047] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-bold text-base text-white group-hover:text-[#FDE047] transition-colors">
                        {res.title}
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.08] text-white/65">
                        {res.badge}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-1 leading-relaxed">{res.desc}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#FDE047] shrink-0 mt-1 transition-colors" />
              </>
            );

            if (res.action) {
              return (
                <button
                  key={res.title}
                  type="button"
                  onClick={res.action}
                  className={`${cardClass} cursor-pointer`}
                >
                  {inner}
                </button>
              );
            }
            if (res.to) {
              return (
                <Link key={res.title} to={res.to} className={cardClass}>
                  {inner}
                </Link>
              );
            }
            return (
              <a
                key={res.title}
                href={res.href}
                target={res.href.startsWith('http') ? '_blank' : undefined}
                rel={res.href.startsWith('http') ? 'noreferrer' : undefined}
                className={cardClass}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
