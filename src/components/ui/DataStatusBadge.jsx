import React from 'react';
import { BadgeCheck, AlertCircle, Info } from 'lucide-react';

const STATUS_STYLES = {
  official: {
    label: 'Official website data',
    shortLabel: 'Official data',
    icon: BadgeCheck,
    light: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dark: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  demo: {
    label: 'Demo content — replace with verified information',
    shortLabel: 'Demo content',
    icon: AlertCircle,
    light: 'bg-amber-50 text-amber-800 border-amber-200',
    dark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  'needs-verification': {
    label: 'Needs verification',
    shortLabel: 'Needs verification',
    icon: Info,
    light: 'bg-slate-100 text-slate-700 border-slate-200',
    dark: 'bg-white/10 text-white/80 border-white/20',
  },
};

export default function DataStatusBadge({
  status = 'official',
  tone = 'light',
  compact = true,
  className = '',
}) {
  const cfg = STATUS_STYLES[status] || STATUS_STYLES['needs-verification'];
  const Icon = cfg.icon;
  const text = compact ? cfg.shortLabel : cfg.label;

  return (
    <span
      title={cfg.label}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-mono font-medium tracking-wide whitespace-nowrap ${
        tone === 'dark' ? cfg.dark : cfg.light
      } ${className}`}
    >
      <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
