import React, { useState } from 'react';
import PromotionsBanner from '../components/PromotionsBanner';
import { Tag, Sparkles, Gift, Percent, Copy, CheckCircle2, ArrowRight } from 'lucide-react';
import { playSuccessSound } from '../utils/soundEffects';

export default function PromotionsPage({ onNavigate }) {
  const [copiedCode, setCopiedCode] = useState(null);

  const promoCodes = [
    {
      code: "LAPKI10",
      discount: "10% ZNIŻKI",
      title: "Rabat powitalny na pierwsze zakupy",
      desc: "Wpisz kod w koszyku, aby odebrać 10% rabatu na cały asortyment!",
      minSpend: "Brak minimum",
      badge: "KOD DLA KAŻDEGO"
    },
    {
      code: "ZARZAD15",
      discount: "15% ZNIŻKI",
      title: "Zestawy przysmaków od Zwierzęcego Zarządu",
      desc: "Rabat na wszystkie naturalne gryzaki, przysmaki liofilizowane i ciastka.",
      minSpend: "Od 60 zł",
      badge: "SMAKOŁYKI"
    },
    {
      code: "DOWOZ0",
      discount: "DARMOWA DOSTAWA",
      title: "Darmowy dowóz pod drzwi w Jarosławiu",
      desc: "Darmowa dostawa tego samego dnia przy zamówieniach od 120 zł.",
      minSpend: "Od 120 zł",
      badge: "JAROSŁAW"
    }
  ];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    playSuccessSound();
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold shadow-sm">
          <Percent size={14} className="text-pink-600" /> Kody Rabatowe & Okazje
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Aktualne Promocje w Łapki w Ciapki 🎁
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Skorzystaj z aktywnych kodów rabatowych, odbierz darmowe smaczki do każdego zamówienia i sprawdź hity cenowe!
        </p>
      </section>

      {/* Promo Codes Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {promoCodes.map((promo, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 border-2 border-dashed border-orange-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] font-black uppercase tracking-wider">
                  {promo.badge}
                </span>
                <span className="text-sm font-black text-pink-600">
                  {promo.discount}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900">
                {promo.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {promo.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="bg-slate-100 px-3 py-1.5 rounded-xl font-mono text-sm font-bold text-slate-800 tracking-wider">
                {promo.code}
              </div>
              <button
                onClick={() => handleCopy(promo.code)}
                className="px-3.5 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                {copiedCode === promo.code ? (
                  <>
                    <CheckCircle2 size={14} /> Skopiowano!
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Kopiuj kod
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Free Gift Promo Section */}
      <section className="bg-gradient-to-r from-purple-900 via-pink-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="px-3 py-1 rounded-full bg-pink-500/30 text-pink-300 border border-pink-400/40 text-xs font-bold">
              STALNA AKCJA PROMOCYJNA
            </span>
            <h2 className="text-2xl md:text-4xl font-black leading-tight">
              Darmowa próbka smaczków w każdej paczce! 🐾
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Każde zamówienie złożone w naszym sklepie internetowym pakujemy z miłością i dorzucamy darmowy poczęstunek dla Twojego zwierzaka. Przy zamówieniu wpisz imię pupila w uwagach, a dobierzemy idealny smaczek!
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('oferta-sklepu')}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-black text-sm shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition flex items-center gap-2"
              >
                Zrób zakupy i odbierz gratis <ArrowRight size={16} />
              </button>
            </div>
          </div>
          <div className="md:col-span-4 text-center">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/10 backdrop-blur-md border-4 border-pink-400/50 flex items-center justify-center mx-auto text-6xl shadow-2xl animate-bounce">
              🎁
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Loyalty Banner */}
      <PromotionsBanner />
    </div>
  );
}
