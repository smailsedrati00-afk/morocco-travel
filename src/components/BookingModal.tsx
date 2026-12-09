import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Users, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BookingRequest } from '../types';

export const BookingModal: React.FC = () => {
  const { bookingTarget, closeBookingModal, submitBookingRequest, currentUser, t } = useApp();

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [travelDate, setTravelDate] = useState('2027-04-15');
  const [travelers, setTravelers] = useState(2);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<BookingRequest | null>(null);

  if (!bookingTarget) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (!travelDate) {
      setError('Please select a preferred travel date.');
      return;
    }
    const created = submitBookingRequest({
      type: bookingTarget.type,
      itemId: bookingTarget.itemId,
      itemTitle: bookingTarget.itemTitle,
      fullName: fullName.trim(),
      email: email.trim(),
      travelDate,
      travelers: Math.max(1, Number(travelers) || 1),
      notes: notes.trim(),
    });
    setSubmitted(created);
  };

  const handleClose = () => {
    setSubmitted(null);
    setError('');
    closeBookingModal();
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF7F2] dark:bg-[#171412] border border-black/15 dark:border-[#D9B98C]/20 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7900]">
              Demo Trip Request · {bookingTarget.type}
            </p>
            <h3 className="text-lg font-bold mt-0.5 line-clamp-1">{bookingTarget.itemTitle}</h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.common.close}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center space-y-4 py-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="text-xl font-bold">Demo Request Recorded</h4>
              <p className="text-sm text-[#5C544D] dark:text-[#BDBDBD]">
                Reference <span className="font-mono font-semibold text-[#FF7900]">{submitted.id}</span> has been saved to your local trip planner for{' '}
                <span className="font-semibold text-[#171412] dark:text-white">{submitted.travelers} traveler(s)</span> on{' '}
                <span className="font-semibold text-[#171412] dark:text-white">{submitted.travelDate}</span>.
              </p>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-300">
                {t.common.demoNotice}
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <Link
                  to="/saved"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-xl bg-[#FF7900] text-white text-sm font-semibold hover:bg-[#e56d00] transition-colors"
                >
                  Manage Requests
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 text-sm font-medium cursor-pointer"
                >
                  {t.common.close}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 flex items-start gap-2.5 text-xs text-[#5C544D] dark:text-[#BDBDBD]">
                <AlertCircle className="w-4 h-4 text-[#FF7900] shrink-0 mt-0.5" />
                <span>{t.common.demoNotice}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Travelers</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">Preferences & Notes (Optional)</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred regions, dietary notes, or custom pacing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B0B0B] border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#FF7900]"
                />
              </div>

              {error && <p className="text-xs text-red-500">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Demo Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
