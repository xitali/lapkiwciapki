import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Star, 
  Eye, 
  Sparkles, 
  Check,
  Heart
} from 'lucide-react';
import { playPopSound } from '../utils/soundEffects';

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onQuickView 
}) {
  const sizes = product.sizes || (product.variants ? product.variants.map(v => ({ label: v.name, price: v.price, selected: v.default })) : []);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(
    sizes.length > 0 ? Math.max(0, sizes.findIndex(s => s.selected)) : 0
  );
  const [isAddedAnim, setIsAddedAnim] = useState(false);

  const currentSize = sizes.length > 0 ? sizes[selectedSizeIndex] : null;
  const currentPrice = currentSize ? currentSize.price : product.price;

  const handleAdd = (e) => {
    e.stopPropagation();
    playPopSound();
    setIsAddedAnim(true);
    setTimeout(() => setIsAddedAnim(false), 900);

    onAddToCart({
      ...product,
      selectedSize: currentSize ? currentSize.label : product.unit,
      price: currentPrice
    });
  };

  const getBadgeClass = (type) => {
    switch(type) {
      case 'hot': return 'badge-hot';
      case 'cute': return 'badge-cute';
      case 'eco': return 'badge-eco';
      default: return 'badge-gold';
    }
  };

  return (
    <div 
      className="card-cute"
      onClick={() => onQuickView(product)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: 'pointer',
        background: '#FFFFFF'
      }}
    >
      {/* Product Image Header */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingTop: '70%',
        overflow: 'hidden',
        background: '#F9F5EE'
      }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          className="product-card-img"
        />

        {/* Floating Cute Badge */}
        {product.badge && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            zIndex: 2
          }}>
            <span className={`badge ${getBadgeClass(product.badgeType)}`} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Quick View Button on Hover */}
        <button
          onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(4px)',
            color: 'var(--text-main)',
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '6px 12px',
            fontSize: '0.8rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            boxShadow: 'var(--shadow-sm)',
            zIndex: 2
          }}
        >
          <Eye size={14} />
          <span>Podgląd</span>
        </button>
      </div>

      {/* Product Content Body */}
      <div style={{
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between'
      }}>
        
        <div>
          {/* Species & Brand & Rating Line */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '8px',
            fontSize: '0.78rem',
            color: 'var(--text-muted)'
          }}>
            <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
              {product.brand}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#D48800', fontWeight: 700 }}>
              <Star size={13} fill="#FFB300" stroke="#FFB300" />
              <span>{product.rating}</span>
              <span style={{ color: 'var(--text-light)', fontWeight: 500 }}>({product.reviewCount || product.reviewsCount || 0})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 style={{
            fontSize: '1.08rem',
            marginBottom: '8px',
            color: 'var(--text-main)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.3
          }}>
            {product.name}
          </h3>

          {/* Tester note snippet */}
          {product.testerNote && (
            <div style={{
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              background: 'var(--bg-card-subtle)',
              borderLeft: '3px solid var(--primary)',
              padding: '6px 8px',
              borderRadius: '4px',
              marginBottom: '12px',
              fontStyle: 'italic'
            }}>
              {product.testerNote}
            </div>
          )}

          {/* Size / Weight Selector Pills */}
          {sizes.length > 1 && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px',
              marginBottom: '14px'
            }}>
              {sizes.map((sz, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setSelectedSizeIndex(idx); }}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '4px 8px',
                    borderRadius: '8px',
                    border: selectedSizeIndex === idx ? '1.5px solid var(--primary)' : '1px solid var(--border-light)',
                    background: selectedSizeIndex === idx ? 'var(--primary-light)' : '#FFFFFF',
                    color: selectedSizeIndex === idx ? 'var(--primary)' : 'var(--text-secondary)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Price and Add to Cart Footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '12px',
          borderTop: '1px solid var(--border-light)',
          marginTop: '6px'
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.35rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              lineHeight: 1
            }}>
              {currentPrice.toFixed(2)} zł
            </div>
            {product.oldPrice && (
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--text-light)',
                textDecoration: 'line-through',
                marginTop: '2px'
              }}>
                {product.oldPrice.toFixed(2)} zł
              </div>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`btn btn-sm ${isAddedAnim ? 'btn-mint' : 'btn-primary'}`}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-pill)'
            }}
          >
            {isAddedAnim ? (
              <>
                <Check size={16} />
                <span>Dodano!</span>
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                <span>Kupuję</span>
              </>
            )}
          </button>
        </div>

      </div>

      <style>{`
        .card-cute:hover .product-card-img {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}
