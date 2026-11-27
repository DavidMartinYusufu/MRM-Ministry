import React, { useState } from 'react';
import { Phone, Mail, MapPin, Heart, Check, Disc3 } from 'lucide-react';
import { MINISTRY_INFO } from '../data/ministryData';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenPrayer: () => void;
  onOpenSupport: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/mrmhpm01',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@manzodanielyusuf',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@apostledanielmrm2107',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/apostledaniel01',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/ApostleDaniel01',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    href: 'https://t.me/Apostledanielyusufadamu',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/2348061557035',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.125-1.344c1.469.797 3.125 1.219 4.906 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.453 1.344-2 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.016-.328-1.734-.641-3.016-1.297-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.001.578.009.188.008.438-.07.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
    ),
  },
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/artist/7t2jflHbWJ0oUM6dljOzYv',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    name: 'JUYA NI Challenge',
    href: 'https://juyanichallenge.lovable.app/',
    icon: <Disc3 className="w-4 h-4" aria-hidden="true" />,
  },
  {
    name: 'Snapchat',
    href: 'https://www.snapchat.com/add/apostledya01?share_id=6Z-I_QE6al8&locale=en-NG',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z" />
      </svg>
    ),
  },
];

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
    <footer className="bg-[#171247] text-stone-200 border-t border-[#231C64] text-sm">
      
      {/* Newsletter Strip */}
      <div className="bg-[#140F3E] border-b border-[#231C64]/80 py-7 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-serif-title text-lg font-bold text-white">
              Subscribe for Teachings & Ministry Updates
            </h3>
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
                  className="px-5 py-2.5 bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold text-xs rounded-md transition-colors whitespace-nowrap shadow-sm cursor-pointer"
                >
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Ministry Identity & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-[#E89619]/50 shadow-sm overflow-hidden">
                <img
                  src="/assets/aistudio/logo_02c8cec2.jpeg"
                  alt="Majalisan Ruhu Maitsarki Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif-title text-base font-bold text-white block leading-snug">
                  Majalisan Ruhu Maitsarki Outreach Ministries Inc.
                </span>
                <span className="text-[11px] text-[#FBBF24]">
                  Holy Ghost Parliament Nigeria · Est. 31 Dec 2000
                </span>
              </div>
            </div>

            <div className="text-xs space-y-2 text-stone-300 pt-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>{MINISTRY_INFO.contacts.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>{MINISTRY_INFO.contacts.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E89619] shrink-0" />
                <span>{MINISTRY_INFO.headquarters}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3">
            <h4 className="font-serif-title text-xs font-bold text-[#FBBF24] uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300">
              {/* <li>
                <button 
                  onClick={() => onNavigate('politics')} 
                  className="hover:text-[#FBBF24] text-left transition-colors"
                >
                  Kingdom Politics (Bauchi 20 LGAs)
                </button>
              </li> */}
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#FBBF24] text-left transition-colors cursor-pointer"
                >
                  About the Ministry
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('hbi')}
                  className="hover:text-[#FBBF24] text-left transition-colors cursor-pointer"
                >
                  Holy Ghost Bible Institute (HBI)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('ministries')}
                  className="hover:text-[#FBBF24] text-left transition-colors cursor-pointer"
                >
                  Ministry Expressions (12)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('juya-ni')}
                  className="hover:text-[#FBBF24] text-left transition-colors cursor-pointer"
                >
                  Juya Ni Album
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Apostle Daniel Yusuf Adamu — Icon-Only Social & Digital Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif-title text-xs font-bold text-[#FBBF24] uppercase tracking-wider">
              Apostle Daniel Yusuf Adamu
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="w-10 h-10 rounded-lg bg-[#231C64] hover:bg-[#E89619] text-stone-200 hover:text-white border border-[#322A84] hover:border-[#E89619] flex items-center justify-center transition-colors shadow-xs"
                >
                  {item.icon}
                </a>
              ))}
            </div>
            {/* <div className="mt-4">
              <button
                onClick={() => onNavigate('politics')}
                className="text-xs font-semibold text-[#FBBF24] hover:text-white inline-flex items-center gap-1"
              >
                <span>Find Your LGA & Ward Team</span>
              </button>
            </div> */}
          </div>

          {/* Col 4: Get Involved */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-title text-xs font-bold text-[#FBBF24] uppercase tracking-wider mb-4">
              Get Involved
            </h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenInvite}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#231C64] hover:bg-[#322A84] text-stone-200 rounded transition-colors cursor-pointer"
              >
                Invite / Enquiries
              </button>
              <button
                onClick={onOpenPrayer}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#231C64] hover:bg-[#322A84] text-stone-200 rounded transition-colors cursor-pointer"
              >
                Prayer Request
              </button>
              <button
                onClick={onOpenSupport}
                className="w-full text-left px-3.5 py-2 text-xs bg-[#E89619] hover:bg-[#D1830E] text-white font-semibold rounded transition-colors flex items-center justify-between shadow-sm cursor-pointer"
              >
                <span>Partner With Us</span>
                <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-[#231C64] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Majalisan Ruhu Maitsarki Outreach Ministries Inc.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1 text-stone-300">
            <span>Motto: Reconciliation & Transformation</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FBBF24]">God bless and keep you</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
