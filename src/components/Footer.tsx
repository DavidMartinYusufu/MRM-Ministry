import React, { useState } from 'react';
import { Phone, Mail, Globe, Heart, ChevronRight, Send, Check } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenPrayer: () => void;
  onOpenSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenInvite,
  onOpenPrayer,
  onOpenSupport,
}) => {
  const [emailSub, setEmailSub] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailSub) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmailSub('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-[#171247] text-stone-300 border-t border-[#231C64] text-sm">
      
      {/* Newsletter Subscription Strip (from video) */}
      <div className="bg-[#140F3E] border-b border-[#231C64]/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif-title text-lg font-bold text-white">
              Subscribe to Get Latest Updates & News
            </h3>
            <p className="text-xs text-stone-400">
              Receive teachings, mission reports from Chad, Niger, Cameroon & North-East Nigeria, and programme updates.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
            {subscribed ? (
              <div className="px-4 py-2 bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 text-xs rounded-md flex items-center gap-1.5 font-medium">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={emailSub}
                  onChange={(e) => setEmailSub(e.target.value)}
                  className="px-3.5 py-2.5 bg-[#231C64] border border-[#322A84] rounded-md text-xs text-white placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-[#E89619] w-full sm:w-64"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold text-xs rounded-md transition-colors whitespace-nowrap shadow-sm"
                >
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Ministry Identity with Official Emblem */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-[#E89619]/50 shadow-sm overflow-hidden">
                <img
                  src="/assets/aistudio/logo_02c8cec2.jpeg"
                  alt="Majalisar Ruhu Mai Tsarki Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif-title text-base font-bold text-white block leading-tight">
                  Majalisan Ruhu Maitsarki Outreach Ministries Inc.
                </span>
                <span className="text-[11px] text-[#FBBF24]">Holy Ghost Parliament Nigeria · Est. 31 Dec 2000</span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Motto: Reconciliation and Transformation. Raising a generation that knows the Person, carries the Presence and manifests the Power of the Holy Spirit.
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-stone-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>+2348061557035</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>majalisa2050@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>Bauchi State, North-East Nigeria</span>
              </div>
            </div>
          </div>

          {/* Col 2: Suggested Pages / Subdomains Ecosystem */}
          <div>
            <h4 className="font-serif-title text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Ministry Subdomains & Portals
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {/* <li>
                <button 
                  onClick={() => onNavigate('politics')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>Kingdom Politics (Bauchi 20 LGAs)</span>
                  <span className="text-[10px] text-stone-500">invite.mrm</span>
                </button>
              </li> */}
              <li>
                <button 
                  onClick={() => onNavigate('hbi')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>Holy Ghost Bible Institute (13 Schools)</span>
                  <span className="text-[10px] text-stone-500">hbi.mrm</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('juya-ni')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>Juya Ni Revival Album</span>
                  <span className="text-[10px] text-stone-500">juyanialbum.com</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('ministries')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>Maidens & Spirit Controlled Men</span>
                  <span className="text-[10px] text-stone-500">Fellowships</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('ministries')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>MIST, Night to Shine & Outreaches</span>
                  <span className="text-[10px] text-stone-500">12 Expressions</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-[#FBBF24] text-left transition-colors flex items-center justify-between w-full"
                >
                  <span>Who We Are & 10 Convictions</span>
                  <span className="text-[10px] text-stone-500">About</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Partner With Us & Official Banking Details */}
          <div>
            <h4 className="font-serif-title text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Partner With Us (Seed of Love)
            </h4>
            <div className="text-xs text-stone-300 space-y-3 leading-relaxed">
              <div className="p-3 rounded-lg bg-[#231C64]/60 border border-[#322A84] space-y-1">
                <span className="text-[#FBBF24] font-bold block">Zenith Bank</span>
                <div>Naira: <span className="font-mono text-white">229825461</span> · USD: <span className="font-mono text-white">5075646678</span></div>
                <div className="text-[11px] text-stone-400">SWIFT: ZEIBNGLA · MAJALISAN RUHU MAI TSARKI OUTREACH</div>
              </div>
              <div className="p-3 rounded-lg bg-[#231C64]/60 border border-[#322A84] space-y-1">
                <span className="text-[#FBBF24] font-bold block">OPay</span>
                <div>Acct: <span className="font-mono text-white">8072448718</span></div>
                <div className="text-[11px] text-stone-400">MAJALISAN RUHU MAITSARKI OUTREACH MINISTRIES</div>
              </div>
            </div>
            {/* <div className="mt-4">
              <button
                onClick={() => onNavigate('politics')}
                className="text-xs font-semibold text-[#FBBF24] hover:text-white inline-flex items-center gap-1"
              >
                <span>Find Your LGA & Ward Team</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div> */}
          </div>

          {/* Col 4: Quick Engagement */}
          <div className="space-y-4">
            <h4 className="font-serif-title text-sm font-semibold text-white uppercase tracking-wider">
              Get Involved
            </h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenInvite}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#231C64] hover:bg-[#322A84] text-stone-200 rounded transition-colors"
              >
                Invite the Apostle / Enquiries
              </button>
              <button
                onClick={onOpenPrayer}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#231C64] hover:bg-[#322A84] text-stone-200 rounded transition-colors"
              >
                Submit a Prayer Request
              </button>
              <button
                onClick={onOpenSupport}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold rounded transition-colors flex items-center justify-between shadow-sm"
              >
                <span>Sowing a Seed of Love</span>
                <Heart className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
            <div className="pt-2 text-[11px] text-stone-400">
              100 million young people transformed into the image of Jesus Christ, beginning in Northern Nigeria.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#231C64] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Majalisan Ruhu Maitsarki Outreach Ministries Inc. (Holy Ghost Parliament Nigeria).
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 text-stone-300">
            <span>Motto: Reconciliation & Transformation</span>
            <span aria-hidden="true">·</span>
            <span>Bauchi State, North-East Nigeria</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FBBF24]">God bless and keep you</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
