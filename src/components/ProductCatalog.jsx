import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Dog, 
  Cat, 
  Rat, 
  Footprints, 
  Bird, 
  HeartPulse, 
  SlidersHorizontal,
  X,
  Award
} from 'lucide-react';
import { categories as defaultCategories, products as defaultProducts } from '../data/products';
import { api } from '../services/api';
import ProductCard from './ProductCard';

export default function ProductCatalog({ onAddToCart, onQuickView }) {
  const [productsList, setProductsList] = useState(defaultProducts);
  const [categoriesList, setCategoriesList] = useState(defaultCategories);
  const [isTursoLive, setIsTursoLive] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [onlyPromotions, setOnlyPromotions] = useState(false);
  const [onlyBoardRecommended, setOnlyBoardRecommended] = useState(false);

  // Fetch live products from Turso API
  useEffect(() => {
    let mounted = true;
    api.getProducts().then(res => {
      if (mounted && res.data && res.data.length > 0) {
        setProductsList(res.data);
        setIsTursoLive(res.isLive);
      }
    }).catch(err => {
      console.warn('API Turso fetch fallback:', err);
    });
    return () => { mounted = false; };
  }, []);

  // Helper to match category robustly
  const matchesCategory = (product, catId) => {
    if (catId === 'all') return true;
    const pCat = (product.category || product.categoryId || '').toLowerCase();
    const pSpecies = (product.species || '').toLowerCase();
    const pId = (product.id || '').toLowerCase();

    if (catId === 'dogs') {
      return pCat === 'dogs' || pCat === 'psy' || pCat === 'dla psów' || pSpecies.includes('pies') || pId.startsWith('dog-');
    }
    if (catId === 'cats') {
      return pCat === 'cats' || pCat === 'koty' || pCat === 'dla kotów' || pSpecies.includes('kot') || pId.startsWith('cat-');
    }
    if (catId === 'rodents') {
      return pCat === 'rodents' || pCat === 'gryzonie' || pSpecies.includes('gryzoń') || pSpecies.includes('chomik') || pSpecies.includes('królik') || pId.startsWith('rodent-');
    }
    if (catId === 'horses') {
      return pCat === 'horses' || pCat === 'konie' || pSpecies.includes('koń') || pId.startsWith('horse-');
    }
    if (catId === 'birds') {
      return pCat === 'birds' || pCat === 'ptaki' || pSpecies.includes('ptak') || pSpecies.includes('papug') || pId.startsWith('bird-');
    }
    if (catId === 'care') {
      return pCat === 'care' || pCat === 'pielęgnacja' || pSpecies.includes('uniwersalne') || pId.startsWith('care-');
    }
    return pCat === catId;
  };

  // Dynamic category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: productsList.length };
    defaultCategories.forEach(cat => {
      if (cat.id !== 'all') {
        counts[cat.id] = productsList.filter(p => matchesCategory(p, cat.id)).length;
      }
    });
    return counts;
  }, [productsList]);

  // Extract all unique brands
  const brands = useMemo(() => {
    const brandSet = new Set(productsList.map(p => p.brand).filter(Boolean));
    return ['all', ...Array.from(brandSet)];
  }, [productsList]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return productsList.filter(product => {
      // Category filter
      if (!matchesCategory(product, activeCategory)) {
        return false;
      }

      // Brand filter
      if (selectedBrand !== 'all' && product.brand !== selectedBrand) {
        return false;
      }

      // Promotions filter
      if (onlyPromotions && !product.oldPrice && !product.isPromo) {
        return false;
      }

      // Board recommended filter
      if (onlyBoardRecommended && !product.testerNote && !product.isBoardChoice) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = (product.name || '').toLowerCase().includes(q);
        const matchDesc = (product.description || product.shortDesc || '').toLowerCase().includes(q);
        const matchBrand = (product.brand || '').toLowerCase().includes(q);
        const matchTags = Array.isArray(product.tags) && product.tags.some(t => (t || '').toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchBrand && !matchTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 5.0) - (a.rating || 5.0);
      if (sortBy === 'promo') {
        const aDisc = a.oldPrice ? (a.oldPrice - a.price) : 0;
        const bDisc = b.oldPrice ? (b.oldPrice - b.price) : 0;
        return bDisc - aDisc;
      }
      // default: popular / featured
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return (b.reviewCount || b.reviewsCount || 0) - (a.reviewCount || a.reviewsCount || 0);
    });
  }, [productsList, activeCategory, selectedBrand, onlyPromotions, onlyBoardRecommended, searchQuery, sortBy]);

  const getCategoryIcon = (id) => {
    switch(id) {
      case 'dogs': return '🐕';
      case 'cats': return '🐱';
      case 'rodents': return '🐹';
      case 'horses': return '🐴';
      case 'birds': return '🦜';
      case 'care': return '🛁';
      default: return '✨';
    }
  };

  return (
    <section id="catalog" className="section" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap text-center mb-8">
          <div className="section-subtitle inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold shadow-sm mb-3">
            <span>🐾</span>
            <span>Sklep zoologiczny online • Jarosław</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
            Starannie dobrany asortyment dla Twojego pupila
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mt-2">
            Karmy premium, naturalne gryzaki, bezzbożowe przysmaki i akcesoria. Wszystko zatwierdzone przez Zarząd ds. Jakości!
          </p>
        </div>

        {/* Category Filter Pills Bar - Spacious, Centered & Fully Responsive */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5 mb-8 px-2">
          {defaultCategories.map(cat => {
            const isActive = activeCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 rounded-full font-heading text-xs md:text-sm font-bold transition-all duration-300 transform active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/25 scale-105 ring-2 ring-orange-300'
                    : 'bg-white text-slate-700 hover:bg-orange-50 hover:text-orange-600 border border-slate-200/80 shadow-sm hover:shadow'
                }`}
              >
                <span className="text-base md:text-lg">{getCategoryIcon(cat.id)}</span>
                <span>{cat.name}</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                  isActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter & Search Toolbar */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          marginBottom: '36px',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
            alignItems: 'center'
          }}>
            
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Szukaj karmy, smaczków, zabawek..."
                className="input-cute"
                style={{ paddingLeft: '44px', paddingRight: searchQuery ? '36px' : '16px' }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="select-cute"
              >
                <option value="popular">🔥 Sortuj: Najpopularniejsze</option>
                <option value="rating">⭐ Najwyżej oceniane</option>
                <option value="price_asc">💰 Cena: od najniższej</option>
                <option value="price_desc">💎 Cena: od najwyższej</option>
                <option value="promo">🏷️ Największe promocje</option>
              </select>
            </div>

            {/* Brand Filter */}
            <div>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="select-cute"
              >
                <option value="all">🏷️ Wszystkie marki</option>
                {brands.filter(b => b !== 'all').map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Quick Toggle Checkboxes */}
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                cursor: 'pointer',
                background: onlyBoardRecommended ? 'var(--primary-light)' : 'var(--bg-page)',
                padding: '8px 14px',
                borderRadius: 'var(--radius-pill)',
                border: onlyBoardRecommended ? '1.5px solid var(--primary)' : '1px solid var(--border-light)'
              }}>
                <input 
                  type="checkbox"
                  checked={onlyBoardRecommended}
                  onChange={(e) => setOnlyBoardRecommended(e.target.checked)}
                  style={{ accentColor: 'var(--primary)' }}
                />
                <span>🐾 Hit Zarządu</span>
              </label>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-main)',
                cursor: 'pointer',
                background: onlyPromotions ? 'var(--accent-pink-light)' : 'var(--bg-page)',
                padding: '8px 14px',
                borderRadius: 'var(--radius-pill)',
                border: onlyPromotions ? '1.5px solid var(--accent-pink)' : '1px solid var(--border-light)'
              }}>
                <input 
                  type="checkbox"
                  checked={onlyPromotions}
                  onChange={(e) => setOnlyPromotions(e.target.checked)}
                  style={{ accentColor: 'var(--accent-pink)' }}
                />
                <span>% Promocje</span>
              </label>

            </div>

          </div>

          {/* Result counter & active filters reset */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '16px',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-light)',
            fontSize: '0.85rem',
            color: 'var(--text-secondary)'
          }}>
            <div>
              Znaleziono: <b style={{ color: 'var(--primary)' }}>{filteredProducts.length}</b> produktów
            </div>
            {(searchQuery || selectedBrand !== 'all' || onlyPromotions || onlyBoardRecommended) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBrand('all');
                  setOnlyPromotions(false);
                  setOnlyBoardRecommended(false);
                }}
                style={{
                  color: 'var(--primary)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <X size={14} />
                <span>Wyczyść filtry</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: '#FFFFFF',
            borderRadius: 'var(--radius-xl)',
            border: '2px dashed var(--border-light)'
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🐕🔎</div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Hau hau! Nic nie znaleźliśmy...</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '460px', margin: '0 auto 20px auto' }}>
              Zmień kryteria wyszukiwania lub zapytaj nasz zespół w Jarosławiu – sprowadzimy dowolny produkt na Twoje życzenie!
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedBrand('all');
                setOnlyPromotions(false);
                setOnlyBoardRecommended(false);
              }}
              className="btn btn-primary btn-sm"
            >
              Pokaż wszystkie produkty
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
