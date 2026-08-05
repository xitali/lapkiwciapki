import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Building, MessageSquare, Clock, HeartHandshake } from 'lucide-react';
import { storeInfo } from '../data/storeInfo';
import { playSuccessSound } from '../utils/soundEffects';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Zapytanie o dostępność produktu / karmy',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    playSuccessSound();
    setSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold shadow-sm">
          <MessageSquare size={14} className="text-orange-600" /> Skontaktuj się z nami
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Kontakt & Informacje o Sklepie 🐾
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Masz pytanie o karmę dla alergika, dostępność zabawek lub chcesz zamówić dowóz w Jarosławiu? Jesteśmy do Twojej dyspozycji!
        </p>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info Cards (Left Column) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md space-y-6">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <HeartHandshake className="text-orange-500" /> Dane Kontaktowe
            </h3>

            <div className="space-y-5">
              {/* Phone */}
              <a
                href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 p-4 rounded-2xl bg-orange-50 hover:bg-orange-100/80 transition group border border-orange-100"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">Zadzwoń do nas</span>
                  <p className="text-lg font-black text-slate-900">{storeInfo.phoneFormatted}</p>
                  <p className="text-xs text-slate-500">Szybka pomoc i zamówienia dowozu</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${storeInfo.email}`}
                className="flex items-start gap-4 p-4 rounded-2xl bg-pink-50 hover:bg-pink-100/80 transition group border border-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-500 text-white flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-pink-600">Napisz e-mail</span>
                  <p className="text-base font-black text-slate-900 break-all">{storeInfo.email}</p>
                  <p className="text-xs text-slate-500">Odpowiadamy w ciągu kilku godzin</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-12 h-12 rounded-xl bg-slate-800 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Adres Sklepu</span>
                  <p className="text-sm font-black text-slate-900">{storeInfo.address.full}</p>
                  <p className="text-xs text-slate-500">37-500 Jarosław (parking przed wejściem)</p>
                </div>
              </div>
            </div>

            {/* Company registration info */}
            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-slate-700">
                <Building size={14} className="text-slate-400" /> Dane rejestrowe firmy:
              </div>
              <p><strong>Firma:</strong> {storeInfo.companyData.fullName}</p>
              <p><strong>NIP:</strong> {storeInfo.companyData.nip} &nbsp;|&nbsp; <strong>REGON:</strong> {storeInfo.companyData.regon}</p>
            </div>
          </div>
        </div>

        {/* Contact Form (Right Column) */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-md">
            <h3 className="text-xl font-black text-slate-900 mb-2">
              Napisz do nas wiadomość ✉️
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Wypełnij krótki formularz, a nasz zespół skontaktuje się z Tobą telefonicznie lub mailowo.
            </p>

            {submitted ? (
              <div className="py-12 px-6 text-center space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 animate-fade-in">
                <CheckCircle2 size={48} className="mx-auto text-emerald-600" />
                <h4 className="text-xl font-bold">Wiadomość została wysłana!</h4>
                <p className="text-sm text-emerald-700 max-w-md mx-auto">
                  Dziękujemy za kontakt. Odpowiemy na podany adres lub oddzwonimy najszybciej, jak to możliwe! 🐾
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', phone: '', email: '', subject: 'Zapytanie o dostępność produktu / karmy', message: '' });
                  }}
                  className="mt-4 px-6 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition"
                >
                  Wyślij kolejną wiadomość
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Twoje Imię i Nazwisko *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="np. Anna Kowalska"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Numer Telefonu
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="np. 500 123 456"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Adres E-mail
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="np. anna@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Temat wiadomości
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm bg-white"
                  >
                    <option value="Zapytanie o dostępność produktu / karmy">Zapytanie o dostępność produktu / karmy</option>
                    <option value="Zamówienie dowozu w Jarosławiu">Zamówienie dowozu w Jarosławiu</option>
                    <option value="Ścianka do zdjęć / Sesja foto">Ścianka do zdjęć / Sesja foto</option>
                    <option value="Doradztwo żywieniowe dla psa / kota">Doradztwo żywieniowe dla psa / kota</option>
                    <option value="Inny temat">Inny temat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Treść Wiadomości *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Napisz, w czym możemy Ci pomóc..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-sm shadow-md hover:shadow-lg transition active:scale-98 flex items-center justify-center gap-2"
                >
                  <Send size={16} /> Wyślij wiadomość
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
