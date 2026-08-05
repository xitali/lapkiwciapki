import React from 'react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Lock,
  Sparkles,
  Truck
} from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function Footer({ onNavigate }) {
  const handleNav = (pageKey) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onNavigate) {
      onNavigate(pageKey);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t-4 border-orange-500">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: About & Branding */}
          <div className="space-y-4">
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-3 text-left focus:outline-none"
            >
              <img
                src="/assets/original/logo.png"
                alt="Logo Łapki w Ciapki"
                className="h-12 w-auto object-contain drop-shadow"
              />
              <div>
                <span className="font-heading font-black text-xl text-white block leading-tight">
                  Łapki w Ciapki
                </span>
                <span className="text-[10px] text-orange-400 font-bold tracking-wider uppercase">
                  Sklep Zoologiczny Jarosław
                </span>
              </div>
            </button>

            <p className="text-xs text-slate-400 leading-relaxed">
              Twój ulubiony sklep zoologiczny w Jarosławiu przy ul. Pruchnickiej 1BB. Karmy, przysmaki, zabawki i akcesoria testowane przez 7-osobowy Zwierzęcy Zarząd ds. Jakości 🐾
            </p>

            <div className="text-[11px] text-slate-500 space-y-0.5 pt-2 border-t border-slate-800">
              <p><strong>NIP:</strong> {storeInfo.companyData.nip} &nbsp;|&nbsp; <strong>REGON:</strong> {storeInfo.companyData.regon}</p>
              <p>{storeInfo.companyData.fullName}</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-black text-white text-sm tracking-wider uppercase">
              Podstrony Sklepu
            </h4>

            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>🏠 Strona Główna</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('o-nas')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>🐾 O Nas & Zwierzęcy Zarząd</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('oferta-sklepu')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>🛍️ Oferta Sklepu & Zakupy</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('wkrótce-w-ofercie-sklepu')}
                  className="text-purple-400 hover:text-purple-300 font-bold transition flex items-center gap-1.5"
                >
                  <span>✨ Wkrótce w ofercie (Nowości)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('dostawa-do-domu')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>🚚 Dostawa do domu w Jarosławiu</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('aktualne-promocje')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>🎁 Kody Rabatowe & Promocje</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('godziny-otwarcia-i-lokalizacja')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>📍 Godziny Otwarcia & Dojazd</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('kontakt')}
                  className="hover:text-orange-400 transition flex items-center gap-1.5"
                >
                  <span>✉️ Kontakt & Wiadomość</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="font-black text-white text-sm tracking-wider uppercase">
              Kontakt & Adres
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <span>{storeInfo.address.full}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-orange-400 flex-shrink-0" />
                <a href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`} className="text-white font-bold hover:text-orange-400 transition">
                  {storeInfo.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-orange-400 flex-shrink-0" />
                <a href={`mailto:${storeInfo.email}`} className="text-slate-300 hover:text-white transition">
                  {storeInfo.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <span>Pn-Pt: 09:00 – 19:00<br />Sobota: 09:00 – 16:00</span>
              </div>
            </div>
          </div>

          {/* Col 4: Social Media & Admin */}
          <div className="space-y-4">
            <h4 className="font-black text-white text-sm tracking-wider uppercase">
              Społeczność & Obsługa
            </h4>

            <p className="text-xs text-slate-400">
              Odwiedź nasze profile społecznościowe i dodawaj zdjęcia ze ścianki z tagiem #LapkiWCiapki!
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={storeInfo.socialMedia.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#1877F2] text-white flex items-center justify-center font-bold text-sm shadow hover:scale-105 transition"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href={storeInfo.socialMedia.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white flex items-center justify-center font-bold text-sm shadow hover:scale-105 transition"
                aria-label="Instagram"
              >
                📷
              </a>

              <a
                href={storeInfo.socialMedia.tiktok}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-black border border-slate-700 text-white flex items-center justify-center font-bold text-sm shadow hover:scale-105 transition"
                aria-label="TikTok"
              >
                🎵
              </a>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <button
                onClick={() => handleNav('admin')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700"
              >
                <Lock size={12} />
                <span>Panel Administratora</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Łapki w Ciapki – Wszystkie prawa zastrzeżone.
          </div>

          <div className="flex items-center gap-1.5">
            <span>Stworzone z</span>
            <Heart size={13} className="text-pink-500 fill-pink-500" />
            <span>dla wszystkich zwierzaków w Jarosławiu 🐾</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
