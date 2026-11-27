import React, { useState } from 'react';
import { 
  Flame, 
  Heart, 
  BookOpen, 
  Music, 
  MapPin, 
  ChevronRight, 
  Users, 
  Send,
  Calendar,
  Play,
  GraduationCap,
  Globe,
  Headphones,
  Building2,
  Smartphone,
  Copy,
  Check,
  Phone,
  Mail
} from 'lucide-react';
import { 
  MINISTRY_INFO, 
  MINISTRY_PILLARS, 
  MINISTRY_EXPRESSIONS 
} from '../data/ministryData';
import revivalWorshipBg from '../assets/images/revival_worship_cry_1795433784896.jpg';
import bauchiSunriseBg from '../assets/images/bauchi_sunrise_land_1795433785032.jpg';
import apostolicFireBg from '../assets/images/apostolic_fire_altar_1795433784714.jpg';
import kingdomPoliticsBg from '../assets/images/kingdom_politics_study_1795433785499.jpg';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenPrayer: () => void;
  onOpenSupport: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenInvite,
  onOpenPrayer,
  onOpenSupport,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const { zenith, opay } = MINISTRY_INFO.banking;

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-[#18161B] pb-24">
      
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#171247] via-[#231C64] to-[#140F3E] text-white p-6 sm:p-10 lg:p-14 xl:p-16 relative overflow-hidden shadow-xl border border-[#322A84]/40">
          
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#E89619]/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-96 h-96 rounded-full bg-[#EA580C]/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Left Column: Official Headline & Call to Actions */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
              
              <div className="inline-flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
                <Flame className="w-4 h-4 text-[#EA580C] fill-current shrink-0" />
                <span>EST. {MINISTRY_INFO.established} · {MINISTRY_INFO.headquarters}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif-title font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                Welcome to <span className="text-[#E89619]">Majalisan Ruhu Maitsarki</span> Outreach Ministries Inc.
              </h1>

              <div className="text-sm sm:text-base font-semibold text-[#FBBF24] tracking-wide">
                (HOLY GHOST PARLIAMENT NIGERIA) · Motto: {MINISTRY_INFO.motto}
              </div>

              <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-xl">
                {MINISTRY_INFO.tagline} For over two decades, our commitment has remained centred on Jesus Christ and the transforming work of the Holy Spirit.
              </p>

              {/* Action Buttons (Kingdom Politics link commented out for later use) */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {/* <button
                  onClick={() => onNavigate('politics')}
                  className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md transition-colors shadow-md inline-flex items-center gap-2"
                >
                  <span>Register in Bauchi Forum (20 LGAs)</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button> */}

                <button
                  onClick={onOpenSupport}
                  className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md transition-colors shadow-md inline-flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current shrink-0" />
                  <span>Partner / Sow a Seed</span>
                </button>

                <button
                  onClick={() => onNavigate('about')}
                  className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#322A84]/70 hover:bg-[#322A84] border border-[#E89619]/40 rounded-md transition-colors inline-flex items-center gap-2"
                >
                  <span>About the Ministry</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  onClick={onOpenPrayer}
                  className="px-4 py-3 text-xs sm:text-sm font-medium text-stone-300 hover:text-white rounded-md transition-colors inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-[#FBBF24]" />
                  <span>Prayer Request</span>
                </button>
              </div>

            </div>

            {/* Right Column: Founder & Ministry Hero Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-[#171247]/95 rounded-2xl p-4 sm:p-5 border border-[#322A84]/70 shadow-2xl w-full max-w-md backdrop-blur-sm relative group">
                
                <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full rounded-xl overflow-hidden border border-[#E89619]/40 bg-[#140F3E] shadow-inner">
                  <img
                    src="/assets/aistudio/file_000000001d0c71f4b9ee29c51c9c1f14_60638718.png"
                    alt="Founder and Apostle of Majalisan Ruhu Maitsarki Outreach Ministries Inc."
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140F3E] via-[#140F3E]/30 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white p-1 shadow-lg border border-[#E89619]/50 flex items-center justify-center">
                    <img
                      src="/assets/aistudio/logo_02c8cec2.jpeg"
                      alt="Majalisan Ruhu Maitsarki Official Crest"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#FBBF24] font-bold block">
                      Founder & Apostle
                    </span>
                    <h3 className="font-serif-title text-lg sm:text-xl font-bold text-white leading-tight mt-0.5">
                      Majalisan Ruhu Maitsarki
                    </h3>
                    <p className="text-[11px] text-stone-200 italic mt-0.5">
                      "Reconciliation and Transformation"
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2 text-left text-xs">
                  <div className="p-2.5 bg-[#231C64]/70 rounded-lg border border-[#322A84]/60">
                    <span className="text-[10px] text-stone-300 block">Established</span>
                    <span className="font-semibold text-white">31 Dec 2000</span>
                  </div>
                  <div className="p-2.5 bg-[#231C64]/70 rounded-lg border border-[#322A84]/60">
                    <span className="text-[10px] text-stone-300 block">Headquarters</span>
                    <span className="font-semibold text-[#FBBF24]">Bauchi, NE Nigeria</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Quick Metric Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-white rounded-xl border border-[#E7E3DA] p-6 shadow-2xs grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F1EFF9] text-[#231C64] flex items-center justify-center shrink-0 border border-[#231C64]/10">
              <Users className="w-6 h-6 text-[#231C64]" />
            </div>
            <div>
              <div className="text-xs text-[#666170] uppercase font-semibold tracking-wider">Our Vision</div>
              <div className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247] tabular-nums">
                100 Million Youth
              </div>
              <div className="text-xs text-[#666170]">Transformed into Christ's image, starting in Northern Nigeria</div>
            </div>
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-[#E7E3DA] md:pl-6">
            <div className="w-12 h-12 rounded-xl bg-[#FFF8EB] text-[#E89619] flex items-center justify-center shrink-0 border border-[#E89619]/20">
              <Globe className="w-6 h-6 text-[#E89619]" />
            </div>
            <div>
              <div className="text-xs text-[#666170] uppercase font-semibold tracking-wider">Missions Reach</div>
              <div className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247]">
                4 Nations & NE Nigeria
              </div>
              <div className="text-xs text-[#666170]">Outreaches across Chad, Niger, Cameroon & North-East Nigeria</div>
            </div>
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-[#E7E3DA] md:pl-6">
            <div className="w-12 h-12 rounded-xl bg-[#F1EFF9] text-[#231C64] flex items-center justify-center shrink-0 border border-[#231C64]/10">
              <Headphones className="w-6 h-6 text-[#231C64]" />
            </div>
            <div>
              <div className="text-xs text-[#666170] uppercase font-semibold tracking-wider">Digital Evangelism</div>
              <div className="text-xl sm:text-2xl font-serif-title font-bold text-[#171247] tabular-nums">
                100+ Audio Teachings
              </div>
              <div className="text-xs text-[#666170]">Freely accessible Hausa Christian teachings</div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Mandate, Vision & Mission Trio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
            ABOUT THE MINISTRY
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif-title font-bold text-[#171247] mt-1">
            Mandate, Vision & Mission
          </h2>
          <p className="text-xs sm:text-sm text-[#666170] mt-2">
            Centred on Jesus Christ, grounded in the authority of the written Word of God, and committed to the fellowship, leadership and empowerment of the Holy Spirit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Our Mandate */}
          <div className="bg-[#F4F1EA] rounded-2xl p-8 border border-[#E7E3DA] flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#E89619] text-white flex items-center justify-center mb-6 shadow-sm">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-[#171247] mb-3">
                Our Mandate
              </h3>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed mb-6">
                {MINISTRY_INFO.mandate}
              </p>
            </div>
            <button
              onClick={() => onNavigate('about')}
              className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1.5 self-start"
            >
              <span>Read Who We Are</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 2: Our Vision */}
          <div className="bg-[#F4F1EA] rounded-2xl p-8 border border-[#E7E3DA] flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#231C64] text-[#FBBF24] flex items-center justify-center mb-6 shadow-sm">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-[#171247] mb-3">
                Our Vision
              </h3>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed mb-6">
                {MINISTRY_INFO.vision.text} We envision a generation established in Christ, rooted in the Word, empowered by the Holy Spirit and equipped to influence families, institutions and nations.
              </p>
            </div>
            <button
              onClick={() => onNavigate('hbi')}
              className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1.5 self-start"
            >
              <span>Explore HBI Training</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 3: Our Mission */}
          <div className="bg-[#F4F1EA] rounded-2xl p-8 border border-[#E7E3DA] flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-full bg-[#EA580C] text-white flex items-center justify-center mb-6 shadow-sm">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-[#171247] mb-3">
                Our Mission
              </h3>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed mb-6">
                {MINISTRY_INFO.mission.statement} We commit ourselves to evangelism, discipleship, prayer, missions and teaching with particular attention to Hausa-speaking communities and young people.
              </p>
            </div>
            <button
              onClick={() => onNavigate('ministries')}
              className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1.5 self-start"
            >
              <span>View 12 Ministry Expressions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. A Welcome Note + Founder Mosaic */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Responsive Founder & Ministry Photographic Mosaic */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-64 sm:h-60 rounded-2xl bg-[#231C64] overflow-hidden shadow-md border border-[#E7E3DA] group">
                <img
                  src="/assets/aistudio/file_0000000089a072468c2e8ff33bb2fc81_d7483117.png"
                  alt="Founder and Apostle in traditional Northern Nigerian attire"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171247] via-[#171247]/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#FBBF24] font-bold block">
                    Founder & Apostle
                  </span>
                  <h4 className="font-serif-title font-bold text-base mt-0.5">
                    Family of Love
                  </h4>
                  <p className="text-[11px] text-stone-200 mt-0.5 leading-snug">
                    Centred on Jesus Christ and the transforming work of the Holy Spirit.
                  </p>
                </div>
              </div>

              <div className="min-h-[10rem] rounded-2xl bg-white p-5 border border-[#E7E3DA] flex flex-col justify-between gap-3 shadow-2xs">
                <span className="text-3xl font-serif-title font-bold text-[#E89619] tabular-nums">2000</span>
                <div>
                  <h5 className="font-bold text-xs text-[#171247]">Founded 31 December 2000</h5>
                  <p className="text-[11px] text-[#666170] mt-0.5">
                    Over two decades of discipleship, prayer, evangelism and practical service.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:pt-6">
              <div className="relative h-56 rounded-2xl bg-[#171247] overflow-hidden shadow-md border border-[#E7E3DA] group">
                <img
                  src="/assets/aistudio/file_0000000063c4720a97ca4e9255246b99.jpg_65b57e50.jpeg"
                  alt="Founder leading fervent prayer and revival worship"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140F3E] via-[#140F3E]/30 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#FBBF24] font-bold block">
                    Holy Ghost & Fire Nights
                  </span>
                  <h5 className="font-serif-title font-bold text-sm">
                    Prayer, Intercession & Worship
                  </h5>
                </div>
              </div>

              <div className="rounded-2xl bg-[#171247] overflow-hidden shadow-md border border-[#322A84] flex flex-col">
                <div className="h-44 bg-gradient-to-b from-[#FAF9F6] to-[#EEECF8] pt-3 px-3 flex items-end justify-center overflow-hidden">
                  <img
                    src="/assets/aistudio/file_0000000061847246beed7ebaab91b3ab_bb624133.png"
                    alt="Founder teaching the Scriptures from the pulpit"
                    className="w-full h-full object-contain object-bottom"
                  />
                </div>
                <div className="p-4 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#FBBF24] font-bold block">
                    Written Word of God
                  </span>
                  <h4 className="font-serif-title font-bold text-sm mt-0.5">
                    Person, Presence & Power
                  </h4>
                  <p className="text-[11px] text-stone-300 mt-0.5">
                    Grounded in Scripture, obedience and godly character.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Welcome Note */}
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              A WELCOME NOTE
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-title font-bold text-[#171247] leading-tight">
              A Family of Love, Built Through the Word & Spirit
            </h2>
            <div className="space-y-3 text-sm text-[#44403C] leading-relaxed">
              <p>{MINISTRY_INFO.welcomeNote[1]}</p>
              <p>{MINISTRY_INFO.welcomeNote[2]}</p>
              <p>{MINISTRY_INFO.welcomeNote[3]}</p>
              <p>{MINISTRY_INFO.welcomeNote[4]}</p>
              <p className="font-serif-title italic text-[#171247] font-medium pt-1">
                "{MINISTRY_INFO.welcomeNote[5]} {MINISTRY_INFO.welcomeNote[6]}"
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-2.5 text-xs font-semibold text-white bg-[#231C64] hover:bg-[#171247] rounded transition-colors"
              >
                About the Ministry →
              </button>
              <button
                onClick={onOpenInvite}
                className="text-xs font-semibold text-[#E89619] hover:underline"
              >
                Enquiries & Invitations
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 5. "Watch, Listen & Experience" (4 Media Cards with Generated Backgrounds) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              WATCH AND LISTEN
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-title font-bold text-[#171247] mt-1">
              Revival Sounds & Messages
            </h2>
          </div>
          <button
            onClick={() => onNavigate('juya-ni')}
            className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1"
          >
            <span>Explore Music Ministry & JUYA NI Album</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Cards Grid (Preserved prior solid-indigo + gradient design for easy revert if needed) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          
          {/* Card 1: Juya Ni */}
          <div 
            onClick={() => onNavigate('juya-ni')}
            className="group rounded-xl overflow-hidden bg-[#171247] text-white p-6 flex flex-col justify-between min-h-[19rem] sm:min-h-[20.5rem] lg:h-80 relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-[#322A84]/50"
          >
            <img
              src={revivalWorshipBg}
              alt="Worshippers lifting hands in consecration and prayer"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center z-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A28]/95 via-[#171247]/65 to-[#140F3E]/55 z-10" />
            <div className="relative z-20 flex justify-between items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] bg-[#140F3E]/70 px-2.5 py-1 rounded backdrop-blur-xs">
                Music Ministry
              </span>
              <Music className="w-5 h-5 text-[#E89619] shrink-0 drop-shadow" />
            </div>
            <div className="relative z-20 space-y-2">
              <h3 className="font-serif-title text-xl font-bold group-hover:text-[#FBBF24] transition-colors">
                Juya Ni Album
              </h3>
              <p className="text-xs text-stone-200 line-clamp-2">
                Gospel music communicating biblical truths, encouraging faith and directing hearts towards God.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#FBBF24] font-medium">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Listen to JUYA NI</span>
              </div>
            </div>
          </div>

          {/* Card 2: 100+ Hausa Audio Teachings */}
          <div 
            onClick={() => onNavigate('ministries')}
            className="group rounded-xl overflow-hidden bg-[#231C64] text-white p-6 flex flex-col justify-between min-h-[19rem] sm:min-h-[20.5rem] lg:h-80 relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-[#322A84]/50"
          >
            <img
              src={bauchiSunriseBg}
              alt="Golden sunrise breaking across the hills and valleys of Bauchi"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center z-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A28]/95 via-[#171247]/65 to-[#140F3E]/55 z-10" />
            <div className="relative z-20 flex justify-between items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] bg-[#140F3E]/70 px-2.5 py-1 rounded backdrop-blur-xs">
                Digital Evangelism
              </span>
              <Headphones className="w-5 h-5 text-[#E89619] shrink-0 drop-shadow" />
            </div>
            <div className="relative z-20 space-y-2">
              <h3 className="font-serif-title text-xl font-bold group-hover:text-[#FBBF24] transition-colors">
                100+ Hausa Audio Teachings
              </h3>
              <p className="text-xs text-stone-200 line-clamp-2">
                Freely accessible teachings covering Christian faith, biblical understanding, prayer and practical living.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#FBBF24] font-medium">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Explore Reach & Teachings</span>
              </div>
            </div>
          </div>

          {/* Card 3: Holy Ghost and Fire Nights */}
          <div 
            onClick={() => onNavigate('ministries')}
            className="group rounded-xl overflow-hidden bg-[#171247] text-white p-6 flex flex-col justify-between min-h-[19rem] sm:min-h-[20.5rem] lg:h-80 relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-[#322A84]/50"
          >
            <img
              src={apostolicFireBg}
              alt="Candlelit sanctuary prayer altar during an overnight vigil"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center z-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A28]/95 via-[#171247]/65 to-[#140F3E]/55 z-10" />
            <div className="relative z-20 flex justify-between items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] bg-[#140F3E]/70 px-2.5 py-1 rounded backdrop-blur-xs">
                Monthly Vigil
              </span>
              <Flame className="w-5 h-5 text-[#EA580C] shrink-0 drop-shadow" />
            </div>
            <div className="relative z-20 space-y-2">
              <h3 className="font-serif-title text-xl font-bold group-hover:text-[#FBBF24] transition-colors">
                Holy Ghost and Fire Nights
              </h3>
              <p className="text-xs text-stone-200 line-clamp-2">
                Monthly prayer vigils dedicated to prayer, intercession, worship and spiritual renewal.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#FBBF24] font-medium">
                <span>View Prayer Vigils</span>
              </div>
            </div>
          </div>

          {/* Card 4: Holy Ghost Bible Institute */}
          <div 
            onClick={() => onNavigate('hbi')}
            className="group rounded-xl overflow-hidden bg-[#231C64] text-white p-6 flex flex-col justify-between min-h-[19rem] sm:min-h-[20.5rem] lg:h-80 relative cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 border border-[#322A84]/50"
          >
            <img
              src={kingdomPoliticsBg}
              alt="Open Bible on a dark wooden lectern lit by a warm study lamp"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center z-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A28]/95 via-[#171247]/65 to-[#140F3E]/55 z-10" />
            <div className="relative z-20 flex justify-between items-start gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FBBF24] bg-[#140F3E]/70 px-2.5 py-1 rounded backdrop-blur-xs">
                Theological Training
              </span>
              <BookOpen className="w-5 h-5 text-[#E89619] shrink-0 drop-shadow" />
            </div>
            <div className="relative z-20 space-y-2">
              <h3 className="font-serif-title text-xl font-bold group-hover:text-[#FBBF24] transition-colors">
                Holy Ghost Bible Institute (HBI)
              </h3>
              <p className="text-xs text-stone-200 line-clamp-2">
                Equipping believers and emerging ministers with sound biblical knowledge and practical ministry skills.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-[#FBBF24] font-medium">
                <span>Explore 13 HBI Schools</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Our 12 Ministry Expressions Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              OUR MINISTRY EXPRESSIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
              12 Expressions of Discipleship, Missions & Service
            </h2>
          </div>
          <button
            onClick={() => onNavigate('ministries')}
            className="text-xs font-bold text-[#231C64] hover:text-[#171247] inline-flex items-center gap-1 shrink-0"
          >
            <span>Read Full Details of All 12 Expressions</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MINISTRY_EXPRESSIONS.map((exp) => (
            <div
              key={exp.id}
              onClick={() => onNavigate(exp.actionTab || 'ministries')}
              className="bg-white p-5 rounded-xl border border-[#E7E3DA] hover:border-[#231C64]/40 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#E89619] uppercase">
                    Expression {exp.number.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] text-[#666170] truncate">{exp.tagline}</span>
                </div>
                <h3 className="font-serif-title text-base font-bold text-[#171247]">
                  {exp.title}
                </h3>
                <p className="text-xs text-[#666170] mt-1.5 line-clamp-3 leading-relaxed">
                  {exp.paragraphs[0]}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#231C64] inline-flex items-center gap-1">
                <span>{exp.actionLabel || 'Learn more'}</span>
                <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Gatherings & MIST Youth Empowerment (with Founder Preaching Spotlight) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 sm:p-12 shadow-sm">
          
          <div className="flex items-center justify-between pb-6 border-b border-[#E7E3DA] mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
                FELLOWSHIPS & EMPOWERMENT
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
                Gather, Grow and Serve Together
              </h2>
            </div>
            <button
              onClick={() => onNavigate('ministries')}
              className="text-xs font-semibold text-[#231C64] hover:underline hidden sm:block"
            >
              View all 12 expressions →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Box: Holy Ghost & Fire Nights + Hour of Transformation */}
            <div className="lg:col-span-5 bg-[#FAF9F6] p-6 rounded-xl border border-[#E7E3DA] space-y-4">
              <div>
                <span className="text-[11px] font-mono text-[#E89619] font-bold uppercase">
                  Monthly Vigils & Weekly Fellowship
                </span>
                <h3 className="font-serif-title text-xl font-bold text-[#171247] mt-0.5">
                  Holy Ghost and Fire Nights & Hour of Transformation
                </h3>
              </div>

              <p className="text-xs text-[#44403C] leading-relaxed">
                Dedicated to biblical teaching, prayer, intercession, worship and spiritual renewal—helping young people build a strong Christian foundation and intercede for the Church, communities and nations.
              </p>

              <div className="space-y-2 text-xs text-[#666170] pt-2 border-t border-[#E7E3DA]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#E89619] shrink-0" />
                  <span>Weekly Hour of Transformation · Monthly Fire Nights</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E89619] shrink-0" />
                  <span>Bauchi State, North-East Nigeria & Regional Outreaches</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenPrayer}
                  className="w-full py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white text-xs font-semibold rounded transition-colors shadow-sm"
                >
                  Join in Prayer / Submit Petition
                </button>
              </div>
            </div>

            {/* Right Box: MIST Empowerment + Founder Preaching Spotlight */}
            <div className="lg:col-span-7 bg-[#171247] rounded-xl text-white grid grid-cols-1 sm:grid-cols-12 overflow-hidden border border-[#322A84] shadow-md">
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <div className="inline-block px-3 py-1 bg-[#E89619] text-white font-bold text-[11px] rounded uppercase tracking-wider">
                    MIST · Night to Shine · HBI
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-white leading-tight">
                    MATASA Initiative for Sustainable Transformation
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                    A youth-led non-profit NGO equipping young people with practical skills, responsible citizenship, self-reliance, rural outreach and community development.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-3 text-xs">
                  <span className="text-[#FBBF24] font-medium">Building self-reliant, Christ-centred youth</span>
                  <button
                    onClick={() => onNavigate('hbi')}
                    className="px-4 py-2.5 bg-white text-[#171247] hover:bg-stone-100 font-bold rounded text-xs transition-colors self-start"
                  >
                    Explore HBI & Expressions →
                  </button>
                </div>
              </div>

              <div className="sm:col-span-5 bg-gradient-to-b from-[#FAF9F6] via-[#F4F1EA] to-[#EEECF8] flex flex-col justify-end items-center pt-5 px-3 relative min-h-[240px] sm:min-h-full">
                <img
                  src="/assets/aistudio/file_00000000a6d071f4ab7735d097d911d3_4954ef7d.png"
                  alt="Founder preaching and imparting youth at Majalisan Ruhu Maitsarki Outreach Ministries Inc."
                  className="w-full max-w-[230px] h-56 sm:h-64 object-contain object-bottom"
                />
                <div className="w-full bg-[#140F3E]/95 text-center py-2 px-3 -mx-3 border-t border-[#E89619]/40">
                  <span className="text-[10px] uppercase tracking-wider text-[#FBBF24] font-bold block">
                    Founder & Apostolic Visionary
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Our Reach and Impact & Our 10 Foundational Convictions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 space-y-12">
        <div className="bg-white rounded-2xl border border-[#E7E3DA] p-8 sm:p-10 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              OUR REACH AND IMPACT
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247]">
              From Bauchi State to Chad, Niger, Cameroon & Beyond
            </h2>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
              {MINISTRY_INFO.reachAndImpact[0]}
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E7E3DA] space-y-1.5">
              <Headphones className="w-6 h-6 text-[#E89619]" />
              <h4 className="font-serif-title font-bold text-base text-[#171247]">
                100+ Free Hausa Audio Teachings
              </h4>
              <p className="text-[#44403C] leading-relaxed">
                {MINISTRY_INFO.reachAndImpact[2]} {MINISTRY_INFO.reachAndImpact[3]}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E7E3DA] space-y-1.5">
              <Globe className="w-6 h-6 text-[#231C64]" />
              <h4 className="font-serif-title font-bold text-base text-[#171247]">
                Cross-Cultural & Rural Missions
              </h4>
              <p className="text-[#44403C] leading-relaxed">
                {MINISTRY_INFO.reachAndImpact[4]}
              </p>
            </div>
          </div>
        </div>

        {/* 10 Foundational Convictions */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
              OUR FOUNDATIONAL CONVICTIONS
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
              What We Uphold
            </h2>
            <p className="text-xs text-[#666170] mt-1">
              Ten biblical convictions guiding our pursuit of a generation that knows the Person, carries the Presence and manifests the Power of the Holy Spirit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MINISTRY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white p-5 rounded-xl border border-[#E7E3DA] flex items-start gap-3.5 shadow-2xs"
              >
                <span className="w-8 h-8 rounded-lg bg-[#231C64] text-[#FBBF24] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-serif-title font-bold text-sm text-[#171247]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#666170] mt-1 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Our Commitment Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="relative rounded-2xl bg-[#231C64] text-white p-6 sm:p-12 lg:p-14 overflow-hidden border border-[#322A84] shadow-lg">
          <div className="max-w-3xl mx-auto text-center space-y-4 relative z-10">
            <span className="text-xs uppercase tracking-widest text-[#FBBF24] font-bold">
              OUR COMMITMENT
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-title font-bold tracking-tight [text-wrap:balance]">
              "Raising a generation that knows the Person, carries the Presence and manifests the Power of the Holy Spirit."
            </h2>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-serif-title italic">
              "{MINISTRY_INFO.commitment[0]} {MINISTRY_INFO.commitment[4]}"
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              {/* <button
                onClick={() => onNavigate('politics')}
                className="px-6 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold text-xs rounded transition-colors shadow-sm"
              >
                Visit Bauchi State Politics Forum
              </button> */}
              <button
                onClick={onOpenSupport}
                className="px-6 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold text-xs rounded transition-colors shadow-sm"
              >
                Partner With Us (Seed of Love)
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-2.5 bg-[#171247] hover:bg-[#140F3E] text-white border border-[#322A84] font-semibold text-xs rounded transition-colors"
              >
                Read Full About & Mandate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Partner With Us (Banking Details) & Contact Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Partner With Us & Banking Details */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 shadow-2xs space-y-5">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
                PARTNER WITH US
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-[#171247] mt-1">
                Sowing a Seed of Love
              </h2>
              <p className="text-xs sm:text-sm text-[#44403C] mt-2 leading-relaxed">
                Whether through prayer, volunteering, financial support, professional assistance or other forms of partnership, you can be part of what God is doing through this ministry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Zenith Bank Card */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E3DA] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#171247] inline-flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#E89619]" />
                    <span>{zenith.bankName}</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#666170] bg-white px-2 py-0.5 rounded border border-[#E7E3DA]">
                    SWIFT: {zenith.swiftCode}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-[#18161B]">
                  {zenith.accountName}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#E7E3DA]">
                    <div>
                      <span className="text-[10px] text-[#666170] block">Naira Account</span>
                      <span className="font-mono font-bold text-sm text-[#171247]">{zenith.nairaAccount}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('home-ngn', zenith.nairaAccount)}
                      className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1"
                    >
                      {copiedKey === 'home-ngn' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'home-ngn' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-[#E7E3DA]">
                    <div>
                      <span className="text-[10px] text-[#666170] block">Dollar Account</span>
                      <span className="font-mono font-bold text-sm text-[#171247]">{zenith.dollarAccount}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('home-usd', zenith.dollarAccount)}
                      className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1"
                    >
                      {copiedKey === 'home-usd' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'home-usd' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* OPay Card */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E3DA] flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#171247] inline-flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4 text-[#E89619]" />
                      <span>{opay.bankName}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => copyValue('home-opay', opay.accountNumber)}
                      className="text-[11px] font-bold text-[#231C64] hover:underline inline-flex items-center gap-1"
                    >
                      {copiedKey === 'home-opay' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'home-opay' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="bg-white px-3 py-2.5 rounded-lg border border-[#E7E3DA]">
                    <span className="text-[10px] text-[#666170] block">Account Number</span>
                    <span className="font-mono font-bold text-base text-[#171247]">{opay.accountNumber}</span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#18161B]">
                    Account Name: {opay.accountName}
                  </div>
                </div>

                <button
                  onClick={onOpenSupport}
                  className="w-full py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold rounded-md transition-colors text-xs shadow-2xs"
                >
                  Submit Partnership Pledge
                </button>
              </div>
            </div>
          </div>

          {/* Contact Us Card */}
          <div className="lg:col-span-5 bg-[#F4F1EA] rounded-2xl border border-[#E7E3DA] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#E89619] font-bold">
                CONTACT US
              </span>
              <h2 className="text-2xl font-serif-title font-bold text-[#171247]">
                Enquiries, Programmes & Invitations
              </h2>
              <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed">
                For enquiries, partnership opportunities, ministry programmes, invitations, teachings and other information, reach us through our official channels:
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-[#E7E3DA] flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E89619] shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-[#666170] block">Telephone</span>
                    <span className="font-bold text-[#171247] text-sm">{MINISTRY_INFO.contacts.phone}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#E7E3DA] flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E89619] shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-[#666170] block">Email</span>
                    <span className="font-bold text-[#171247] text-sm">{MINISTRY_INFO.contacts.email}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#E7E3DA] flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#E89619] shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase text-[#666170] block">Headquarters</span>
                    <span className="font-bold text-[#171247] text-sm">{MINISTRY_INFO.headquarters}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={onOpenInvite}
                className="flex-1 py-2.5 px-4 bg-[#231C64] hover:bg-[#171247] text-white text-xs font-semibold rounded-md transition-colors"
              >
                Send Invitation / Enquiry
              </button>
              <button
                onClick={onOpenPrayer}
                className="flex-1 py-2.5 px-4 bg-white hover:bg-stone-50 text-[#171247] border border-[#E7E3DA] text-xs font-semibold rounded-md transition-colors"
              >
                Request Prayer
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
