import React, { useState } from 'react';
import { Flame, ArrowRight, Globe } from 'lucide-react';
import { MINISTRY_EXPRESSIONS, MINISTRY_PROGRAMS, MINISTRY_INFO } from '../data/ministryData';

interface MinistriesViewProps {
  onNavigate?: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenPrayer: () => void;
  onOpenSupport: () => void;
}

export const MinistriesView: React.FC<MinistriesViewProps> = ({
  onNavigate,
  onOpenPrayer,
  onOpenSupport,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'fellowships' | 'events' | 'outreach' | 'training'>('all');

  const filteredExpressions =
    activeTab === 'all'
      ? MINISTRY_EXPRESSIONS
      : MINISTRY_EXPRESSIONS.filter((exp) => exp.category === activeTab);

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#18161B] pb-24">
      
      {/* 30% Structural Secondary: Deep Indigo Header */}
      <section className="bg-gradient-to-br from-[#171247] via-[#231C64] to-[#140F3E] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#322A84]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FBBF24] font-bold mb-3">
              <Flame className="w-4 h-4 text-[#E89619]" />
              <span>Our 12 Ministry Expressions · {MINISTRY_INFO.shortName}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif-title font-bold tracking-tight text-white mb-4">
              Our Ministry Expressions
            </h1>

            <p className="text-base sm:text-lg text-stone-200 leading-relaxed max-w-3xl">
              Our mandate is expressed through biblical teaching, discipleship, prayer, evangelism, missions, music, leadership development and community transformation.
            </p>

            <div className="flex flex-wrap gap-2 mt-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === 'all'
                    ? 'bg-[#E89619] text-white'
                    : 'bg-[#231C64] text-stone-200 hover:bg-[#322A84]'
                }`}
              >
                All 12 Expressions
              </button>
              <button
                onClick={() => setActiveTab('training')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === 'training'
                    ? 'bg-[#E89619] text-white'
                    : 'bg-[#231C64] text-stone-200 hover:bg-[#322A84]'
                }`}
              >
                HBI & Civic Movement
              </button>
              <button
                onClick={() => setActiveTab('fellowships')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === 'fellowships'
                    ? 'bg-[#E89619] text-white'
                    : 'bg-[#231C64] text-stone-200 hover:bg-[#322A84]'
                }`}
              >
                Discipleship Fellowships
              </button>
              <button
                onClick={() => setActiveTab('events')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === 'events'
                    ? 'bg-[#E89619] text-white'
                    : 'bg-[#231C64] text-stone-200 hover:bg-[#322A84]'
                }`}
              >
                Conferences, Music & Vigils
              </button>
              <button
                onClick={() => setActiveTab('outreach')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                  activeTab === 'outreach'
                    ? 'bg-[#E89619] text-white'
                    : 'bg-[#231C64] text-stone-200 hover:bg-[#322A84]'
                }`}
              >
                MIST, Night to Shine & Missions
              </button>
            </div>
          </div>

          {/* Right Column: Live Intercessory Fire Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E89619]/40 shadow-2xl bg-[#140F3E]">
              <img
                src="/assets/aistudio/file_0000000063c4720a97ca4e9255246b99.jpg_65b57e50.jpeg"
                alt="Founder leading prayer and worship during outreach ministry"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140F3E] via-[#140F3E]/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#FBBF24] font-bold block">
                  Founder & Apostolic Visionary
                </span>
                <p className="text-xs sm:text-sm font-serif-title font-bold mt-0.5">
                  "Labourers together with the Holy Spirit across Chad, Niger, Cameroon & North-East Nigeria."
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 60% Canvas Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        
        {/* 12 Ministry Expressions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExpressions.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs flex flex-col justify-between gap-4 hover:border-[#231C64]/30 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
                    Expression {exp.number.toString().padStart(2, '0')} · {exp.tagline}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                  {exp.title}
                </h2>
                <div className="space-y-2.5 text-xs sm:text-sm text-[#44403C] leading-relaxed">
                  {exp.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E7E3DA] flex flex-wrap items-center justify-between gap-3">
                {exp.actionTab && onNavigate ? (
                  <button
                    onClick={() => onNavigate(exp.actionTab!)}
                    className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1"
                  >
                    <span>{exp.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={onOpenPrayer}
                    className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1"
                  >
                    <span>Participate / Request Prayer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  onClick={onOpenSupport}
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded transition-colors"
                >
                  Partner With Us
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Our Reach and Impact Banner */}
        <div className="bg-[#171247] text-white rounded-2xl p-8 sm:p-10 border border-[#322A84] shadow-md space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
            <Globe className="w-4 h-4 text-[#E89619]" />
            <span>Our Reach and Impact</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-white">
            Bauchi State to Chad, Niger, Cameroon & 100+ Free Hausa Teachings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-stone-200 leading-relaxed">
            <p>{MINISTRY_INFO.reachAndImpact[0]}</p>
            <p>
              {MINISTRY_INFO.reachAndImpact[2]} {MINISTRY_INFO.reachAndImpact[3]}
            </p>
          </div>
        </div>

        {/* Regular Gatherings & Programmes */}
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 shadow-2xs space-y-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              Fellowships & Annual Gatherings
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
              Ministry Programmes & Outings
            </h2>
          </div>

          <div className="divide-y divide-[#E7E3DA]">
            {MINISTRY_PROGRAMS.map((prog) => (
              <div key={prog.id} className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[#E89619] block font-mono">
                    {prog.schedule}
                  </span>
                  <h3 className="font-serif-title text-lg font-bold text-[#171247]">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-[#44403C] max-w-2xl leading-relaxed">
                    {prog.description}
                  </p>
                  <div className="text-[11px] text-[#666170] pt-1">
                    <span>Location: {prog.location}</span> · <span>Focus: {prog.audience}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenPrayer}
                  className="px-4 py-2 text-xs bg-[#FAF9F6] hover:bg-[#F1EFF9] text-[#231C64] border border-[#E7E3DA] rounded-md font-semibold self-start md:self-center shrink-0 transition-colors"
                >
                  Participate / Inquire
                </button>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
};
