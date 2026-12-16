import React from 'react';
import { 
  Heart, 
  Send, 
  Menu, 
  X, 
  ChevronRight,
  ExternalLink,
  Flame
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenInvite: () => void;
  onOpenPrayer: () => void;
  onOpenSupport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenInvite,
  onOpenPrayer,
  onOpenSupport,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'hbi', label: 'Bible Institute' },
    { id: 'ministries', label: 'Outreaches' },
    { id: 'juya-ni', label: 'Juya Ni' },
    { id: 'sons-and-daughters', label: 'Sons & Daughters' },
    // { id: 'politics', label: 'Kingdom Politics' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 30% Structural Secondary: Deep Globe Indigo Announcement Bar (Desktop only) */}
      <aside aria-label="Announcement" className="hidden lg:block bg-[#171247] text-stone-200 text-xs py-2 px-4 border-b border-[#231C64]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-0.5 text-stone-200">
            <span className="font-bold text-[#FBBF24] inline-flex items-center gap-1 whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 text-[#EA580C] fill-current shrink-0" />
              EST. 31 DEC 2000 · RECONCILIATION & TRANSFORMATION:
            </span>
            <span>Raising a generation that knows the Person, carries the Presence and manifests the Power of the Holy Spirit</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-stone-300 shrink-0">
            <a 
              href="https://share.google/s4DlGAaSwr2gmxjuz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-[#FBBF24] transition-colors inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Renewed Hope Diaspora</span>
              <ExternalLink className="w-3 h-3 text-[#FBBF24]" />
            </a>
            {/* <span className="text-[#322A84]" aria-hidden="true">·</span>
            <button 
              onClick={() => handleNavClick('politics')}
              className="text-[#FBBF24] hover:text-white font-medium cursor-pointer transition-colors whitespace-nowrap"
            >
              Bauchi 20 LGAs Forum →
            </button> */}
          </div>
        </div>
      </aside>

      {/* Main Top Bar Contract: 60% Canvas, 3 responsive zones */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 xl:gap-8">
          
          {/* Zone 1: Brand Wordmark with Official Logo Image */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none group shrink-0 min-w-0 cursor-pointer"
          >
            <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform overflow-hidden border border-[#E89619]/50 shrink-0">
              <img 
                src="/assets/aistudio/logo_02c8cec2.jpeg" 
                alt="Majalisar Ruhu Mai Tsarki Official Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  if (target.parentElement) {
                    target.parentElement.innerHTML = '<span class="text-[#231C64] font-bold text-xs">MRM</span>';
                  }
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="font-serif-title text-sm sm:text-base xl:text-lg font-bold tracking-tight text-[#171247] whitespace-nowrap leading-none truncate">
                Majalisan Ruhu Maitsarki
              </div>
              <div className="text-[10px] xl:text-[11px] text-[#666170] font-medium tracking-wide mt-1 whitespace-nowrap truncate">
                Holy Ghost Parliament Nigeria
              </div>
            </div>
          </button>

          {/* Zone 2: Clean single-line text links (fits cleanly from 1024px lg up to 1440px+) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#44403C] min-w-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const isPolitics = item.id === 'politics';
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive 
                      ? 'text-[#231C64] font-bold' 
                      : 'hover:text-[#171247]'
                  } ${isPolitics && !isActive ? 'text-[#231C64] font-semibold' : ''}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E89619] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary 10% Gold Accent Action + Secondary Affordances */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenPrayer}
              title="Prayer Request"
              aria-label="Prayer Request"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 w-9 h-9 xl:w-auto xl:h-auto xl:px-3 xl:py-2 text-xs font-medium text-[#231C64] hover:bg-[#EEECF8] bg-[#F1EFF9] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#231C64] shrink-0" />
              <span className="hidden xl:inline">Prayer</span>
            </button>

            <button
              onClick={onOpenSupport}
              title="Support Ministry"
              aria-label="Support Ministry"
              className="hidden lg:inline-flex items-center justify-center gap-1.5 w-9 h-9 xl:w-auto xl:h-auto xl:px-3 xl:py-2 text-xs font-medium text-[#231C64] hover:bg-[#EEECF8] bg-[#F1EFF9] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
              <span className="hidden xl:inline">Support</span>
            </button>

            {/* 10% High-Intent Accent Button (Kingdom Politics — commented out for later use) */}
            {/* <button
              onClick={() => handleNavClick('politics')}
              className="hidden sm:inline-flex items-center px-3.5 xl:px-4 py-2 text-xs font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            >
              Register in Bauchi
            </button> */}

            {/* Mobile & Tablet menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#231C64] hover:text-[#171247] rounded-md hover:bg-[#EEECF8] focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E7E3DA] px-4 pt-3 pb-6 space-y-2 max-h-[80vh] overflow-y-auto">
            <div className="text-xs uppercase tracking-wider text-[#666170] font-semibold px-2 pb-1">
              Main Navigation
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium flex items-center justify-between cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#EEECF8] text-[#231C64] font-bold'
                    : 'text-[#44403C] hover:bg-stone-100'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-[#8C8696]" />
              </button>
            ))}

            <div className="pt-3 border-t border-[#E7E3DA] flex flex-col gap-2">
              {/* <button
                onClick={() => handleNavClick('politics')}
                className="sm:hidden w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#E89619] hover:bg-[#D1830E] rounded-md shadow-sm cursor-pointer"
              >
                Register in Bauchi (20 LGAs)
              </button> */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInvite();
                }}
                className="w-full text-left px-3 py-2 text-sm text-[#231C64] hover:bg-[#EEECF8] rounded-md font-medium cursor-pointer"
              >
                Invite the Apostle
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPrayer();
                }}
                className="w-full text-left px-3 py-2 text-sm text-[#231C64] hover:bg-[#EEECF8] rounded-md font-medium cursor-pointer"
              >
                Submit Prayer Request
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSupport();
                }}
                className="w-full text-left px-3 py-2 text-sm text-[#231C64] hover:bg-[#EEECF8] rounded-md font-medium cursor-pointer"
              >
                Support / Partner
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
