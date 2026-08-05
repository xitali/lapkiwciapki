import React, { useState } from 'react';
import { Sparkles, Camera, Sliders, Moon, Sun, RefreshCw, Zap } from 'lucide-react';
import { playPopSound } from '../utils/soundEffects';

export const ledPresets = {
  gold: {
    id: 'gold',
    name: 'Złoty Anielski',
    hex: '#fbbf24',
    rgb: '251, 191, 36',
    glowFilter: 'drop-shadow(0 0 15px rgba(251, 191, 36, 0.9)) drop-shadow(0 0 35px rgba(251, 191, 36, 0.6))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(251, 191, 36, 0.45) 0%, rgba(251, 191, 36, 0.15) 45%, transparent 75%)',
    description: 'Ciepłe, anielskie światło – idealne dla jasnych i rudych psiaków!'
  },
  pink: {
    id: 'pink',
    name: 'Słodki Róż Neon',
    hex: '#f43f5e',
    rgb: '244, 63, 94',
    glowFilter: 'drop-shadow(0 0 16px rgba(244, 63, 94, 0.95)) drop-shadow(0 0 40px rgba(244, 63, 94, 0.65))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(244, 63, 94, 0.5) 0%, rgba(236, 72, 153, 0.2) 45%, transparent 75%)',
    description: 'Energiczny neonowy róż – ulubieniec Ryśka i Lili na Instagramie!'
  },
  purple: {
    id: 'purple',
    name: 'Magiczny Fiolet',
    hex: '#a855f7',
    rgb: '168, 85, 247',
    glowFilter: 'drop-shadow(0 0 16px rgba(168, 85, 247, 0.95)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.65))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(168, 85, 247, 0.5) 0%, rgba(147, 51, 234, 0.2) 45%, transparent 75%)',
    description: 'Tajemniczy fiolet cyberpunkowy – świetny kontrast dla czarnych i białych pupili.'
  },
  blue: {
    id: 'blue',
    name: 'Lodowy Błękit',
    hex: '#06b6d4',
    rgb: '6, 182, 212',
    glowFilter: 'drop-shadow(0 0 16px rgba(6, 182, 212, 0.95)) drop-shadow(0 0 40px rgba(56, 189, 248, 0.65))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(6, 182, 212, 0.5) 0%, rgba(14, 165, 233, 0.2) 45%, transparent 75%)',
    description: 'Krystaliczny, chłodny neon – perfekcyjny na letnie sesje zdjęciowe.'
  },
  green: {
    id: 'green',
    name: 'Szmaragdowa Zieleń',
    hex: '#10b981',
    rgb: '16, 185, 129',
    glowFilter: 'drop-shadow(0 0 16px rgba(16, 185, 129, 0.95)) drop-shadow(0 0 40px rgba(16, 185, 129, 0.65))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(16, 185, 129, 0.5) 0%, rgba(5, 150, 105, 0.2) 45%, transparent 75%)',
    description: 'Świeży naturalny neon – polecany dla kotków i piesków w obrożach bio.'
  },
  rgb: {
    id: 'rgb',
    name: 'Tęcza RGB Dynamic ✨',
    hex: '#f59e0b',
    rgb: '245, 158, 11',
    isDynamic: true,
    glowFilter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.9)) drop-shadow(0 0 45px rgba(59, 130, 246, 0.7))',
    ambientGlow: 'radial-gradient(ellipse at 50% 42%, rgba(236, 72, 153, 0.4) 0%, rgba(59, 130, 246, 0.2) 45%, transparent 75%)',
    description: 'Dynamicznie zmieniająca się tęcza barw (efekt RGB Breathing)!'
  }
};

