import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  MapPin, 
  Phone, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Menu, 
  X, 
  Truck,
  Lock,
  QrCode,
  Gift,
  ChevronDown,
  Clock,
  HelpCircle,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { getStoreStatus } from '../utils/storeStatus';
import { toggleSound, isSoundEnabled, playPopSound } from '../utils/soundEffects';

export default function Navbar({ 
  currentPage = 'home',
  cartCount = 0, 
  onOpenCart, 
  onOpenQuiz,
  onOpenLoyalty,
  currentUserCard,
  onNavigate 
}) {
  const [status, setStatus] = useState(getStoreStatus());
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const moreMenuRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getStoreStatus());
    }, 60000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (e) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target)) {
        setMoreMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggleSound = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) {
      playPopSound();
    }
  };

  const handleNav = (pageKey) => {
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
    playPopSound();
    if (onNavigate) {
      onNavigate(pageKey);
    }
  };

  // Primary compact nav links
  const mainNavLinks = [
    { key: 'oferta-sklepu', label: 'Oferta Sklepu' },
    { key: 'wkrótce-w-ofercie-sklepu', label: 'Nowości ✨', isSpecial: true },
    { key: 'aktualne-promocje', label: 'Promocje' },
    { key: 'o-nas', label: 'O nas & Zarząd' }
  ];

  return (
    <>
      {/* Top Slim Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-pink-500 text-white text-[11px] font-bold py-1 px-4 text-center shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          
          {/* Store Location & Live Status */}
          <div className="flex items-center gap-2 text-xs truncate">
            <span>🐾</span>
            <span className="truncate"><strong>Jarosław, ul. Pruchnicka 1BB</strong></span>
            <span className="hidden sm:inline opacity-80">• Odbiór w 30 min</span>
            <span 
              onClick={() => handleNav('godziny-otwarcia-i-lokalizacja')}
              className={`cursor-pointer inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold ml-1 transition ${
                status.isOpen ? 'bg-emerald-900/60 text-emerald-200' : 'bg-slate-900/50 text-slate-200'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`}></span>
              {status.badgeText}
            </span>
          </div>

          {/* Quick info & sound */}
          <div className="flex items-center gap-3 text-[11px]">
            <a href="tel:515661510" className="hover:underline flex items-center gap-1 font-black text-amber-100">
              <Phone size={11} /> 515 661 510
            </a>
            <span className="hidden md:inline bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-mono font-black">
              Kod: LAPKI10 (-10%)
            </span>
            <button
              onClick={handleToggleSound}
              title={soundOn ? 'Dźwięki włączone' : 'Dźwięki wyciszone'}
              className="hover:scale-110 transition opacity-90 p-0.5"
            >
              {soundOn ? <Volume2 size={13} className="text-amber-200" /> : <VolumeX size={13} className="text-white/60" />}
            </button>
          </div>

        </div>
      </div>

      {/* Main Compact & Balanced Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-1.5 border-b border-slate-100'
            : 'bg-white py-2 border-b border-orange-100/70'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-3">
          
          {/* Brand Logo - 2X Larger Iconic Overhanging Badge */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group focus:outline-none flex-shrink-0 relative py-1"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl md:rounded-3xl bg-white border-4 border-white shadow-xl ring-2 ring-orange-300/80 flex items-center justify-center p-1.5 group-hover:scale-105 group-hover:ring-orange-500 group-hover:shadow-2xl transition-all duration-300 transform -my-2 md:-my-3 z-50">
              <img
                src="/assets/original/logo.png"
                alt="Logo Łapki w Ciapki Jarosław"
                className="w-full h-full object-contain drop-shadow-xs"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-heading font-black text-lg md:text-xl text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors">
                  Łapki w Ciapki
                </span>
                <span className="text-[9px] bg-orange-500 text-white font-black px-1.5 py-0.5 rounded tracking-wider shadow-xs">
                  JAROSŁAW
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-bold mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                Sklep Zoologiczny • Pruchnicka 1BB
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links - Compact & Refined */}
          <nav className="hidden lg:flex items-center gap-1 font-heading text-xs font-bold text-slate-700">
            {mainNavLinks.map((link) => {
              const isActive = currentPage === link.key;
              return (
                <button
                  key={link.key}
                  onClick={() => handleNav(link.key)}
                  className={`px-3 py-1.5 rounded-full transition-all duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-xs font-black'
                      : link.isSpecial
                      ? 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200/80 font-black'
                      : 'hover:bg-orange-50 hover:text-orange-600'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* "Więcej ▾" Dropdown Menu */}
            <div className="relative" ref={moreMenuRef}>
              <button
                onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                className={`px-2.5 py-1.5 rounded-full transition-all duration-150 flex items-center gap-1 text-slate-700 hover:bg-orange-50 hover:text-orange-600 ${
                  moreMenuOpen ? 'bg-orange-50 text-orange-600 font-black' : ''
                }`}
              >
                <span>Więcej</span>
                <ChevronDown size={13} className={`transition-transform duration-200 ${moreMenuOpen ? 'rotate-180 text-orange-500' : 'text-slate-400'}`} />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-fade-in z-50 text-xs font-medium">
                  <button
                    onClick={() => handleNav('godziny-otwarcia-i-lokalizacja')}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2.5 transition"
                  >
                    <Clock size={14} className="text-orange-500" />
                    <div>
                      <div className="font-bold text-slate-800">Godziny & Dojazd</div>
                      <div className="text-[10px] text-slate-400">Pruchnicka 1BB (przy PKP)</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('dostawa-do-domu')}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2.5 transition"
                  >
                    <Truck size={14} className="text-amber-500" />
                    <div>
                      <div className="font-bold text-slate-800">Dostawa w Jarosławiu</div>
                      <div className="text-[10px] text-slate-400">Nawet tego samego dnia</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('kontakt')}
                    className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600 flex items-center gap-2.5 transition"
                  >
                    <Phone size={14} className="text-emerald-500" />
                    <div>
                      <div className="font-bold text-slate-800">Kontakt ze sklepem</div>
                      <div className="text-[10px] text-slate-400">+48 515 661 510</div>
                    </div>
                  </button>

                  <div className="my-1 border-t border-slate-100"></div>

                  <button
                    onClick={() => { setMoreMenuOpen(false); onOpenQuiz && onOpenQuiz(); }}
                    className="w-full text-left px-4 py-2 hover:bg-pink-50 hover:text-pink-600 flex items-center gap-2.5 transition text-pink-700"
                  >
                    <Sparkles size={14} className="text-pink-500" />
                    <div>
                      <div className="font-bold">Quiz żywieniowy</div>
                      <div className="text-[10px] text-pink-400">Dobierz idealną karmę</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNav('admin')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-100 text-slate-600 flex items-center gap-2.5 transition"
                  >
                    <Lock size={14} className="text-slate-400" />
                    <div>
                      <div className="font-bold">Panel Administratora & POS</div>
                      <div className="text-[10px] text-slate-400">Kasa punktów lojalnościowych</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Cluster - Clean, Tight & Balanced */}
          <div className="flex items-center gap-2 flex-shrink-0">
            
            {/* "Klub Łapek" QR Loyalty Button */}
            <button
              onClick={() => { playPopSound(); onOpenLoyalty && onOpenLoyalty(); }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-xs hover:shadow-md transition active:scale-95 border border-amber-300"
              title="Karta Stałego Klienta i Punkty QR"
            >
              <QrCode size={14} />
              <span className="hidden sm:inline font-bold">Klub Łapek</span>
              {currentUserCard?.points !== undefined ? (
                <span className="bg-slate-950 text-amber-300 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  {currentUserCard.points} pkt
                </span>
              ) : (
                <span className="bg-white/40 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  +20 pkt
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-xs font-black shadow-xs hover:shadow-md transition active:scale-95 flex items-center gap-1.5"
              title="Zobacz koszyk"
            >
              <ShoppingBag size={14} />
              <span className="hidden sm:inline">Koszyk</span>
              {cartCount > 0 && (
                <span className="bg-orange-500 text-white rounded-full px-1.5 py-0.2 text-[10px] font-black animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center hover:bg-slate-200 transition"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 p-4 shadow-xl space-y-2.5 animate-fade-in max-h-[85vh] overflow-y-auto">
            
            {/* Quick Loyalty Card in Mobile Menu */}
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenLoyalty && onOpenLoyalty(); }}
              className="w-full p-3 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 text-slate-950 font-black text-xs flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-2">
                <QrCode size={16} />
                <span>Klub Przyjaciół Łapek (Kod QR & Punkty)</span>
              </div>
              <span className="bg-slate-950 text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-black">
                {currentUserCard?.points ? `${currentUserCard.points} pkt` : '+20 pkt'}
              </span>
            </button>

            <div className="grid grid-cols-1 gap-1 pt-1">
              {[
                { key: 'home', label: 'Strona Główna' },
                { key: 'oferta-sklepu', label: 'Oferta Sklepu' },
                { key: 'wkrótce-w-ofercie-sklepu', label: 'Nowości & Zapowiedzi ✨', isSpecial: true },
                { key: 'aktualne-promocje', label: 'Aktualne Promocje' },
                { key: 'o-nas', label: 'O nas & Zarząd (Symulator LED)' },
                { key: 'dostawa-do-domu', label: 'Dostawa do domu w Jarosławiu' },
                { key: 'godziny-otwarcia-i-lokalizacja', label: 'Godziny Otwarcia & Dojazd' },
                { key: 'kontakt', label: 'Kontakt' },
                { key: 'admin', label: 'Panel Administratora & POS' }
              ].map((link) => {
                const isActive = currentPage === link.key;
                return (
                  <button
                    key={link.key}
                    onClick={() => handleNav(link.key)}
                    className={`text-left px-3.5 py-2.5 rounded-xl font-heading text-xs font-bold transition flex items-center justify-between ${
                      isActive
                        ? 'bg-orange-500 text-white font-black'
                        : link.isSpecial
                        ? 'bg-purple-50 text-purple-700 border border-purple-200'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[10px] opacity-60">→</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenQuiz && onOpenQuiz(); }}
                className="w-full py-2.5 rounded-xl bg-pink-50 text-pink-700 font-bold text-xs flex items-center justify-center gap-1.5 border border-pink-200"
              >
                <Sparkles size={14} /> Quiz „Dobierz Karmę dla Pupila”
              </button>

              <a
                href="tel:515661510"
                className="w-full py-2.5 rounded-xl bg-orange-50 text-orange-700 font-bold text-xs flex items-center justify-center gap-1.5 border border-orange-200"
              >
                <Phone size={14} /> Zadzwoń do sklepu: 515 661 510
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
