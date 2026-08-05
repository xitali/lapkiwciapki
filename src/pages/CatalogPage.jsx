import React from 'react';
import ProductCatalog from '../components/ProductCatalog';
import { ShoppingBag, Sparkles, Truck, ShieldCheck, Heart } from 'lucide-react';

export default function CatalogPage({ onOpenCart, onOpenQuiz, onAddToCart, onQuickView }) {
  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto px-4">
      {/* Header Banner */}
      <section className="text-center max-w-3xl mx-auto pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold shadow-sm">
          <ShoppingBag size={14} className="text-orange-500" /> Oficjalny Sklep Internetowy Łapki w Ciapki
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
          Oferta Sklepu Zoologicznego 🛒
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
          Wybieraj spośród setek produktów przetestowanych przez nasz Zwierzęcy Zarząd. Darmowy odbiór w sklepie stacjonarnym w Jarosławiu lub bezpieczna dostawa pod Twoje drzwi!
        </p>
      </section>

      {/* Main Catalog View */}
      <section>
        <ProductCatalog onAddToCart={onAddToCart} onQuickView={onQuickView} />
      </section>

      {/* In-Store Assortment Banner */}
      <section className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl p-8 border border-orange-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-orange-700 text-xs font-bold border border-orange-200">
              <Sparkles size={14} /> Tysiące produktów na miejscu
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Szukasz czegoś nietypowego? Odwiedź nasz sklep w Jarosławiu!
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Na naszych półkach stacjonarnych przy ul. Pruchnickiej 1BB znajdziesz jeszcze szerszy asortyment karm weterynaryjnych, specjalistycznych ziół dla gryzoni i koni, żywych roślin akwariowych oraz akcesoriów spacerowych z możliwością bezstresowej przymiarki na Twoim psie lub kocie!
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-700 pt-2">
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                <Truck size={14} className="text-orange-500" /> Dowóz pod drzwi
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                <ShieldCheck size={14} className="text-emerald-500" /> Gwarancja świeżości
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                <Heart size={14} className="text-pink-500" /> Doradztwo żywieniowe
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white p-6 flex items-center justify-center min-h-[220px] max-h-72">
            <img
              src="/assets/original/logo.png"
              alt="Sklep Zoologiczny Łapki w Ciapki w Jarosławiu"
              className="w-full h-full max-h-56 object-contain drop-shadow-xs"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
