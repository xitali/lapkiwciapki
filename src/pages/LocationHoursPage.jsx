import React from 'react';
import LocationAndHours from '../components/LocationAndHours';
import { MapPin, Navigation, Car, Train, Clock, Phone, Sparkles } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function LocationHoursPage() {
  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold shadow-sm">
          <MapPin size={14} className="text-emerald-600" /> Jarosław, ul. Pruchnicka 1BB
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Godziny Otwarcia & Lokalizacja 📍
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Odwiedź nas stacjonarnie ze swoim pupilem! Sklep mieści się w strategicznym punkcie Jarosławia – pomiędzy dworcem PKP i PKS, z bezpłatnym parkingiem.
        </p>
      </section>

      {/* Main Location and Hours Component */}
      <section>
        <LocationAndHours />
      </section>

      {/* Directions Guide Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
            <Car size={20} />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Dojazd samochodem</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Wygodny wjazd od ul. Pruchnickiej. Przed samym lokalem znajduje się przestronny, bezpłatny parking dla naszych klientów.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <Train size={20} />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Pociąg & Autobus (PKP / PKS)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Jesteśmy zaledwie 2 minuty spacerem od Dworca Głównego PKP oraz Dworca Autobusowego PKS. Idealne miejsce po drodze z podróży!
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
            <Sparkles size={20} />
          </div>
          <h3 className="font-extrabold text-slate-900 text-base">Z pupilem na smyczy</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Wszystkie psy, koty i inne zwierzaki są u nas mile widziane! Mamy miskę ze świeżą wodą, miękki puf i smakołyk na powitanie.
          </p>
        </div>
      </section>
    </div>
  );
}
