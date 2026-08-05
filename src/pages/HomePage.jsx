import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCatalog from '../components/ProductCatalog';
import BoardOfQuality from '../components/BoardOfQuality';
import DeliverySection from '../components/DeliverySection';
import LocationAndHours from '../components/LocationAndHours';
import ReviewsAndGallery from '../components/ReviewsAndGallery';
import PromotionsBanner from '../components/PromotionsBanner';
import { Sparkles, Camera, ArrowRight, Clock, MapPin, Truck, HeartHandshake, ShieldCheck } from 'lucide-react';
import { photoWallInfo } from '../data/teamData';

export default function HomePage({ onOpenCart, onOpenQuiz, onOpenLoyalty, currentUserCard, onNavigate, onAddToCart, onQuickView }) {
  return (
    <main className="space-y-16 pb-16">
      {/* Hero Banner with Cute Mascot & Intro */}
      <HeroBanner onOpenQuiz={onOpenQuiz} onExplore={() => onNavigate('oferta-sklepu')} />

      {/* Quick Value Props Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
              <Truck size={26} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm md:text-base">Dowóz w Jarosławiu</h4>
              <p className="text-xs text-slate-500">Nawet tego samego dnia pod drzwi</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center flex-shrink-0">
              <MapPin size={26} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm md:text-base">Odbiór w 30 min</h4>
              <p className="text-xs text-slate-500">ul. Pruchnicka 1BB (przy PKP)</p>
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm md:text-base">Zarząd ds. Jakości</h4>
              <p className="text-xs text-slate-500">Przetestowane na 7 zwierzakach</p>
            </div>
          </div>

          <div 
            onClick={onOpenLoyalty}
            className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:shadow-md transition cursor-pointer bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center flex-shrink-0 font-black text-xl shadow-xs">
              🐾
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-sm md:text-base flex items-center gap-1">
                <span>Klub Łapek</span>
                <span className="text-[10px] bg-orange-500 text-white px-1.5 py-0.2 rounded-full font-black">QR</span>
              </h4>
              <p className="text-xs text-amber-800 font-bold">1 zł = 1 pkt • Załóż kartę</p>
            </div>
          </div>
        </div>
      </section>

      {/* Loyalty Club Highlight Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 text-white rounded-3xl p-6 md:p-10 shadow-2xl border-2 border-orange-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
              <span>🎁</span> <span>Nowość dla stałych klientów</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black leading-tight">
              Zbieraj punkty z Kodem QR i odbieraj nagrody! 🐾
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Okaż swój kod QR przy kasie w Jarosławiu przy ul. Pruchnickiej 1BB. Za każde wydane <strong>1 zł otrzymujesz 1 punkt</strong>, które wymieniasz na darmowe gryzaki, zabawki oraz rabaty -15%!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <button
              onClick={onOpenLoyalty}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-sm shadow-lg hover:shadow-amber-400/25 transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>{currentUserCard ? `Twoja Karta (${currentUserCard.points} pkt)` : 'Otwórz Kartę Stałego Klienta (+20 pkt)'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Photo Wall Teaser (Original Store Feature) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-amber-50 via-pink-50 to-orange-50 rounded-3xl p-6 md:p-10 border-2 border-orange-100 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-orange-200 text-orange-700 text-xs font-bold shadow-sm">
                <Camera size={14} className="text-pink-500" />
                Unikalna atrakcja w Jarosławiu!
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                A może fotka Twojego pupila w Łapki w Ciapki? 📸
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Wspólnymi siłami stworzyliśmy w naszym sklepie stacjonarnym przy <strong>ul. Pruchnickiej 1BB</strong> wyjątkową ściankę do zdjęć ze świecącymi skrzydłami anioła! 
                Każdy zwierzak może usiąść na miękkim pufie i mieć cudowną pamiątkę. Ścianka jest w 100% <strong>całkowicie darmowa</strong>!
              </p>
              <div className="bg-white/90 p-4 rounded-2xl border border-pink-100 font-serif italic text-slate-700 text-sm shadow-sm flex items-center gap-3">
                <span className="text-2xl">✨</span>
                <span>„SOMETIMES angels COME TO US WITH FOUR PAWS & A WET NOSE”</span>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('o-nas')}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center gap-2 active:scale-95"
                >
                  Zobacz galerię & symulator LED <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => onNavigate('godziny-otwarcia-i-lokalizacja')}
                  className="px-6 py-3 rounded-full bg-white text-slate-700 font-bold text-sm border border-slate-200 hover:bg-slate-50 transition shadow-sm active:scale-95"
                >
                  Sprawdź jak dojechać 📍
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:rotate-1 transition duration-300">
                <img
                  src={photoWallInfo.image}
                  alt="Ścianka do zdjęć w Łapki w Ciapki"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-800 flex items-center justify-between shadow-lg">
                  <span>📍 Jarosław, Pruchnicka 1BB</span>
                  <span className="text-pink-600">LEDy w różnych barwach! ✨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products / Store Preview */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold mb-2">
              <Sparkles size={14} /> Oferta Sklepu Online
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900">
              Polecane przez Zwierzęcy Zarząd 🐾
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-1">
              Zamów online z darmowym odbiorem w 30 minut lub dowozem pod drzwi
            </p>
          </div>
          <button
            onClick={() => onNavigate('oferta-sklepu')}
            className="px-6 py-3 rounded-full bg-slate-900 text-white font-bold text-sm hover:bg-orange-600 transition shadow flex items-center gap-2 self-start md:self-auto"
          >
            Zobacz pełny katalog produktów <ArrowRight size={16} />
          </button>
        </div>

        {/* Product Catalog Component */}
        <ProductCatalog onAddToCart={onAddToCart} onQuickView={onQuickView} />
      </section>

      {/* Coming Soon Teaser Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/30 text-pink-300 border border-pink-400/40 text-xs font-bold">
              <Clock size={14} /> Zapowiedzi Nowości – Czerwiec 2026
            </span>
            <h3 className="text-3xl md:text-4xl font-black leading-tight">
              Wkrótce w ofercie sklepu! ✨
            </h3>
            <p className="text-purple-200 text-sm md:text-base leading-relaxed">
              Pracujemy nad rozszerzeniem asortymentu o designerskie szelki guard, nową amerykańską markę niezniszczalnych zabawek, maty chłodzące na lato oraz wielki dział akwarystyczny!
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('wkrótce-w-ofercie-sklepu')}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-black text-sm shadow-lg hover:shadow-pink-500/30 hover:scale-105 transition flex items-center gap-2"
              >
                Przeglądaj wszystkie zapowiedzi <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Quality */}
      <BoardOfQuality />

      {/* Delivery Section */}
      <DeliverySection />

      {/* Location and Opening Hours */}
      <LocationAndHours />

      {/* Reviews and Google Maps Gallery */}
      <ReviewsAndGallery />

      {/* Promotions & Newsletter Banner */}
      <PromotionsBanner />
    </main>
  );
}
