import React, { useState } from 'react';
import { Check, Copy, CheckCircle2, RotateCcw, AlertCircle, Loader2 } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface SonsAndDaughtersViewProps {
  onRegistrationSuccess: (fullName: string) => void;
}

interface RegistrationFormData {
  fullName: string;
  gender: string;
  phone: string;
  email: string;
  stateOfOrigin: string;
  stateOfResidence: string;
  residentialAddress: string;
  occupation: string;
  marriageStatus: string;
  birthMonth: string;
  birthDay: string;
  churchDenomination: string;
  accountName: string;
  bankName: string;
  accountNumber: string;
  statementOfCommitment: string;
}

const INITIAL_FORM: RegistrationFormData = {
  fullName: '',
  gender: '',
  phone: '',
  email: '',
  stateOfOrigin: '',
  stateOfResidence: '',
  residentialAddress: '',
  occupation: '',
  marriageStatus: '',
  birthMonth: '',
  birthDay: '',
  churchDenomination: '',
  accountName: '',
  bankName: '',
  accountNumber: '',
  statementOfCommitment: '',
};

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAYS_IN_MONTH: Record<string, number> = {
  January: 31,
  February: 29,
  March: 31,
  April: 30,
  May: 31,
  June: 30,
  July: 31,
  August: 31,
  September: 30,
  October: 31,
  November: 30,
  December: 31,
};

const MARRIAGE_STATUSES = [
  'Single',
  'Married',
  'Widowed',
  'Divorced',
  'Prefer not to say',
];

function formatRegistrationText(data: RegistrationFormData): string {
  const birthday =
    data.birthMonth || data.birthDay
      ? [data.birthMonth, data.birthDay].filter(Boolean).join(' ')
      : '';

  const lines = [
    'SONS AND DAUGHTERS REGISTRATION',
    'MAJALISAN RUHU MAITSARKI OUTREACH MINISTRIES INC. (HOLY GHOST PARLIAMENT NIGERIA)',
    '',
    `Full Name: ${data.fullName || 'Not provided'}`,
    `Gender: ${data.gender || 'Not provided'}`,
    `Phone Number: ${data.phone || 'Not provided'}`,
    `Email Address: ${data.email || 'Not provided'}`,
    `State of Origin: ${data.stateOfOrigin || 'Not provided'}`,
    `State of Residence: ${data.stateOfResidence || 'Not provided'}`,
    `Residential Address: ${data.residentialAddress || 'Not provided'}`,
    `Occupation: ${data.occupation || 'Not provided'}`,
    `Marriage Status: ${data.marriageStatus || 'Not provided'}`,
    `Birthday (Month & Day): ${birthday || 'Not provided'}`,
    `Church Denomination: ${data.churchDenomination || 'Not provided'}`,
    `Account Name: ${data.accountName || 'Not provided'}`,
    `Bank Name: ${data.bankName || 'Not provided'}`,
    `Account Number: ${data.accountNumber || 'Not provided'}`,
    `Statement of Commitment: ${data.statementOfCommitment || 'Not provided'}`,
  ];

  return lines.join('\n');
}

