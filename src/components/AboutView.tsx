import React from 'react';
import { Globe, Headphones, ShieldCheck } from 'lucide-react';
import { MINISTRY_INFO, MINISTRY_PILLARS } from '../data/ministryData';

interface AboutViewProps {
  onNavigate: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenSupport: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onOpenInvite,
  onOpenSupport,
}) => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#18161B] pb-24">
      
      {/* 30% Structural Secondary: Deep Indigo Header */}
      <section className="bg-gradient-to-br from-[#171247] via-[#231C64] to-[#140F3E] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#322A84]">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          
          <div className="w-28 h-28 rounded-2xl bg-white p-2 border-2 border-[#E89619]/60 shadow-xl shrink-0 flex items-center justify-center">
            <img src="/assets/aistudio/logo_02c8cec2.jpeg" alt="Majalisan Ruhu Maitsarki Official Logo" className="w-full h-full object-contain" />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
              <span>About the Ministry · Established {MINISTRY_INFO.established}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif-title font-bold tracking-tight text-white">
              Who We Are
            </h1>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-2xl">
              {MINISTRY_INFO.whoWeAre[0]}
            </p>
          </div>

        </div>
      </section>

      {/* Main Content (60% Canvas) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        
        {/* Meet the Founder & Apostle */}
        <div className="bg-white rounded-2xl border border-[#E7E3DA] shadow-2xs overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 relative min-h-[280px] sm:min-h-[320px] bg-[#171247]">
            <img
              src="/assets/aistudio/file_0000000089a072468c2e8ff33bb2fc81_d7483117.png"
              alt="Founder and Apostle of Majalisan Ruhu Maitsarki Outreach Ministries Inc."
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#140F3E] to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <span className="text-[10px] uppercase tracking-widest text-[#FBBF24] font-bold block">
                Founder & Apostle
              </span>
              <span className="text-xs font-medium text-stone-200">
                Holy Ghost Parliament Nigeria
              </span>
            </div>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              Established {MINISTRY_INFO.established} · {MINISTRY_INFO.headquarters}
            </div>
            <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
              Raising a Transformed Generation
            </h2>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {MINISTRY_INFO.whoWeAre[1]}
            </p>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {MINISTRY_INFO.whoWeAre[2]}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenInvite}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#231C64] hover:bg-[#171247] rounded-md transition-colors"
              >
                Enquiries & Invitations
              </button>
              <span className="text-[11px] text-[#666170] font-medium">
                Motto: {MINISTRY_INFO.motto}
              </span>
            </div>
          </div>
        </div>

        {/* Who We Are Continued + Motto */}
        <div className="bg-white p-8 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-3">
          <div className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
            Our Identity & Calling
          </div>
          <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
            Motto: {MINISTRY_INFO.motto}
          </h2>
          <p className="text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.whoWeAre[3]}
          </p>
        </div>

        {/* Our Mandate */}
        <div className="bg-white p-8 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-3">
          <div className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
            Our Mandate
          </div>
          <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
            Person, Presence & Power of the Holy Spirit
          </h2>
          <p className="text-sm sm:text-base text-[#18161B] leading-relaxed font-serif-title italic bg-[#FAF9F6] p-4 rounded-xl border border-[#E7E3DA]">
            "{MINISTRY_INFO.mandate}"
          </p>
          <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.mandateNote}
          </p>
        </div>

        {/* Our Vision */}
        <div className="bg-[#171247] text-white p-8 sm:p-10 rounded-2xl border border-[#322A84] shadow-md space-y-4">
          <div className="text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
            Our Vision
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-white">
            100 Million Young People, Beginning in Northern Nigeria
          </h2>
          <p className="text-base text-stone-100 leading-relaxed font-medium">
            "{MINISTRY_INFO.vision.text}"
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#322A84] text-xs text-stone-200 leading-relaxed">
            <div className="p-4 bg-[#231C64]/70 rounded-xl border border-[#322A84]">
              {MINISTRY_INFO.vision.paragraphs[0]}
            </div>
            <div className="p-4 bg-[#231C64]/70 rounded-xl border border-[#322A84]">
              {MINISTRY_INFO.vision.paragraphs[1]}
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="bg-white p-8 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-3">
          <div className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
            Our Mission
          </div>
          <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
            Labourers Together With the Holy Spirit
          </h2>
          <p className="text-sm sm:text-base text-[#18161B] leading-relaxed font-serif-title italic bg-[#FAF9F6] p-4 rounded-xl border border-[#E7E3DA]">
            "{MINISTRY_INFO.mission.statement}"
          </p>
          <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.mission.paragraphs[0]}
          </p>
          <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.mission.paragraphs[1]}
          </p>
        </div>

        {/* Our Reach and Impact */}
        <div className="bg-white p-8 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#231C64] font-bold">
            <Globe className="w-4 h-4 text-[#E89619]" />
            <span>Our Reach and Impact</span>
          </div>
          <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
            Across North-East Nigeria, Chad, Niger & Cameroon
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.reachAndImpact.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#44403C] pt-2">
            <div className="p-4 bg-[#FAF9F6] rounded-xl border border-[#E7E3DA] flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#231C64] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#171247] mb-0.5">Cross-Border Missions:</strong>
                Republic of Chad, Republic of Niger, Cameroon, and rural communities across North-East Nigeria.
              </div>
            </div>
            <div className="p-4 bg-[#FAF9F6] rounded-xl border border-[#E7E3DA] flex items-start gap-3">
              <Headphones className="w-5 h-5 text-[#E89619] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-[#171247] mb-0.5">100+ Free Hausa Audio Teachings:</strong>
                Freely accessible teachings covering Christian faith, prayer, spiritual growth, and Christian living.
              </div>
            </div>
          </div>
        </div>

        {/* 10 Foundational Convictions */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              WHAT WE UPHOLD
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
              Our 10 Foundational Convictions
            </h2>
            <p className="text-xs text-[#666170] mt-1">
              Biblical convictions that shape our identity, teachings, relationships, programmes and approach to Christian service.
            </p>
          </div>

          <div className="space-y-3">
            {MINISTRY_PILLARS.map((pillar) => (
              <div 
                key={pillar.number}
                className="bg-white p-5 rounded-xl border border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs hover:border-[#231C64]/30 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#231C64] text-[#FBBF24] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-serif-title text-sm font-bold text-[#171247]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#666170] mt-0.5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Commitment */}
        <div className="bg-white p-8 rounded-2xl border border-[#E7E3DA] shadow-2xs space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E89619] font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Our Commitment</span>
          </div>
          <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
            Faithful to Scripture, Centred on Christ
          </h2>
          <div className="space-y-2.5 text-xs sm:text-sm text-[#44403C] leading-relaxed">
            {MINISTRY_INFO.commitment.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-6 sm:p-8 bg-[#F4F1EA] rounded-2xl border border-[#E7E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif-title text-base font-bold text-[#171247]">
              Partner With Us — Sowing a Seed of Love
            </h3>
            <p className="text-xs text-[#666170]">
              Become part of this work through prayer, participation, service, partnership, or enquiries ({MINISTRY_INFO.contacts.phone}).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={onOpenInvite}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#231C64] hover:bg-[#171247] rounded-md transition-colors shadow-sm"
            >
              Contact / Invite
            </button>
            <button
              onClick={onOpenSupport}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md transition-colors shadow-sm"
            >
              Partner & Banking Info
            </button>
          </div>
        </div>

      </section>

    </div>
  );
};
