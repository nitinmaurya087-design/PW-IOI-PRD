import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BadgeCheck, UploadCloud, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';
import { getCampusLabel } from '../data/config';
import ShinyButton from './ui/ShinyButton';

// Phase 2 Interactive Frontend Demo:
// (1) In-Account Club President Upload Flow (NO separate dashboard per PRD Section 4.6)
// (2) Admin Review & Approval Queue that publishes live to Events state!
export default function PortalDrawer({ isOpen, onClose, onPublishEvent }) {
  const [role, setRole] = useState('president'); // 'president' | 'admin'
  const [submissions, setSubmissions] = useState([
    {
      id: 'sub-101',
      title: 'Friday WebGL & Shaders Jam',
      campus: 'noida',
      club: 'PixelCraft Studio',
      category: 'Workshop',
      venue: 'Creator Studio, Sector 126',
      date: '2027-02-18',
      displayDate: '18 Feb 2027 · 04:00 PM IST',
      summary: 'Interactive creative coding session exploring GLSL fragment shaders in the browser.',
      status: 'In Review',
    },
  ]);

  const [form, setForm] = useState({
    title: '',
    campus: 'bengaluru',
    club: 'ByteForge AI',
    category: 'Club Event',
    venue: '',
    summary: '',
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) {
      setError('Please enter both an event title and recap/summary.');
      return;
    }
    setError('');
    const newItem = {
      id: `sub-${Date.now()}`,
      ...form,
      date: '2027-02-22',
      displayDate: '22 Feb 2027 · 05:00 PM IST',
      status: 'In Review',
    };
    setSubmissions((prev) => [newItem, ...prev]);
    setForm({ ...form, title: '', venue: '', summary: '' });
    setSuccessMsg('Submitted to Admin Review Queue (switch to Admin tab to approve live!).');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleApprove = (sub) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === sub.id ? { ...s, status: 'Published' } : s))
    );
    onPublishEvent({
      id: `evt-${Date.now()}`,
      title: sub.title,
      campus: sub.campus,
      club: sub.club,
      category: sub.category,
      status: 'upcoming',
      date: sub.date,
      displayDate: sub.displayDate,
      venue: sub.venue || `${getCampusLabel(sub.campus)} Campus`,
      attendees: 45,
      summary: sub.summary,
      coverImage: '/images/events/published-default.jpg',
      isNew: true,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0E1116]/75 backdrop-blur-sm flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Student Account & Club Publishing Portal Demo"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#FAFAF7] h-full overflow-y-auto shadow-2xl border-l border-[#E4E2DA] flex flex-col"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#FAFAF7]/95 backdrop-blur-md border-b border-[#E4E2DA] px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#FF4D29] font-semibold">
                  Phase 2 Interactive Demo
                </span>
                <h2 className="font-display font-bold text-xl text-[#0E1116]">
                  Student Account &amp; Club Uploads
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close portal drawer"
                className="w-10 h-10 rounded-full bg-[#F2F1EC] hover:bg-[#0E1116] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 flex-1">
              {/* Role Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#F2F1EC] border border-[#E4E2DA]">
                <button
                  type="button"
                  onClick={() => setRole('president')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    role === 'president' ? 'bg-[#0E1116] text-white' : 'text-[#5F6672]'
                  }`}
                >
                  <BadgeCheck className="w-4 h-4" />
                  <span>Club President</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    role === 'admin' ? 'bg-[#0E1116] text-white' : 'text-[#5F6672]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Queue ({submissions.filter((s) => s.status === 'In Review').length})</span>
                </button>
              </div>

              {role === 'president' ? (
                <>
                  {/* Simulated Logged-in Student Profile Card */}
                  <div className="bg-white rounded-2xl border border-[#E4E2DA] p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-[#0E1116]">Aarav Menon</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF4D29]/12 text-[#FF4D29] text-[10px] font-mono font-semibold">
                          <BadgeCheck className="w-3 h-3" />
                          Club President
                        </span>
                      </div>
                      <p className="text-xs text-[#5F6672] mt-0.5">
                        ByteForge AI · Bengaluru · Rank #1 · 640 pts this semester
                      </p>
                    </div>
                  </div>

                  {/* In-Account Upload Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl border border-[#E4E2DA] p-5 space-y-4"
                  >
                    <h3 className="font-display font-bold text-base text-[#0E1116] flex items-center gap-2">
                      <UploadCloud className="w-4 h-4 text-[#FF4D29]" />
                      Submit New Event / Work Log
                    </h3>

                    {error && (
                      <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                        {error}
                      </p>
                    )}
                    {successMsg && (
                      <p className="text-xs text-[#0F8A5F] bg-[#0F8A5F]/10 border border-[#0F8A5F]/25 rounded-xl px-3 py-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        {successMsg}
                      </p>
                    )}

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#5F6672] mb-1">
                        Event Title *
                      </label>
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="e.g., AI Agents Build Night"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-mono uppercase text-[#5F6672] mb-1">
                          Campus
                        </label>
                        <select
                          value={form.campus}
                          onChange={(e) => setForm({ ...form, campus: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px]"
                        >
                          <option value="bengaluru">Bengaluru</option>
                          <option value="noida">Noida</option>
                          <option value="pune">Pune</option>
                          <option value="lucknow">Lucknow</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase text-[#5F6672] mb-1">
                          Category
                        </label>
                        <select
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm min-h-[44px]"
                        >
                          <option>Club Event</option>
                          <option>Workshop</option>
                          <option>Hackathon</option>
                          <option>Masterclass</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#5F6672] mb-1">
                        Short Summary *
                      </label>
                      <textarea
                        rows={3}
                        value={form.summary}
                        onChange={(e) => setForm({ ...form, summary: e.target.value })}
                        placeholder="Describe what students will build or learn..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E2DA] text-sm"
                      />
                    </div>

                    <ShinyButton type="submit" size="md" className="w-full">
                      Submit for Admin Approval
                    </ShinyButton>
                  </form>
                </>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-[#5F6672]">
                    Approving an item atomically publishes it live to the{' '}
                    <strong>Events</strong> feed on this page (frontend-only demo simulation).
                  </p>
                  {submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="bg-white rounded-2xl border border-[#E4E2DA] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono text-[#5F6672] uppercase">
                            {getCampusLabel(sub.campus)} · {sub.club}
                          </span>
                          <h4 className="font-display font-bold text-base text-[#0E1116]">
                            {sub.title}
                          </h4>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold shrink-0 flex items-center gap-1 ${
                            sub.status === 'Published'
                              ? 'bg-[#0F8A5F]/12 text-[#0F8A5F]'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {sub.status === 'Published' ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {sub.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#5F6672]">{sub.summary}</p>
                      {sub.status !== 'Published' && (
                        <ShinyButton
                          onClick={() => handleApprove(sub)}
                          size="sm"
                          fillColor="#0F8A5F"
                          accentColor="#34D399"
                          accentSoftColor="#6EE7B7"
                          className="w-full"
                        >
                          Approve &amp; Publish Live (+50 pts)
                        </ShinyButton>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
