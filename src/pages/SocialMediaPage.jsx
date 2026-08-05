import React from 'react';
import { Share2, Video, Heart, MessageCircle, ExternalLink, Camera, Sparkles } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';
import { photoWallInfo } from '../data/teamData';

export default function SocialMediaPage() {
  const socialCards = [
    {
      name: "Facebook",
      iconEmoji: "📘",
      handle: "Łapki w Ciapki - Sklep Zoologiczny",
      followers: "Społeczność Jarosław",
      description: "Codzienne aktualności, relacje z wizyt Waszych pupili, informacje o dostawach świeżych smaczków i konkursy!",
      url: storeInfo.socialMedia.facebook,
      btnColor: "bg-[#1877F2] hover:bg-[#166fe5] text-white",
      badge: "NAJBARDZIEJ AKTYWNI"
    },
    {
      name: "Instagram",
      iconEmoji: "📷",
      handle: "@lapkiwciapki.jaroslaw",
      followers: "Zdjęcia & Rolki",
      description: "Mnóstwo słodkich zdjęć ze ścianki fotograficznej, relacje z testowania produktów przez Zarząd i porady żywieniowe.",
      url: storeInfo.socialMedia.instagram,
      btnColor: "bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white",
      badge: "GALERIA ZDJĘĆ"
    },
    {
      name: "TikTok",
      iconEmoji: "🎵",
      handle: "@lapkiwciapki",
      followers: "Śmieszne Zwierzaki",
      description: "Zabawne filmiki z życia sklepu, chomik Rysiek na nocnej zmianie, reakcje psów na nowe piszczałki i trendy!",
      url: storeInfo.socialMedia.tiktok,
      btnColor: "bg-slate-900 hover:bg-black text-white",
      badge: "KRÓTKIE FILMIKI"
    }
  ];

  const galleryPosts = [
    {
      id: 1,
      image: "/assets/original/photowall.png",
      author: "@puszek_the_yorkie",
      likes: 248,
      caption: "Odwiedziliśmy dziś @lapkiwciapki.jaroslaw! Ścianka ze skrzydłami to czysta magia ✨🐶",
      tag: "Ścianka do zdjęć"
    },
    {
      id: 2,
      image: "/assets/original/board_sonia_leon_lila.jpg",
      author: "@zarzad_lapki",
      likes: 312,
      caption: "Zarząd ds. Jakości w pełnym składzie zatwierdza nową dostawę przysmaków!",
      tag: "Zarząd w akcji"
    },
    {
      id: 3,
      image: "/assets/original/board_safi.jpg",
      author: "@safi_the_shepherd",
      likes: 194,
      caption: "Safi na patrolu w poszukiwaniu najmocniejszych szarpaków spacerowych 🛡️",
      tag: "Testerzy"
    },
    {
      id: 4,
      image: "/assets/original/board_rysiek.jpg",
      author: "@rysiek_nocny_biegacz",
      likes: 420,
      caption: "Gdy sklep jest zamknięty... Rysiek rozpoczyna swój trening na kołowrotku! 🐹💨",
      tag: "Nocna zmiana"
    }
  ];

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-xs font-bold shadow-sm">
          <Share2 size={14} className="text-pink-600" /> Bądźmy w kontakcie!
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Łapki w Ciapki w Social Media 📱
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Obserwuj nas, oznaczaj zdjęcia swojego pupila hasztagiem <strong>#LapkiWCiapkiJaroslaw</strong> i bądź na bieżąco z premierami produktów i konkursami!
        </p>
      </section>

      {/* Social Platforms Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {socialCards.map((card, idx) => {
          return (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-800 shadow-sm text-2xl">
                    {card.iconEmoji}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black tracking-wider">
                    {card.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{card.name}</h3>
                  <p className="text-xs font-bold text-orange-600">{card.handle}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <a
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3 rounded-2xl font-bold text-xs shadow-md transition flex items-center justify-center gap-2 active:scale-95 ${card.btnColor}`}
              >
                <span>Odwiedź profil {card.name}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          );
        })}
      </section>

      {/* Community Gallery */}
      <section className="space-y-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3 py-1 rounded-full border border-pink-100">
            📸 Galeria Klientów & Testerów
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-2">
            Wasze fotki ze ścianki i ze sklepu!
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Zrób fotkę swojemu pupilowi w sklepie przy ul. Pruchnickiej 1BB i oznacz nas w relacji!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col group"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm flex items-center gap-1">
                  <Camera size={12} />
                  <span>{post.tag}</span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {post.caption}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-800">{post.author}</span>
                  <span className="flex items-center gap-1 text-pink-500 font-bold">
                    <Heart size={13} className="fill-pink-500" /> {post.likes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
