import React, { useState } from 'react';
import { Heart, Copy, Check, CheckCircle2, Building2, Smartphone, RotateCcw } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface SupportViewProps {
  onPledgeSuccess: (name: string, project: string) => void;
}

export const SupportView: React.FC<SupportViewProps> = ({
  onPledgeSuccess,
}) => {
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [targetProject, setTargetProject] = useState('Missions & Hausa-Speaking Rural Outreach');
  const [amount, setAmount] = useState('₦25,000');
  const [frequency, setFrequency] = useState('One-Time');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { zenith, opay } = MINISTRY_INFO.banking;

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donorPhone) return;
    setSubmitted(true);
    onPledgeSuccess(donorName, targetProject);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setDonorName('');
    setDonorPhone('');
    setDonorEmail('');
    setTargetProject('Missions & Hausa-Speaking Rural Outreach');
    setAmount('₦25,000');
    setFrequency('One-Time');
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
              Partner With Us · Sowing a Seed of Love
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold tracking-tight text-white [text-wrap:balance]">
              Support &amp; Partner With the Ministry
            </h1>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
              You can be part of what God is doing by sowing a seed of love towards advancing the Gospel, biblical discipleship, youth empowerment, missions, and community transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
        {/* Official Banking Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Zenith Bank */}
          <div className="bg-white p-6 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#171247] uppercase tracking-wider inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#E89619]" />
                <span>{zenith.bankName}</span>
              </span>
              <span className="text-xs font-mono text-[#666170]">
                SWIFT: {zenith.swiftCode}
              </span>
            </div>

            <div className="text-xs font-semibold text-[#18161B]">
              Account Name: {zenith.accountName}
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E7E3DA] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] text-[#666170] block">Naira Account</span>
                  <span className="font-mono font-bold text-base text-[#171247] tabular-nums">
                    {zenith.nairaAccount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('zenith-ngn', zenith.nairaAccount)}
                  className="min-h-[36px] px-3 py-1.5 text-xs font-bold text-[#231C64] hover:bg-[#EEECF8] rounded-md inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedKey === 'zenith-ngn' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'zenith-ngn' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E7E3DA] flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] text-[#666170] block">Dollar Account (USD)</span>
                  <span className="font-mono font-bold text-base text-[#171247] tabular-nums">
                    {zenith.dollarAccount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('zenith-usd', zenith.dollarAccount)}
                  className="min-h-[36px] px-3 py-1.5 text-xs font-bold text-[#231C64] hover:bg-[#EEECF8] rounded-md inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedKey === 'zenith-usd' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'zenith-usd' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* OPay */}
          <div className="bg-white p-6 rounded-2xl border border-[#E7E3DA] shadow-2xs flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#171247] uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#E89619]" />
                  <span>{opay.bankName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyValue('opay', opay.accountNumber)}
                  className="min-h-[36px] px-3 py-1.5 text-xs font-bold text-[#231C64] hover:bg-[#EEECF8] rounded-md inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'opay' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === 'opay' ? 'Copied!' : 'Copy Account'}</span>
                </button>
              </div>

              <div className="p-4 bg-[#FAF9F6] rounded-xl border border-[#E7E3DA]">
                <span className="text-[11px] text-[#666170] block mb-1">OPay Account Number</span>
                <div className="text-2xl font-bold font-mono tracking-wider text-[#171247] tabular-nums">
                  {opay.accountNumber}
                </div>
              </div>

              <div className="text-xs font-semibold text-[#18161B]">
                Account Name: {opay.accountName}
              </div>
            </div>

            <p className="text-xs text-[#666170] pt-3 border-t border-[#E7E3DA]">
              Enquiries: {MINISTRY_INFO.contacts.phone} · {MINISTRY_INFO.contacts.email}
            </p>
          </div>
        </div>

        {/* Pledge Form or Confirmation */}
        {submitted ? (
          <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 sm:p-10 shadow-2xs text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="font-serif-title text-2xl font-bold text-[#171247]">
              Partnership Pledge Received
            </h2>
            <p className="text-sm text-[#44403C] max-w-xl mx-auto leading-relaxed">
              Thank you, <strong className="font-semibold text-[#171247]">{donorName}</strong>. Your seed of love towards <strong className="font-semibold text-[#171247]">{targetProject}</strong> has been noted. May God bless and keep you.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-5 py-2.5 bg-[#FAF9F6] hover:bg-[#EEECF8] text-[#231C64] border border-[#E7E3DA] text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Make Another Pledge</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handlePledgeSubmit}
            className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-6"
          >
            <div className="pb-4 border-b border-[#E7E3DA]">
              <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                Confirm Partnership Pledge
              </h2>
              <p className="text-xs sm:text-sm text-[#666170] mt-1">
                Let us know the area of ministry you are partnering with so we can thank you and pray with you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label htmlFor="sup-project" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Partnership Area
                </label>
                <select
                  id="sup-project"
                  value={targetProject}
                  onChange={(e) => setTargetProject(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                >
                  <option value="Missions & Hausa-Speaking Rural Outreach">Missions &amp; Hausa-Speaking Rural Outreach (Nigeria, Chad, Niger, Cameroon)</option>
                  <option value="Holy Ghost Bible Institute (HBI) Scholarships">Holy Ghost Bible Institute (HBI) Training &amp; Scholarships</option>
                  <option value="MATASA Initiative for Sustainable Transformation (MIST)">MATASA Initiative for Sustainable Transformation (MIST)</option>
                  <option value="Digital Evangelism & 100+ Free Hausa Audio Teachings">Digital Evangelism &amp; Free Hausa Audio Teachings</option>
                  <option value="Night to Shine & Community Inclusion">Night to Shine &amp; Community Development</option>
                  <option value="General Ministry & Programme Support">General Ministry &amp; Programme Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="sup-amount" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Pledge Amount / Currency *
                </label>
                <input
                  id="sup-amount"
                  type="text"
                  required
                  placeholder="e.g. ₦10,000, $50..."
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="sup-frequency" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Partnership Type
                </label>
                <select
                  id="sup-frequency"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                >
                  <option value="One-Time">One-Time Seed</option>
                  <option value="Monthly Partner">Monthly Partner</option>
                  <option value="Quarterly Partner">Quarterly Partner</option>
                  <option value="Volunteering / Professional Assistance">Volunteering / Professional Assistance</option>
                </select>
              </div>

              <div>
                <label htmlFor="sup-name" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Your Full Name *
                </label>
                <input
                  id="sup-name"
                  type="text"
                  required
                  placeholder="Name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div>
                <label htmlFor="sup-phone" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="sup-phone"
                  type="tel"
                  required
                  placeholder="+234..."
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="sup-email" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Email (Optional)
                </label>
                <input
                  id="sup-email"
                  type="email"
                  placeholder="partner@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>
            </div>

            <div className="pt-5 border-t border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#666170]">
                {MINISTRY_INFO.contacts.phone} · {MINISTRY_INFO.contacts.email}
              </span>
              <button
                type="submit"
                className="min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-lg transition-colors inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current shrink-0" />
                <span>Confirm Partner Pledge</span>
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};
