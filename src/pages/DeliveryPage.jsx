import React from 'react';
import DeliverySection from '../components/DeliverySection';
import { Truck, Phone, MessageSquare, Store, CheckCircle, Package, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function DeliveryPage({ onNavigate }) {
  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header Section */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold shadow-sm">
          <Truck size={14} className="text-orange-500" /> Dostawa pod Twoje Drzwi
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Dostawa do domu w Jarosławiu i okolicach 🚚
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Nie dźwigaj 15 kg worka karmy ani 30 litrów żwirku! Zamów wygodnie, a my dostarczymy wszystko prosto pod Twoje drzwi.
        </p>
      </section>

      {/* Hero Banner with Original Delivery Image */}
      <section className="bg-gradient-to-r from-orange-50 via-amber-50 to-pink-50 rounded-3xl p-6 md:p-10 border border-orange-200 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="px-3.5 py-1 rounded-full bg-orange-500 text-white text-xs font-black shadow-sm">
              SZYBKO & WYGODNIE
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Zamów zakupy dla pupila w 3 prosty sposób!
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Dopasowujemy się do Twoich potrzeb. Możesz złożyć zamówienie przez naszą stronę, zadzwonić do nas lub napisać wiadomość na Facebooku / Instagramie.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-orange-100 shadow-sm space-y-1.5 text-center">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto">
                  <Store size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-xs">1. W sklepie</h4>
                <p className="text-[11px] text-slate-500">Wybierz na miejscu, a my dowieziemy</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-orange-100 shadow-sm space-y-1.5 text-center">
                <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center mx-auto">
                  <Phone size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-xs">2. Telefonicznie</h4>
                <p className="text-[11px] text-slate-500">Zadzwoń: {storeInfo.phone}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-orange-100 shadow-sm space-y-1.5 text-center">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto">
                  <MessageSquare size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-xs">3. Online / Social</h4>
                <p className="text-[11px] text-slate-500">Napisz na FB, IG lub w sklepie</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white max-w-sm bg-white">
              <img
                src="/assets/original/delivery_banner.png"
                alt="Dostawa do domu Łapki w Ciapki Jarosław"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Delivery Calculation Component */}
      <section>
        <DeliverySection />
      </section>

      {/* FAQ Delivery */}
      <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900 text-center">
          Często zadawane pytania o dostawę (FAQ)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <Clock size={16} className="text-orange-500" /> Jak szybko dowieziecie zamówienie w Jarosławiu?
            </h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Większość zamówień złożonych do godziny 15:00 dostarczamy jeszcze tego samego dnia roboczego! Dokładną godzinę ustalamy z Tobą telefonicznie.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <Package size={16} className="text-orange-500" /> Czy wnosicie ciężkie paczki na piętro?
            </h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Oczywiście! Dostarczamy zamówienia pod same drzwi mieszkania lub domu – nie musisz martwić się wnoszeniem ciężkich worków.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <ShieldCheck size={16} className="text-orange-500" /> Jakie formy płatności są dostępne przy odbiorze?
            </h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Możesz zapłacić gotówką, kartą płatniczą lub BLIK-iem bezpośrednio u naszego dostawcy.
            </p>
          </div>

          <div className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <Store size={16} className="text-orange-500" /> Czy mogę odebrać zamówienie w sklepie za darmo?
            </h4>
            <p className="text-slate-600 text-xs leading-relaxed">
              Tak! Odbiór osobisty w sklepie stacjonarnym przy ul. Pruchnickiej 1BB jest zawsze darmowy i zamówienie jest gotowe w 30 minut.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
