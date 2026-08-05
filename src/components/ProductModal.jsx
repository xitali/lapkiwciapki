import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Star, 
  Check, 
  Truck, 
  Store, 
  ShieldCheck, 
  Sparkles,
  Plus,
  Minus
} from 'lucide-react';
import { playPopSound } from '../utils/soundEffects';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const sizes = product.sizes || (product.variants ? product.variants.map(v => ({ label: v.name, price: v.price, selected: v.default })) : []);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(
    sizes.length > 0 ? Math.max(0, sizes.findIndex(s => s.selected)) : 0
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const currentSize = sizes.length > 0 ? sizes[selectedSizeIndex] : null;
  const currentPrice = currentSize ? currentSize.price : product.price;

  const handleAdd = () => {
    playPopSound();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);

    onAddToCart({
      ...product,
      selectedSize: currentSize ? currentSize.label : product.unit,
      price: currentPrice,
      quantity: quantity
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '800px', padding: '0', overflow: 'hidden' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.9)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            color: 'var(--text-main)'
          }}
          aria-label="Zamknij"
        >
          <X size={20} />
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '0'
        }}>
          
          {/* Left Side: Product Image & Badges */}
          <div style={{
            background: '#F9F5EE',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
          }}>
            <img 
              src={product.image} 
              alt={product.name}
              style={{
                maxWidth: '100%',
                maxHeight: '340px',
                objectFit: 'contain',
                borderRadius: '16px',
                boxShadow: 'var(--shadow-md)'
              }}
            />
            {product.badge && (
              <div style={{ marginTop: '16px' }}>
                <span className={`badge badge-hot`} style={{ fontSize: '0.9rem', padding: '6px 14px' }}>
                  {product.badge}
                </span>
              </div>
            )}
          </div>

          {/* Right Side: Product Details */}
          <div style={{ padding: '30px', maxHeight: '80vh', overflowY: 'auto' }}>
            
            <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
              {product.brand} • {product.species}
            </div>

            <h2 style={{ fontSize: '1.45rem', marginBottom: '12px', color: 'var(--text-main)' }}>
              {product.name}
            </h2>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#D48800', fontWeight: 700 }}>
                <Star size={16} fill="#FFB300" stroke="#FFB300" />
                <span>{product.rating}</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({product.reviewCount || product.reviewsCount || 0} opinii klientów w Jarosławiu)</span>
            </div>

            {/* Price */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '12px',
              marginBottom: '20px'
            }}>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.8rem',
                fontWeight: 700,
                color: 'var(--primary)'
              }}>
                {(currentPrice * quantity).toFixed(2)} zł
              </span>
              {product.oldPrice && (
                <span style={{
                  fontSize: '1.05rem',
                  color: 'var(--text-light)',
                  textDecoration: 'line-through'
                }}>
                  {(product.oldPrice * quantity).toFixed(2)} zł
                </span>
              )}
            </div>

            {/* Size Options */}
            {sizes && sizes.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '8px' }}>
                  Wybierz wariant / wagę:
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {sizes.map((sz, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSizeIndex(idx)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: 'var(--radius-pill)',
                        border: selectedSizeIndex === idx ? '2px solid var(--primary)' : '1.5px solid var(--border-light)',
                        background: selectedSizeIndex === idx ? 'var(--primary-light)' : '#FFFFFF',
                        color: selectedSizeIndex === idx ? 'var(--primary)' : 'var(--text-main)',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      {sz.label} ({sz.price.toFixed(2)} zł)
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '2px solid var(--border-light)',
                borderRadius: 'var(--radius-pill)',
                background: '#FFFFFF',
                padding: '4px'
              }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  aria-label="Mniej"
                >
                  <Minus size={16} />
                </button>
                <span style={{ width: '32px', textAlign: 'center', fontWeight: 700 }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  aria-label="Więcej"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`btn ${isAdded ? 'btn-mint' : 'btn-primary'}`}
                style={{ flexGrow: 1 }}
              >
                {isAdded ? (
                  <>
                    <Check size={18} />
                    <span>Dodano do koszyka!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span>Dodaj do koszyka</span>
                  </>
                )}
              </button>
            </div>

            {/* Tester Comment Box */}
            {product.testerNote && (
              <div style={{
                background: 'var(--primary-subtle)',
                border: '1.5px solid #FFD8C9',
                borderRadius: '16px',
                padding: '14px',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--primary)', fontSize: '0.85rem', marginBottom: '4px' }}>
                  <span>🐾</span>
                  <span>Opinia Zwierzęcego Zarządu:</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-main)', fontStyle: 'italic' }}>
                  {product.testerNote}
                </div>
              </div>
            )}

            {/* Description */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '6px' }}>Opis produktu:</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {product.description}
              </p>
            </div>

            {/* Composition */}
            {product.composition && (
              <div style={{ marginBottom: '20px', background: 'var(--bg-page)', padding: '12px', borderRadius: '12px' }}>
                <h4 style={{ fontSize: '0.88rem', marginBottom: '4px' }}>🌿 Skład analityczny:</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {product.composition}
                </p>
              </div>
            )}

            {/* Pickup & Delivery perks */}
            <div style={{
              borderTop: '1px solid var(--border-light)',
              paddingTop: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Store size={16} color="var(--primary)" />
                <span><b>Darmowy odbiór</b> w sklepie stacjonarnym w Jarosławiu (ul. Pruchnicka 1BB) – gotowe w 30 min.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={16} color="#0E8578" />
                <span><b>Ekspresowa dostawa</b> pod drzwi w Jarosławiu i okolicach tego samego dnia!</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
