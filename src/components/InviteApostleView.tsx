import React, { useState } from 'react';
import { Send, CheckCircle2, Phone, Mail, MapPin, RotateCcw } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface InviteApostleViewProps {
  onSuccess: (name: string, eventType: string) => void;
}

export const InviteApostleView: React.FC<InviteApostleViewProps> = ({
  onSuccess,
}) => {
  const [hostName, setHostName] = useState('');
  const [ministryName, setMinistryName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState('Youth Revival / Conference');
  const [locationCity, setLocationCity] = useState('');
  const [proposedDates, setProposedDates] = useState('');
  const [eventTheme, setEventTheme] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostName || !phone || !locationCity) return;
    setSubmitted(true);
    onSuccess(hostName, eventType);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setHostName('');
    setMinistryName('');
    setPhone('');
    setEmail('');
    setEventType('Youth Revival / Conference');
    setLocationCity('');
    setProposedDates('');
    setEventTheme('');
    setNotes('');
    setSubmitted(false);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#18161B] pb-24">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#171247] via-[#231C64] to-[#140F3E] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#322A84]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2 border border-[#E89619]/60 shadow-xl shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/logo_02c8cec2.jpeg"
              alt="Majalisan Ruhu Maitsarki Official Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-2.5 text-center sm:text-left">
            <p className="text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
              Official Itinerary Desk · {MINISTRY_INFO.shortName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold tracking-tight text-white [text-wrap:balance]">
              Invite the Apostle
            </h1>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
              Extend a ministerial invitation for inter-denominational youth revivals, leadership conferences, mission consultations, and church gatherings.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
        {submitted ? (
          <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 sm:p-10 shadow-2xs text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="font-serif-title text-2xl font-bold text-[#171247]">
              Invitation Logged
            </h2>
            <p className="text-sm text-[#44403C] max-w-xl mx-auto leading-relaxed">
              Grace and peace, <strong className="font-semibold text-[#171247]">{hostName}</strong>. Your ministerial invitation for <strong className="font-semibold text-[#171247]">{eventType}</strong> in {locationCity} has reached the Apostle&apos;s itinerary desk. Our liaison office will respond promptly.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-5 py-2.5 bg-[#FAF9F6] hover:bg-[#EEECF8] text-[#231C64] border border-[#E7E3DA] text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Submit Another Invitation</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-6"
          >
            <div className="pb-4 border-b border-[#E7E3DA]">
              <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                Event &amp; Host Details
              </h2>
              <p className="text-xs sm:text-sm text-[#666170] mt-1">
                Complete the details below to submit an invitation to the ministry itinerary office.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="inv-host" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Contact Person / Host *
                </label>
                <input
                  id="inv-host"
                  type="text"
                  required
                  placeholder="Pastor / Brother / Sister"
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-ministry" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Church / Ministry Organization
                </label>
                <input
                  id="inv-ministry"
                  type="text"
                  placeholder="e.g. Grace Assembly"
                  value={ministryName}
                  onChange={(e) => setMinistryName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-phone" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="inv-phone"
                  type="tel"
                  required
                  placeholder="080... or +234..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-email" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Email Address
                </label>
                <input
                  id="inv-email"
                  type="email"
                  placeholder="host@ministry.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-type" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Nature of Program
                </label>
                <select
                  id="inv-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                >
                  <option value="Youth Revival / Conference">Youth Revival / Conference</option>
                  <option value="Frontier Mission Outreach">Frontier Mission Outreach</option>
                  <option value="Apostolic Leadership Summit">Apostolic Leadership Summit</option>
                  <option value="Kingdom Politics / Civic Gathering">Kingdom Politics / Civic Gathering</option>
                  <option value="Holy Ghost Fire Vigil">Holy Ghost Fire Vigil</option>
                </select>
              </div>

              <div>
                <label htmlFor="inv-city" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  City &amp; State / Country *
                </label>
                <input
                  id="inv-city"
                  type="text"
                  required
                  placeholder="e.g. Bauchi, Jos, Abuja, London..."
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-dates" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Proposed Date(s)
                </label>
                <input
                  id="inv-dates"
                  type="text"
                  placeholder="e.g. 14th - 16th October 2026"
                  value={proposedDates}
                  onChange={(e) => setProposedDates(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="inv-theme" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Event Theme / Focus
                </label>
                <input
                  id="inv-theme"
                  type="text"
                  placeholder="e.g. The Outpouring of the Spirit"
                  value={eventTheme}
                  onChange={(e) => setEventTheme(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="inv-notes" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Additional Notes or Logistics Details
                </label>
                <textarea
                  id="inv-notes"
                  rows={3}
                  placeholder="Expected crowd size, venue type, special requests..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>
            </div>

            <div className="pt-5 border-t border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#666170]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#E89619]" />
                  <span>{MINISTRY_INFO.contacts.phone}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E89619]" />
                  <span>{MINISTRY_INFO.contacts.email}</span>
                </span>
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-lg transition-colors inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap cursor-pointer"
              >
                <span>Submit Invitation</span>
                <Send className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </form>
        )}

        {/* Office Contact Card */}
        <div className="bg-[#171247] text-white rounded-2xl p-6 sm:p-8 border border-[#322A84] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
              Direct Liaison Office
            </p>
            <p className="text-sm text-stone-200 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E89619] shrink-0" />
              <span>{MINISTRY_INFO.headquarters}</span>
            </p>
          </div>
          <a
            href={`https://wa.me/2348061557035?text=${encodeURIComponent('Hello, I would like to invite Apostle Daniel Yusuf Adamu for a ministry programme.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 py-2.5 bg-[#231C64] hover:bg-[#322A84] border border-[#322A84] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap"
          >
            Message Itinerary Desk on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};
