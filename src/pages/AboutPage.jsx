import React from 'react';
import { boardMembers, photoWallInfo } from '../data/teamData';
import { Heart, Sparkles, Camera, MapPin, Award, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react';
import PhotoWallSimulator from '../components/PhotoWallSimulator';

export default function AboutPage({ onNavigate }) {

  return (
    <div className="space-y-16 pb-20 max-w-7xl mx-auto px-4">
      {/* Header Section */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold shadow-sm">
          <Heart size={14} className="fill-pink-500 text-pink-500" /> Poznaj historię Łapki w Ciapki
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          O Nas & Zwierzęcy Zarząd ds. Testów i Jakości 🐾
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Kto stoi za wyborem produktów w naszym sklepie? To nie tylko my, ludzie… To <strong>siedmioosobowy Zarząd ds. Testów i Jakości</strong>. Poznajcie naszą zwierzęcą rodzinkę, dzięki której o zwierzakach wiemy (już prawie) wszystko!
        </p>
      </section>

      {/* Team Cards Grid */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Nasi Niezastąpieni Testerzy
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Testujemy, sprawdzamy i wybieramy to, co najlepsze – dla nas i dla Waszych pupili!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boardMembers.map((member) => (
            <div
              key={member.id}
              className="glass-card rounded-3xl overflow-hidden border border-orange-100/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Photo Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-orange-600 shadow-sm flex items-center gap-1.5">
                  <span>{member.avatarIcon}</span>
                  <span>{member.badge}</span>
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent p-4 text-white">
                  <h3 className="text-xl font-black">{member.name}</h3>
                  <p className="text-xs text-orange-300 font-medium">{member.species}</p>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {member.role}
                  </span>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="text-xs text-slate-700 bg-amber-50/80 p-3 rounded-xl border border-amber-100/60">
                    <span className="font-bold text-amber-900">Ulubiony przysmak: </span>
                    {member.favoriteSnack}
                  </div>

                  <blockquote className="text-xs italic text-slate-500 font-serif border-l-2 border-orange-400 pl-3">
                    {member.quote}
                  </blockquote>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Photo Wall Section (Original feature from lapkiwciapki.pl) */}
      <section className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden border-2 border-purple-500/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-bold">
              <Camera size={16} /> Ścianka do zdjęć w Jarosławiu
            </div>
            
            <h2 className="text-3xl md:text-4xl font-black leading-tight text-white">
              A może fotka Twojego pupila w Łapki w Ciapki? 📸
            </h2>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {photoWallInfo.description}
            </p>

            <ul className="space-y-2.5 text-sm text-slate-200">
              {photoWallInfo.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-pink-400 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('godziny-otwarcia-i-lokalizacja')}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-sm shadow-lg hover:shadow-pink-500/25 transition active:scale-95 flex items-center gap-2"
              >
                <MapPin size={16} /> Odwiedź nas przy ul. Pruchnickiej 1BB
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Dynamic Interactive LED Photo Wall Simulator */}
            <PhotoWallSimulator imageSrc={photoWallInfo.image} />
          </div>
        </div>
      </section>

      {/* Friendly Store Welcome Banner */}
      <section className="bg-amber-50 rounded-3xl p-8 border border-amber-200/80 text-center space-y-4 max-w-3xl mx-auto shadow-sm">
        <div className="text-4xl">🐾 ❤️ 🐶</div>
        <h3 className="text-2xl font-black text-slate-900">
          Zwierzęta są u nas zawsze mile widziane!
        </h3>
        <p className="text-slate-700 text-sm md:text-base leading-relaxed">
          Wiemy, że zakupy są fajniejsze w towarzystwie! W naszym sklepie stacjonarnym w Jarosławiu każdy zwierzak zostanie przywitany z otwartymi ramionami, pysznym darmowym smaczkiem i miską świeżej wody.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigate('oferta-sklepu')}
            className="px-6 py-3 rounded-full bg-slate-900 text-white font-bold text-sm hover:bg-orange-600 transition shadow active:scale-95"
          >
            Przejdź do oferty sklepu online 🛒
          </button>
        </div>
      </section>
    </div>
  );
}
