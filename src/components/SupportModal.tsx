import React, { useState } from 'react';
import { X, Heart, Copy, Check, CheckCircle2, Building2, Smartphone } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPledgeSuccess: (name: string, project: string) => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({
  isOpen,
  onClose,
  onPledgeSuccess,
}) => {
  if (!isOpen) return null;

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
    setTimeout(() => {
      onPledgeSuccess(donorName, targetProject);
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="bg-[#FAF9F6] rounded-2xl shadow-2xl max-w-lg w-full max-h-[92vh] flex flex-col border border-[#E7E3DA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#171247] text-white px-6 py-4 flex items-center justify-between border-b border-[#231C64]">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-[#FBBF24] font-bold block">
              Partner With Us · Sowing a Seed of Love
            </span>
            <h3 className="font-serif-title text-xl font-bold text-white">
              Support the Ministry
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-300 hover:text-white hover:bg-[#231C64]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          <p className="text-[#44403C] leading-relaxed">
            You can be part of what God is doing by sowing a seed of love towards advancing the Gospel, strengthening biblical discipleship, empowering young people, supporting missions, developing leaders and promoting community transformation.
          </p>

          {/* Official Ministry Banking Details */}
          <div className="space-y-3">
            {/* Zenith Bank */}
            <div className="bg-white p-4 rounded-xl border border-[#E7E3DA] shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#171247] uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#E89619]" />
                  <span>{zenith.bankName}</span>
                </span>
                <span className="text-[10px] font-mono text-[#666170] bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#E7E3DA]">
                  SWIFT: {zenith.swiftCode}
                </span>
              </div>

              <div className="text-[11px] font-semibold text-[#18161B]">
                Account Name: {zenith.accountName}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 bg-[#FAF9F6] rounded-lg border border-[#E7E3DA] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-[#666170] block">Naira Account</span>
                    <span className="font-mono font-bold text-sm text-[#171247]">{zenith.nairaAccount}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('zenith-ngn', zenith.nairaAccount)}
                    className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedKey === 'zenith-ngn' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'zenith-ngn' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="p-2.5 bg-[#FAF9F6] rounded-lg border border-[#E7E3DA] flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-[#666170] block">Dollar Account (USD)</span>
                    <span className="font-mono font-bold text-sm text-[#171247]">{zenith.dollarAccount}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('zenith-usd', zenith.dollarAccount)}
                    className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedKey === 'zenith-usd' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'zenith-usd' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* OPay */}
            <div className="bg-white p-4 rounded-xl border border-[#E7E3DA] shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#171247] uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#E89619]" />
                  <span>{opay.bankName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyValue('opay', opay.accountNumber)}
                  className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1"
                >
                  {copiedKey === 'opay' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'opay' ? 'Copied Number!' : 'Copy Account'}</span>
                </button>
              </div>
              <div className="text-base font-bold font-mono tracking-wider text-[#171247]">
                {opay.accountNumber}
              </div>
              <div className="text-[11px] font-semibold text-[#18161B]">
                Account Name: {opay.accountName}
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-[#171247] text-base">Partnership Pledge Received!</h4>
              <p className="text-[#666170] leading-relaxed">
                Thank you, {donorName}. Your seed of love towards <strong className="font-semibold">{targetProject}</strong> has been noted. May God bless and keep you.
              </p>
            </div>
          ) : (
            <form onSubmit={handlePledgeSubmit} className="space-y-4 pt-2 border-t border-[#E7E3DA]">
              <div className="space-y-1">
                <label className="block font-semibold text-[#18161B]">
                  Partnership Area
                </label>
                <select
                  value={targetProject}
                  onChange={(e) => setTargetProject(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                >
                  <option value="Missions & Hausa-Speaking Rural Outreach">Missions & Hausa-Speaking Rural Outreach (Nigeria, Chad, Niger, Cameroon)</option>
                  <option value="Holy Ghost Bible Institute (HBI) Scholarships">Holy Ghost Bible Institute (HBI) Training & Scholarships</option>
                  <option value="MATASA Initiative for Sustainable Transformation (MIST)">MATASA Initiative for Sustainable Transformation (MIST)</option>
                  <option value="Digital Evangelism & 100+ Free Hausa Audio Teachings">Digital Evangelism & Free Hausa Audio Teachings</option>
                  <option value="Night to Shine & Community Inclusion">Night to Shine & Community Development</option>
                  <option value="General Ministry & Programme Support">General Ministry & Programme Support</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#18161B] mb-1">
                    Pledge Amount / Currency
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₦10,000, $50..."
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#18161B] mb-1">
                    Partnership Type
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                  >
                    <option value="One-Time">One-Time Seed</option>
                    <option value="Monthly Partner">Monthly Partner</option>
                    <option value="Quarterly Partner">Quarterly Partner</option>
                    <option value="Volunteering / Professional Assistance">Volunteering / Professional Assistance</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#18161B] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#18161B] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+234..."
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#18161B] mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="partner@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E7E3DA] rounded-md focus:ring-1 focus:ring-[#231C64] bg-white"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-[#666170]">
                  {MINISTRY_INFO.contacts.phone} · {MINISTRY_INFO.contacts.email}
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md transition-colors inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>Confirm Partner Pledge</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
