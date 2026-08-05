import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Sparkles, Calendar, Bell, Tag, ArrowRight, ShieldCheck, CheckCircle2, Lock, RefreshCw } from 'lucide-react';
import { playSuccessSound, playPopSound } from '../utils/soundEffects';

export default function ComingSoonPage({ onNavigate }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [notifyModalItem, setNotifyModalItem] = useState(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySuccess, setNotifySuccess] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await api.getComingSoon();
      setItems(data);
    } catch (err) {
      console.error('Błąd pobierania zapowiedzi:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const categories = ['all', ...new Set(items.map(item => item.category).filter(Boolean))];

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory);

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    if (!notifyEmail) return;
    playSuccessSound();
    setNotifySuccess(true);
    setTimeout(() => {
      setNotifySuccess(false);
      setNotifyModalItem(null);
      setNotifyEmail('');
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header Section */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold shadow-sm">
          <Sparkles size={14} className="text-purple-600 animate-pulse" /> Zapowiedzi Nowości w Sklepie
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Wkrótce w ofercie sklepu ✨
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Stale rozwijamy nasz asortyment, aby sprostać wymaganiom Waszych pupili! Zobacz, jakie perełki zoologiczne trafią na nasze półki w najbliższych dostawach.
        </p>

        {/* Admin Shortcut pill */}
        <div className="pt-2">
          <button
            onClick={() => onNavigate('admin')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium transition"
          >
            <Lock size={12} /> Panel Administratora (zarządzaj zapowiedziami)
          </button>
        </div>
      </section>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              playPopSound();
            }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-md scale-105'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-sm'
            }`}
          >
            {cat === 'all' ? '🌟 Wszystkie nowości' : cat}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
          <RefreshCw className="animate-spin text-orange-500" size={36} />
          <p className="font-semibold text-sm">Wczytuję zapowiedzi z bazy danych...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-lg mx-auto p-8">
          <p className="text-4xl mb-3">🐾</p>
          <h3 className="text-lg font-bold text-slate-800">Brak pozycji w tej kategorii</h3>
          <p className="text-xs text-slate-500 mt-1">Sprawdź pozostałe kategorie lub wróć do pełnej listy.</p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="mt-4 px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold shadow"
          >
            Pokaż wszystkie
          </button>
        </div>
      ) : (
        /* Modern Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const hasImage = Boolean(item.image_url && item.image_url.trim() !== '');

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Visual Header (Photo or Modern Gradient Card) */}
                {hasImage ? (
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-purple-700 shadow-sm flex items-center gap-1.5">
                      <Sparkles size={12} className="text-pink-500" />
                      <span>{item.badge || 'Wkrótce'}</span>
                    </div>
                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm flex items-center gap-1.5">
                      <Calendar size={12} className="text-amber-400" />
                      <span>{item.expected_date || 'Czerwiec 2026'}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative p-6 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 border-b border-purple-100/60 flex items-center justify-between">
                    <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-black shadow-sm flex items-center gap-1.5">
                      <Sparkles size={12} />
                      <span>{item.badge || 'Wkrótce'}</span>
                    </div>
                    <div className="bg-white px-3 py-1 rounded-full text-xs font-bold text-slate-700 border border-slate-200 shadow-sm flex items-center gap-1.5">
                      <Calendar size={12} className="text-amber-500" />
                      <span>{item.expected_date || 'Czerwiec 2026'}</span>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-md border border-purple-100">
                        {item.category || 'Ogólne'}
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-extrabold text-slate-900 leading-snug group-hover:text-purple-700 transition">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions & Notify Button */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                      <Calendar size={14} className="text-orange-500" />
                      <span>Dostawa: <strong>{item.expected_date || 'Czerwiec 2026'}</strong></span>
                    </div>

                    <button
                      onClick={() => {
                        setNotifyModalItem(item);
                        playPopSound();
                      }}
                      className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition flex items-center gap-1.5 active:scale-95 border border-purple-200"
                    >
                      <Bell size={13} />
                      <span>Powiadom mnie</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Suggestion Box */}
      <section className="bg-gradient-to-r from-amber-50 via-orange-50 to-pink-50 rounded-3xl p-8 border border-orange-200 text-center max-w-2xl mx-auto space-y-4 shadow-sm">
        <div className="text-3xl">💡 🐾</div>
        <h3 className="text-xl font-black text-slate-900">
          Masz propozycję produktu, którego brakuje w Jarosławiu?
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Napisz do nas lub odwiedź nas osobiście! Nasz Zwierzęcy Zarząd chętnie przetestuje nowe smaki, marki i akcesoria spacerowe.
        </p>
        <button
          onClick={() => onNavigate('kontakt')}
          className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-orange-600 transition shadow"
        >
          Napisz do nas sugestię ✉️
        </button>
      </section>

      {/* Notify Modal */}
      {notifyModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5 relative">
            <button
              onClick={() => setNotifyModalItem(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold"
            >
              ✕
            </button>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto">
                <Bell size={24} />
              </div>
              <h3 className="text-xl font-black text-slate-900 text-center">
                Powiadom mnie o dostawie!
              </h3>
              <p className="text-xs text-slate-500 text-center">
                Zapisz się, a wyślemy Ci darmowe powiadomienie SMS / E-mail, gdy tylko <strong>„{notifyModalItem.title}”</strong> pojawi się na półkach.
              </p>
            </div>

            {notifySuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center text-emerald-800 space-y-1">
                <CheckCircle2 size={28} className="mx-auto text-emerald-600" />
                <p className="font-bold text-sm">Zapisano pomyślnie!</p>
                <p className="text-xs">Damy Ci znać jako pierwszemu 🐾</p>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Twój adres E-mail lub telefon
                  </label>
                  <input
                    type="text"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="np. jan@example.com lub 500 123 456"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setNotifyModalItem(null)}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition"
                  >
                    Anuluj
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-700 shadow-md transition"
                  >
                    Zapisz mnie ✨
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