export const SonsAndDaughtersView: React.FC<SonsAndDaughtersViewProps> = ({
  onRegistrationSuccess,
}) => {
  const [formData, setFormData] = useState<RegistrationFormData>(INITIAL_FORM);
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationFormData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const maxDays = formData.birthMonth ? DAYS_IN_MONTH[formData.birthMonth] ?? 31 : 31;
  const days = Array.from({ length: maxDays }, (_, idx) => String(idx + 1));

  const updateField = <K extends keyof RegistrationFormData>(
    key: K,
    value: RegistrationFormData[K]
  ) => {
    setFormData((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'birthMonth' && prev.birthDay) {
        const limit = DAYS_IN_MONTH[value] ?? 31;
        if (Number(prev.birthDay) > limit) {
          next.birthDay = '';
        }
      }
      return next;
    });
  };

  const toggleRadioField = (key: 'gender' | 'marriageStatus', value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: prev[key] === value ? '' : value,
    }));
  };

  const handleCopy = (sourceData: RegistrationFormData = formData) => {
    const formatted = formatRegistrationText(sourceData);
    navigator.clipboard?.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const requestInit: RequestInit = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      };

      let response = await fetch('/api/sons-and-daughters/register', requestInit);

      if (response.status === 404) {
        response = await fetch(
          '/.netlify/functions/register-sons-daughters',
          requestInit
        );
      }

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setSubmitError(
          result.error ||
            'Could not save your registration to Google Sheets right now. Please try again or use Copy / WhatsApp.'
        );
        return;
      }

      try {
        const existingRaw = localStorage.getItem('mrm_sons_daughters_registrations');
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        const entry = {
          ...formData,
          submittedAt: new Date().toISOString(),
        };
        localStorage.setItem(
          'mrm_sons_daughters_registrations',
          JSON.stringify([entry, ...existing].slice(0, 50))
        );
      } catch {
        // Ignore storage quota or private browsing errors
      }

      setSubmittedRecord(formData);
      onRegistrationSuccess(formData.fullName.trim() || 'Family Member');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        'Network error while submitting your registration. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmittedRecord(null);
    setSubmitError(null);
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
              {MINISTRY_INFO.name} · {MINISTRY_INFO.alias}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold tracking-tight text-white [text-wrap:balance]">
              Sons and Daughters Registration
            </h1>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
              Welcome to the family. Whether you are a son or daughter of the ministry, we warmly welcome you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8">
        {/* Welcome Letter */}
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-3">
          <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
            Welcome to the Family!
          </h2>
          <p className="text-sm text-[#44403C] leading-relaxed">
            We are delighted that you desire to identify with the family of Majalisan Ruhu Maitsarki Outreach Ministries. This registration provides an opportunity for us to know you, maintain meaningful fellowship, strengthen relationships, and build a family united by faith, love, service, and the vision of God&apos;s Kingdom.
          </p>
          <p className="text-sm text-[#44403C] leading-relaxed">
            Whether you are a son or daughter of the ministry, we warmly welcome you. Please complete the information below. All fields are optional.
          </p>
        </div>

        {/* Registration Form or Submitted Confirmation */}
        {submittedRecord ? (
          <div className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E7E3DA]">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                    Welcome Home{submittedRecord.fullName ? `, ${submittedRecord.fullName}` : ''}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#666170] mt-1">
                    Your Sons and Daughters registration has been recorded. You may copy your summary below or submit directly via WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm bg-[#FAF9F6] p-5 rounded-xl border border-[#E7E3DA]">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Full Name</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.fullName || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Gender</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.gender || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Phone Number</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.phone || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Email Address</span>
                <span className="font-semibold text-[#171247] break-all">{submittedRecord.email || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">State of Origin</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.stateOfOrigin || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">State of Residence</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.stateOfResidence || 'Not provided'}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Residential Address</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.residentialAddress || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Occupation</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.occupation || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Marriage Status</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.marriageStatus || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Birthday (Month &amp; Day)</span>
                <span className="font-semibold text-[#171247]">
                  {[submittedRecord.birthMonth, submittedRecord.birthDay].filter(Boolean).join(' ') || 'Not provided'}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Church Denomination</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.churchDenomination || 'Not provided'}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Account Name</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.accountName || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Bank Name</span>
                <span className="font-semibold text-[#171247]">{submittedRecord.bankName || 'Not provided'}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666170] block">Account Number</span>
                <span className="font-semibold text-[#171247] font-mono tabular-nums">{submittedRecord.accountNumber || 'Not provided'}</span>
              </div>
              {submittedRecord.statementOfCommitment && (
                <div className="sm:col-span-2 pt-2 border-t border-[#E7E3DA]">
                  <span className="text-[11px] uppercase tracking-wider text-[#666170] block mb-1">
                    Statement of Commitment
                  </span>
                  <p className="text-[#44403C] leading-relaxed whitespace-pre-line">
                    {submittedRecord.statementOfCommitment}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(submittedRecord)}
                className="min-h-[44px] px-5 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                <span>{copied ? 'Registration Copied' : 'Copy Registration Details'}</span>
              </button>

              <a
                href={`https://wa.me/2348061557035?text=${encodeURIComponent(formatRegistrationText(submittedRecord))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 bg-[#231C64] hover:bg-[#171247] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center whitespace-nowrap"
              >
                Send via WhatsApp
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-4 py-2.5 bg-[#FAF9F6] hover:bg-[#EEECF8] text-[#231C64] border border-[#E7E3DA] text-xs sm:text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>New Registration</span>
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
                Registration Form
              </h2>
              <p className="text-xs sm:text-sm text-[#666170] mt-1">
                All fields are optional. You may submit the form with only the information you wish to provide.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label htmlFor="sd-fullname" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Full Name
                </label>
                <input
                  id="sd-fullname"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Gender */}
              <div className="sm:col-span-2">
                <span className="block text-xs sm:text-sm font-semibold text-[#171247] mb-2">
                  Gender
                </span>
                <div className="grid grid-cols-2 sm:max-w-sm gap-3">
                  {['Male', 'Female'].map((option) => {
                    const selected = formData.gender === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => toggleRadioField('gender', option)}
                        className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#EEECF8] border-[#231C64] text-[#171247] font-semibold'
                            : 'bg-[#FAF9F6] border-[#E7E3DA] text-[#44403C] hover:border-[#231C64]/40'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? 'border-[#231C64]' : 'border-[#8C8696]'
                          }`}
                        >
                          {selected && <span className="w-2 h-2 rounded-full bg-[#E89619]" />}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="sd-phone" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="sd-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="sd-email" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Email Address
                </label>
                <input
                  id="sd-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* State of Origin */}
              <div>
                <label htmlFor="sd-origin" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  State of Origin
                </label>
                <input
                  id="sd-origin"
                  type="text"
                  placeholder="Enter your state of origin"
                  value={formData.stateOfOrigin}
                  onChange={(e) => updateField('stateOfOrigin', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* State of Residence */}
              <div>
                <label htmlFor="sd-residence" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  State of Residence
                </label>
                <input
                  id="sd-residence"
                  type="text"
                  placeholder="Enter your current state of residence"
                  value={formData.stateOfResidence}
                  onChange={(e) => updateField('stateOfResidence', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Residential Address */}
              <div className="sm:col-span-2">
                <label htmlFor="sd-address" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Residential Address
                </label>
                <input
                  id="sd-address"
                  type="text"
                  placeholder="Enter your residential address"
                  value={formData.residentialAddress}
                  onChange={(e) => updateField('residentialAddress', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Occupation */}
              <div>
                <label htmlFor="sd-occupation" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Occupation
                </label>
                <input
                  id="sd-occupation"
                  type="text"
                  placeholder="Enter your occupation"
                  value={formData.occupation}
                  onChange={(e) => updateField('occupation', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Church Denomination */}
              <div>
                <label htmlFor="sd-denomination" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Church Denomination
                </label>
                <input
                  id="sd-denomination"
                  type="text"
                  placeholder="Enter your church denomination"
                  value={formData.churchDenomination}
                  onChange={(e) => updateField('churchDenomination', e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>

              {/* Marriage Status */}
              <div className="sm:col-span-2">
                <span className="block text-xs sm:text-sm font-semibold text-[#171247] mb-2">
                  Marriage Status
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {MARRIAGE_STATUSES.map((status) => {
                    const selected = formData.marriageStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => toggleRadioField('marriageStatus', status)}
                        className={`min-h-[44px] px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors text-left cursor-pointer ${
                          selected
                            ? 'bg-[#EEECF8] border-[#231C64] text-[#171247] font-semibold'
                            : 'bg-[#FAF9F6] border-[#E7E3DA] text-[#44403C] hover:border-[#231C64]/40'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? 'border-[#231C64]' : 'border-[#8C8696]'
                          }`}
                        >
                          {selected && <span className="w-2 h-2 rounded-full bg-[#E89619]" />}
                        </span>
                        <span className="truncate">{status}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Birthday (Month and Day Only) */}
              <div className="sm:col-span-2">
                <span className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                  Birthday (Month and Day Only)
                </span>
                <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                  <select
                    aria-label="Birth Month"
                    value={formData.birthMonth}
                    onChange={(e) => updateField('birthMonth', e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                  >
                    <option value="">Month</option>
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Birth Day"
                    value={formData.birthDay}
                    onChange={(e) => updateField('birthDay', e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                  >
                    <option value="">Day</option>
                    {days.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-xs text-[#666170] mt-1.5">
                  Year of birth is not required.
                </p>
              </div>

              {/* Account Details (Optional) */}
              <div className="sm:col-span-2 pt-3 border-t border-[#E7E3DA]">
                <span className="block text-xs sm:text-sm font-semibold text-[#171247]">
                  Account Details (Optional)
                </span>
                <p className="text-xs text-[#666170] mt-0.5 mb-3">
                  You may provide your bank details below if you wish.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="sd-account-name" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                      Account Name
                    </label>
                    <input
                      id="sd-account-name"
                      type="text"
                      placeholder="Enter your account name"
                      value={formData.accountName}
                      onChange={(e) => updateField('accountName', e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sd-bank-name" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                      Bank Name
                    </label>
                    <input
                      id="sd-bank-name"
                      type="text"
                      placeholder="Enter your bank name"
                      value={formData.bankName}
                      onChange={(e) => updateField('bankName', e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sd-account-number" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1.5">
                      Account Number
                    </label>
                    <input
                      id="sd-account-number"
                      type="text"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="\d{1,10}"
                      placeholder="Enter up to 10 digits"
                      value={formData.accountNumber}
                      onChange={(e) =>
                        updateField(
                          'accountNumber',
                          e.target.value.replace(/\D/g, '').slice(0, 10)
                        )
                      }
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                    />
                    <p className="text-xs text-[#666170] mt-1">
                      Numbers only, up to 10 digits.
                    </p>
                  </div>
                </div>
              </div>

              {/* Statement of Commitment */}
              <div className="sm:col-span-2">
                <label htmlFor="sd-statement" className="block text-xs sm:text-sm font-semibold text-[#171247] mb-1">
                  Statement of Commitment
                </label>
                <p className="text-xs text-[#666170] mb-2">
                  You may use this space to express your commitment, expectations, desire to serve, or what being part of this family means to you.
                </p>
                <textarea
                  id="sd-statement"
                  rows={4}
                  placeholder="Write your statement here..."
                  value={formData.statementOfCommitment}
                  onChange={(e) => updateField('statementOfCommitment', e.target.value)}
                  className="w-full px-3.5 py-3 text-sm border border-[#E7E3DA] rounded-lg bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#231C64]/20 focus:border-[#231C64]"
                />
              </div>
            </div>

            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-900 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-medium">{submitError}</p>
                  <a
                    href={`https://wa.me/2348061557035?text=${encodeURIComponent(formatRegistrationText(formData))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-[#231C64] underline hover:text-[#171247]"
                  >
                    Send directly via WhatsApp instead →
                  </a>
                </div>
              </div>
            )}

            {/* Submit & Copy Controls */}
            <div className="pt-5 border-t border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] disabled:opacity-60 rounded-lg transition-colors shadow-sm inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
                <span>{isSubmitting ? 'Submitting...' : 'Submit Registration'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(formData)}
                className="min-h-[44px] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#231C64] bg-[#FAF9F6] hover:bg-[#EEECF8] border border-[#E7E3DA] rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" />
                )}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Completed Registration'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Closing Family Message */}
        <div className="bg-[#171247] text-white rounded-2xl p-6 sm:p-8 border border-[#322A84] text-center space-y-2.5 shadow-sm">
          <p className="text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
            You Are Family. You Belong. You Matter.
          </p>
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl mx-auto">
            We believe that God&apos;s purpose is advanced through meaningful relationships, spiritual growth, unity, and shared commitment. We look forward to growing together as one family.
          </p>
          <p className="font-serif-title italic text-sm text-[#FBBF24] pt-1">
            Reconciliation and Transformation.
          </p>
        </div>
      </section>
    </div>
  );
};