export default function PhotoWallSimulator({ imageSrc = '/assets/original/photowall.png' }) {
  const [activeColor, setActiveColor] = useState('gold');
  const [intensity, setIntensity] = useState(85); // 0 to 100
  const [isBreathing, setIsBreathing] = useState(true);
  const [isNightMode, setIsNightMode] = useState(true);

  const currentPreset = ledPresets[activeColor];

  const handleSelectColor = (key) => {
    setActiveColor(key);
    playPopSound();
  };

  const getOverlayOpacity = () => {
    return (intensity / 100).toFixed(2);
  };

  return (
    <div className="space-y-6">
      {/* Interactive LED Control Panel */}
      <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/15 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-300" />
            <span className="text-xs font-black uppercase tracking-wider text-amber-200">
              Wybierz barwę neonu ścianki:
            </span>
          </div>
          <span className="text-xs font-black px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/10">
            {currentPreset.name}
          </span>
        </div>

        {/* Color Preset Pills */}
        <div className="flex flex-wrap gap-2.5">
          {Object.entries(ledPresets).map(([key, preset]) => {
            const isSelected = activeColor === key;
            return (
              <button
                key={key}
                onClick={() => handleSelectColor(key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 transform active:scale-95 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-lg scale-105 ring-2 ring-white/80 font-black'
                    : 'bg-white/15 text-white hover:bg-white/25 border border-white/10'
                }`}
              >
                {preset.isDynamic ? (
                  <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-pink-500 via-amber-400 to-sky-400 animate-spin" />
                ) : (
                  <span 
                    className="w-3.5 h-3.5 rounded-full shadow-sm"
                    style={{ 
                      backgroundColor: preset.hex,
                      boxShadow: `0 0 8px ${preset.hex}` 
                    }}
                  />
                )}
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        {/* Description of current color */}
        <p className="text-xs text-slate-300 italic">
          💡 {currentPreset.description}
        </p>

        {/* Adjusters: Intensity & Breathing Toggle */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1.5 bg-black/20 p-3 rounded-2xl border border-white/5">
            <div className="flex justify-between font-bold text-slate-300">
              <span>Moc świecenia LED:</span>
              <span className="text-amber-300 font-mono">{intensity}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-orange-400"
            />
          </div>

          <div className="flex items-center justify-between gap-3 bg-black/20 p-3 rounded-2xl border border-white/5">
            <div className="flex items-center gap-2">
              <Zap size={15} className="text-amber-400" />
              <span className="font-bold text-slate-200">Pulsowanie neonu:</span>
            </div>
            <button
              onClick={() => setIsBreathing(!isBreathing)}
              className={`px-3 py-1 rounded-full font-bold transition text-[11px] ${
                isBreathing ? 'bg-amber-400 text-slate-950 shadow' : 'bg-white/10 text-slate-400'
              }`}
            >
              {isBreathing ? 'Włączone' : 'Wyłączone'}
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Live Photo Frame */}
      <div className="relative flex flex-col items-center">
        <div 
          className={`relative rounded-3xl overflow-hidden p-2 transition-all duration-500 max-w-md w-full shadow-2xl border-4 ${
            activeColor === 'rgb' ? 'border-pink-400 animate-pulse' : ''
          }`}
          style={{
            borderColor: activeColor === 'rgb' ? '#ec4899' : currentPreset.hex,
            boxShadow: `0 0 35px rgba(${currentPreset.rgb}, 0.5), inset 0 0 20px rgba(${currentPreset.rgb}, 0.3)`
          }}
        >
          {/* Base Real Store Photo */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-950">
            <img
              src={imageSrc}
              alt="Ścianka fotograficzna ze skrzydłami anioła w Łapki w Ciapki"
              className="w-full h-auto object-cover transform transition-transform duration-700"
            />

            {/* Ambient Lighting Cast Layer on the Wall / Pedestal */}
            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
                isBreathing ? 'animate-pulse' : ''
              } ${activeColor === 'rgb' ? 'animate-rgb-glow' : ''}`}
              style={{
                background: currentPreset.ambientGlow,
                mixBlendMode: 'screen',
                opacity: getOverlayOpacity()
              }}
            />

            {/* Neon Wings & Lettering Glowing Layer directly matching the photo wings */}
            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
                isBreathing ? 'animate-pulse' : ''
              }`}
              style={{
                opacity: getOverlayOpacity(),
                mixBlendMode: 'color-dodge'
              }}
            >
              {/* SVG Glowing Angel Wings matching the photo position */}
              <svg 
                viewBox="0 0 800 600" 
                className="w-full h-full object-cover"
                style={{ filter: currentPreset.glowFilter }}
              >
                {/* Left Wing Glow */}
                <path
                  d="M 390 260 C 340 180, 240 160, 180 230 C 140 280, 160 360, 240 400 C 310 430, 370 340, 390 280 Z"
                  fill={`rgba(${currentPreset.rgb}, 0.25)`}
                  stroke={currentPreset.hex}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 380 270 C 330 200, 230 210, 200 270 C 180 310, 210 370, 270 380 C 330 390, 360 330, 380 285"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                />

                {/* Right Wing Glow */}
                <path
                  d="M 410 260 C 460 180, 560 160, 620 230 C 660 280, 640 360, 560 400 C 490 430, 430 340, 410 280 Z"
                  fill={`rgba(${currentPreset.rgb}, 0.25)`}
                  stroke={currentPreset.hex}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 420 270 C 470 200, 570 210, 600 270 C 620 310, 590 370, 530 380 C 470 390, 440 330, 420 285"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                />

                {/* Central Neon Heart / Halo Glow */}
                <ellipse 
                  cx="400" 
                  cy="170" 
                  rx="60" 
                  ry="18" 
                  fill="none" 
                  stroke={currentPreset.hex} 
                  strokeWidth="5" 
                />
                <ellipse 
                  cx="400" 
                  cy="170" 
                  rx="60" 
                  ry="18" 
                  fill="none" 
                  stroke="#ffffff" 
                  strokeWidth="2" 
                />
              </svg>
            </div>

            {/* Neon Sign Slogan Plaque */}
            <div className="absolute bottom-3 inset-x-3 bg-black/75 backdrop-blur-md py-2 px-3 rounded-xl border border-white/10 text-center shadow-lg">
              <p className="text-[11px] md:text-xs font-serif italic text-amber-200">
                „SOMETIMES angels COME TO US WITH FOUR PAWS & A WET NOSE” 🐾
              </p>
            </div>
          </div>
        </div>

        {/* Live Badge beneath the image */}
        <div className="mt-3 inline-flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs text-white">
          <Camera size={14} className="text-pink-400" />
          <span>Odwiedź nas i zrób darmową fotkę swojemu pupilowi!</span>
        </div>
      </div>
    </div>
  );
}
