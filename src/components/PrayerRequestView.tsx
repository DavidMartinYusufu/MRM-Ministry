import React, { useState } from 'react';
import { Send, ShieldCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface PrayerRequestViewProps {
  onSuccess: (name: string, category: string) => void;
}

export const PrayerRequestView: React.FC<PrayerRequestViewProps> = ({
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Spiritual Renewal & Fire');
  const [requestText, setRequestText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestText.trim()) return;
    setSubmitted(true);
    onSuccess(isAnonymous ? 'Beloved in Christ' : name.trim() || 'Intercessor', category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setName('');
    setIsAnonymous(false);
    setPhone('');
    setCategory('Spiritual Renewal & Fire');
    setRequestText('');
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
              Intercessory Altar Desk · {MINISTRY_INFO.shortName}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold tracking-tight text-white [text-wrap:balance]">
              Submit Prayer Request
            </h1>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
              Share your petition with our intercessors. We stand in faith and agreement with you for God&apos;s intervention, healing, direction, and transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-5 sm:p-6 shadow-2xs flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#E89619] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
            All prayer requests are handled with pastoral confidentiality by the intercessors of {MINISTRY_INFO.name} ({MINISTRY_INFO.alias}).
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 sm:p-10 shadow-2xs text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="font-serif-title text-2xl font-bold text-[#171247]">
              Placed Upon the Altar
            </h2>
            <p className="text-sm text-[#44403C] max-w-xl mx-auto leading-relaxed">
              Your petition under <strong className="font-semibold text-[#171247]">{category}</strong> has been received by {MINISTRY_INFO.name}. We agree with you in prayer in Jesus&apos; name.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-5 py-2.5 bg-[#FAF9F6] hover:bg-[#EEECF8] text-[#231C64] border border-[#E7E3DA] text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Send Another Prayer Request</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7E3DA]">
              <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                Prayer Petition Form
              </h2>
              <label className="flex items-center gap-2 text-xs sm:text-sm text-[#44403C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded text-[#231C64] focus:ring-[#231C64]"
                />
                <span>Keep Anonymous</span>
              </label>
            </div>

            {!isAnonymous && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="pr-name" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="pr-name"
                    type="text"
                    placeholder="Your First & Last Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                  />
                </div>
                <div>
                  <label htmlFor="pr-phone" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="pr-phone"
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="pr-category" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                Prayer Focus / Category
              </label>
              <select
                id="pr-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
              >
                <option value="Spiritual Renewal & Fire">Spiritual Renewal &amp; Fire</option>
                <option value="Deliverance & Freedom from Bondage">Deliverance &amp; Freedom from Bondage</option>
                <option value="Healing & Divine Health">Healing &amp; Divine Health</option>
                <option value="Family, Marriage & Childbearing">Family, Marriage &amp; Childbearing</option>
                <option value="Youth Career & Skill Breakthrough">Youth Career &amp; Skill Breakthrough</option>
                <option value="Salvation of Loved Ones">Salvation of Loved Ones</option>
                <option value="Peace & Protection in Bauchi State / Northern Nigeria">Peace &amp; Protection in Bauchi State / Northern Nigeria</option>
                <option value="National Governance & Civic Righteousness">National Governance &amp; Civic Righteousness</option>
              </select>
            </div>

            <div>
              <label htmlFor="pr-text" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                Your Petition / Situation *
              </label>
              <textarea
                id="pr-text"
                required
                rows={5}
                placeholder="Pour out your heart with specifics so we can stand in targeted agreement with you..."
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                className="w-full px-3.5 py-3 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
              />
            </div>

            <div className="pt-5 border-t border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#666170] italic">
                Matthew 18:19 · &ldquo;If two of you shall agree on earth...&rdquo;
              </span>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-lg transition-colors inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap cursor-pointer"
              >
                <span>Submit to the Altar</span>
                <Send className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};
