import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Truck, 
  Store, 
  Sparkles, 
  ArrowRight,
  Gift,
  Check
} from 'lucide-react';
import { playPopSound } from '../utils/soundEffects';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onProceedCheckout 
}) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalSubtotal = subtotal - discountAmount;

  // Free delivery threshold: 120 zł for local delivery, 150 zł for courier
  const freeThreshold = 120;
  const remainingForFreeDelivery = Math.max(0, freeThreshold - finalSubtotal);
  const progressPercent = Math.min(100, (finalSubtotal / freeThreshold) * 100);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'LAPKI10') {
      setDiscountPercent(10);
      setPromoMessage('✅ Naliczono 10% rabatu od Zarządu!');
      playPopSound();
    } else if (cleanCode === 'RYSIEK') {
      setDiscountPercent(15);
      setPromoMessage('🐹 Inspektor Rysiek dał Ci 15% zniżki!');
      playPopSound();
    } else {
      setPromoMessage('❌ Niepoprawny kod rabatowy (spróbuj: LAPKI10)');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="drawer-backdrop" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="drawer-panel">
        
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '12px',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShoppingBag size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>Twój Koszyk</h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {cart.length} {cart.length === 1 ? 'pozycja' : 'pozycje'}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--bg-page)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)'
            }}
            aria-label="Zamknij koszyk"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Delivery Bar */}
        <div style={{
          padding: '14px 24px',
          background: 'var(--bg-card-subtle)',
          borderBottom: '1px solid var(--border-light)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.84rem',
            marginBottom: '8px'
          }}>
            {remainingForFreeDelivery === 0 ? (
              <span style={{ color: '#0E8578', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={16} /> Gratulacje! Masz darmowy dowóz w Jarosławiu! 🚚
              </span>
            ) : (
              <span style={{ color: 'var(--text-main)' }}>
                Brakuje tylko <b style={{ color: 'var(--primary)' }}>{remainingForFreeDelivery.toFixed(2)} zł</b> do darmowej dostawy!
              </span>
            )}
            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>{progressPercent.toFixed(0)}%</span>
          </div>

          <div className="delivery-progress-bar">
            <div className="delivery-progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        {/* Free Gift Unlock Alert */}
        {finalSubtotal >= 80 && (
          <div style={{
            padding: '10px 24px',
            background: '#FFF8E1',
            borderBottom: '1px solid #FFE082',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.82rem',
            color: '#B27B00',
            fontWeight: 600
          }}>
            <Gift size={16} color="#FFB300" />
            <span>Gratis! W Twojej paczce znajdzie się darmowa próbka smaczków od Zarządu 🎁</span>
          </div>
        )}

        {/* Cart Item List */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {cart.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 0',
              color: 'var(--text-muted)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🛒🐾</div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '6px', color: 'var(--text-main)' }}>Twój koszyk jest pusty</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>Dodaj pyszne karmy lub zabawki, aby uszczęśliwić pupila!</p>
              <button 
                onClick={onClose}
                className="btn btn-primary btn-sm"
              >
                Przeglądaj sklep
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div 
                key={`${item.id}-${item.selectedSize}-${idx}`}
                style={{
                  display: 'flex',
                  gap: '14px',
                  padding: '12px',
                  borderRadius: '16px',
                  background: '#FFFFFF',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{
                    width: '70px',
                    height: '70px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    background: '#F8F5F0',
                    flexShrink: 0
                  }}
                />

                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                      <h4 style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: 1.3 }}>
                        {item.name}
                      </h4>
                      <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, marginTop: '2px' }}>
                        Wariant: {item.selectedSize}
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item)}
                      style={{ color: 'var(--text-light)', padding: '4px' }}
                      title="Usuń z koszyka"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-pill)',
                      padding: '2px 6px',
                      background: 'var(--bg-page)'
                    }}>
                      <button
                        onClick={() => onUpdateQuantity(item, item.quantity - 1)}
                        style={{ padding: '2px 6px' }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, padding: '0 8px' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item, item.quantity + 1)}
                        style={{ padding: '2px 6px' }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      color: 'var(--text-main)'
                    }}>
                      {(item.price * item.quantity).toFixed(2)} zł
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout button */}
        {cart.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid var(--border-light)',
            background: '#FFFFFF',
            boxShadow: '0 -4px 16px rgba(0,0,0,0.04)'
          }}>
            
            {/* Promo code form */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
              <input 
                type="text"
                placeholder="Kod rabatowy (np. LAPKI10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="input-cute"
                style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              />
              <button 
                type="submit" 
                className="btn btn-secondary btn-sm"
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                Zastosuj
              </button>
            </form>

            {promoMessage && (
              <div style={{
                fontSize: '0.78rem',
                marginBottom: '12px',
                fontWeight: 600,
                color: discountPercent > 0 ? '#0E8578' : '#C0392B'
              }}>
                {promoMessage}
              </div>
            )}

            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Wartość produktów:</span>
                <span>{subtotal.toFixed(2)} zł</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0E8578', fontWeight: 600 }}>
                  <span>Rabat ({discountPercent}%):</span>
                  <span>-{discountAmount.toFixed(2)} zł</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Odbiór stacjonarny w Jarosławiu:</span>
                <span style={{ color: '#0E8578', fontWeight: 700 }}>0.00 zł (Gratis)</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--text-main)',
                borderTop: '1px dashed var(--border-light)',
                paddingTop: '10px',
                marginTop: '4px'
              }}>
                <span>Razem do zapłaty:</span>
                <span style={{ color: 'var(--primary)' }}>{finalSubtotal.toFixed(2)} zł</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                onClose();
                onProceedCheckout({
                  cart,
                  subtotal,
                  discountAmount,
                  finalSubtotal,
                  promoCode: discountPercent > 0 ? promoCode : null
                });
              }}
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1.1rem' }}
            >
              <span>Przejdź do kasy</span>
              <ArrowRight size={18} />
            </button>

            <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              🔒 Bezpieczne płatności BLIK, karta, gotówka przy odbiorze
            </div>
          </div>
        )}

      </div>
    </>
  );
}
