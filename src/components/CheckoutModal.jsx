import React, { useState } from 'react';
import { 
  X, 
  Store, 
  Truck, 
  Package, 
  Send, 
  CheckCircle, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Heart, 
  Sparkles,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { storeInfo } from '../data/storeInfo';
import { playCelebrationSound } from '../utils/soundEffects';
import { api } from '../services/api';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  checkoutData, 
  onOrderSuccess 
}) {
  if (!isOpen || !checkoutData) return null;

  const { cart, finalSubtotal, promoCode } = checkoutData;

  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    city: 'Jarosław',
    postalCode: '37-500',
    paczkomatCode: '',
    petName: '',
    notes: '',
    paymentMethod: 'blik',
    blikCode: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Calculate delivery fee
  let deliveryFee = 0;
  if (deliveryMethod === 'pickup') {
    deliveryFee = 0;
  } else if (deliveryMethod === 'local_delivery') {
    deliveryFee = finalSubtotal >= 120 ? 0 : 10;
  } else if (deliveryMethod === 'paczkomat') {
    deliveryFee = finalSubtotal >= 150 ? 0 : 12.99;
  } else if (deliveryMethod === 'courier') {
    deliveryFee = finalSubtotal >= 150 ? 0 : 14.99;
  }

  const grandTotal = finalSubtotal + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName: formData.fullName,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        petName: formData.petName || 'Pupil',
        deliveryMethod: deliveryMethod,
        deliveryAddress: deliveryMethod === 'paczkomat' 
          ? `Paczkomat: ${formData.paczkomatCode}` 
          : (deliveryMethod === 'pickup' ? 'Odbiór osobisty (Jarosław, ul. Pruchnicka 1BB)' : `${formData.street}, ${formData.city} ${formData.postalCode}`),
        deliveryCost: deliveryFee,
        paymentMethod: formData.paymentMethod,
        totalAmount: grandTotal,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          selectedVariant: { name: item.selectedSize },
          quantity: item.quantity,
          price: item.price
        })),
        notes: formData.notes
      };

      const result = await api.submitOrder(orderPayload);
      setOrderNumber(result.orderId);
      setIsSubmitting(false);
      setIsSuccess(true);

      // Trigger Celebration Sound & Confetti
      playCelebrationSound();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF7043', '#FF5376', '#FFB300', '#2EC4B6']
      });

      if (onOrderSuccess) {
        onOrderSuccess();
      }
    } catch (err) {
      console.error('Błąd składania zamówienia:', err);
      setIsSubmitting(false);
      alert('Wystąpił błąd podczas składania zamówienia. Spróbuj ponownie.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', padding: '0' }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #FFF5F0 0%, #FFFFFF 100%)'
        }}>
          <div>
            <h2 style={{ fontSize: '1.45rem', color: 'var(--text-main)' }}>
              {isSuccess ? "🎉 Zamówienie złożone!" : "🐾 Finalizacja zamówienia"}
            </h2>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {isSuccess ? "Dziękujemy za zakupy w Łapki w Ciapki" : "Wybierz sposób dostawy i płatności"}
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-main)'
            }}
            aria-label="Zamknij"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px 28px', maxHeight: '80vh', overflowY: 'auto' }}>
          
          {isSuccess ? (
            /* Order Success View */
            <div style={{ textAlign: 'center', padding: '20px 10px' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--accent-mint-light)',
                color: '#0E8578',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
                boxShadow: '0 8px 24px rgba(46, 196, 182, 0.3)'
              }}>
                <CheckCircle size={48} />
              </div>

              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-main)', marginBottom: '8px' }}>
                Dziękujemy, {formData.fullName || 'Przyjacielu Zwierząt'}!
              </h3>

              <div style={{
                display: 'inline-block',
                background: 'var(--primary-light)',
                color: 'var(--primary)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.2rem',
                padding: '8px 20px',
                borderRadius: 'var(--radius-pill)',
                marginBottom: '20px'
              }}>
                Numer zamówienia: {orderNumber}
              </div>

              {formData.petName && (
                <div style={{
                  background: 'var(--bg-card-subtle)',
                  border: '1.5px dashed var(--primary)',
                  borderRadius: '16px',
                  padding: '14px',
                  maxWidth: '480px',
                  margin: '0 auto 24px auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '1.8rem' }}>💌</span>
                  <div style={{ textAlign: 'left', fontSize: '0.88rem' }}>
                    <b>Paczka dla {formData.petName}:</b> Napiszemy imię Twojego pupila i dołączymy serdeczny liścik od Zarządu ds. Jakości!
                  </div>
                </div>
              )}

              {/* Delivery info summary box */}
              <div style={{
                background: '#FFFFFF',
                border: '1px solid var(--border-light)',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'left',
                maxWidth: '520px',
                margin: '0 auto 28px auto',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '12px', color: 'var(--text-main)' }}>
                  📋 Szczegóły odbioru:
                </h4>

                {deliveryMethod === 'pickup' && (
                  <div>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                      <Store size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <b>Odbiór osobisty w sklepie:</b><br />
                        Jarosław, ul. Pruchnicka 1BB (między PKP i PKS)<br />
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Paczka będzie gotowa w ciągu 30 minut!</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <Clock size={16} style={{ flexShrink: 0 }} />
                      <span>Godziny: Pn-Pt: 9:00-19:00, Sob: 9:00-16:00</span>
                    </div>
                  </div>
                )}

                {deliveryMethod === 'local_delivery' && (
                  <div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Truck size={18} color="#0E8578" style={{ flexShrink: 0 }} />
                      <div>
                        <b>Ekspresowy dowóz w Jarosławiu:</b><br />
                        {formData.street}, {formData.city}<br />
                        <span style={{ color: '#0E8578', fontSize: '0.85rem', fontWeight: 600 }}>Dostawa dzisiaj pod Twoje drzwi!</span>
                      </div>
                    </div>
                  </div>
                )}

                {(deliveryMethod === 'paczkomat' || deliveryMethod === 'courier') && (
                  <div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <Package size={18} color="#845EC2" style={{ flexShrink: 0 }} />
                      <div>
                        <b>Wysyłka kurierska / Paczkomat:</b><br />
                        {deliveryMethod === 'paczkomat' ? `Paczkomat: ${formData.paczkomatCode}` : `${formData.street}, ${formData.city}`}<br />
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Wysłanie w ciągu 24h.</span>
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--border-light)', marginTop: '14px', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>Kwota opłacona:</span>
                  <span style={{ color: 'var(--primary)' }}>{grandTotal.toFixed(2)} zł</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a 
                  href={storeInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <MapPin size={18} />
                  <span>Zobacz sklep na mapie</span>
                </a>
                <button
                  onClick={onClose}
                  className="btn btn-primary"
                >
                  Wróć do strony głównej
                </button>
              </div>

            </div>
          ) : (
            /* Order Form View */
            <form onSubmit={handleSubmitOrder}>
              
              {/* 1. Sposób dostawy */}
              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '12px' }}>
                  1. Wybierz sposób dostawy:
                </label>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '12px'
                }}>
                  
                  {/* Pickup */}
                  <div
                    onClick={() => setDeliveryMethod('pickup')}
                    style={{
                      border: deliveryMethod === 'pickup' ? '2px solid var(--primary)' : '1.5px solid var(--border-light)',
                      background: deliveryMethod === 'pickup' ? 'var(--primary-light)' : '#FFFFFF',
                      borderRadius: '16px',
                      padding: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-main)' }}>
                        <Store size={18} color="var(--primary)" />
                        <span>Odbiór stacjonarny</span>
                      </div>
                      <span className="badge badge-eco">0.00 zł (Gratis!)</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Jarosław, ul. Pruchnicka 1BB (przy dworcu PKP/PKS). Gotowe w 30 min.
                    </div>
                  </div>

                  {/* Local Home Delivery */}
                  <div
                    onClick={() => setDeliveryMethod('local_delivery')}
                    style={{
                      border: deliveryMethod === 'local_delivery' ? '2px solid var(--primary)' : '1.5px solid var(--border-light)',
                      background: deliveryMethod === 'local_delivery' ? 'var(--primary-light)' : '#FFFFFF',
                      borderRadius: '16px',
                      padding: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-main)' }}>
                        <Truck size={18} color="#0E8578" />
                        <span>Dowóz w Jarosławiu</span>
                      </div>
                      <span className="badge badge-hot">
                        {finalSubtotal >= 120 ? '0.00 zł' : '10.00 zł'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dostawa dzisiaj pod drzwi. Wnosimy ciężkie karmy i żwirki! (Gratis od 120 zł)
                    </div>
                  </div>

                  {/* InPost Paczkomat */}
                  <div
                    onClick={() => setDeliveryMethod('paczkomat')}
                    style={{
                      border: deliveryMethod === 'paczkomat' ? '2px solid var(--primary)' : '1.5px solid var(--border-light)',
                      background: deliveryMethod === 'paczkomat' ? 'var(--primary-light)' : '#FFFFFF',
                      borderRadius: '16px',
                      padding: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-main)' }}>
                        <Package size={18} color="#845EC2" />
                        <span>Paczkomat InPost 24/7</span>
                      </div>
                      <span className="badge badge-gold">
                        {finalSubtotal >= 150 ? '0.00 zł' : '12.99 zł'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Wygodny odbiór w automacie w całej Polsce (Gratis od 150 zł).
                    </div>
                  </div>

                  {/* Courier DPD */}
                  <div
                    onClick={() => setDeliveryMethod('courier')}
                    style={{
                      border: deliveryMethod === 'courier' ? '2px solid var(--primary)' : '1.5px solid var(--border-light)',
                      background: deliveryMethod === 'courier' ? 'var(--primary-light)' : '#FFFFFF',
                      borderRadius: '16px',
                      padding: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-main)' }}>
                        <Send size={18} color="var(--primary)" />
                        <span>Kurier DPD</span>
                      </div>
                      <span className="badge badge-gold">
                        {finalSubtotal >= 150 ? '0.00 zł' : '14.99 zł'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dostawa kurierska na terenie całego kraju (Gratis od 150 zł).
                    </div>
                  </div>

                </div>
              </div>

              {/* 2. Dane kontaktowe i adresowe */}
              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '12px' }}>
                  2. Twoje dane:
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Imię i Nazwisko *</label>
                    <input 
                      type="text" 
                      name="fullName" 
                      required 
                      value={formData.fullName} 
                      onChange={handleInputChange} 
                      placeholder="np. Jan Kowalski" 
                      className="input-cute" 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Numer Telefonu (do SMS) *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      placeholder="np. 515 661 510" 
                      className="input-cute" 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Adres E-mail *</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="np. jan@example.com" 
                      className="input-cute" 
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px', color: 'var(--primary)' }}>
                      🐾 Imię Twojego Pupila (napiszemy na paczce!)
                    </label>
                    <input 
                      type="text" 
                      name="petName" 
                      value={formData.petName} 
                      onChange={handleInputChange} 
                      placeholder="np. Burek, Mruczek, Rysio" 
                      className="input-cute" 
                      style={{ borderColor: '#FFD8C9' }}
                    />
                  </div>
                </div>

                {/* Conditional Address Fields if delivery requires it */}
                {(deliveryMethod === 'local_delivery' || deliveryMethod === 'courier') && (
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px', background: 'var(--bg-page)', padding: '14px', borderRadius: '16px', marginBottom: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Ulica i numer domu/lokalu *</label>
                      <input 
                        type="text" 
                        name="street" 
                        required 
                        value={formData.street} 
                        onChange={handleInputChange} 
                        placeholder="np. ul. Pruchnicka 10/2" 
                        className="input-cute" 
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Miasto *</label>
                      <input 
                        type="text" 
                        name="city" 
                        required 
                        value={formData.city} 
                        onChange={handleInputChange} 
                        placeholder="Jarosław" 
                        className="input-cute" 
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Kod pocztowy *</label>
                      <input 
                        type="text" 
                        name="postalCode" 
                        required 
                        value={formData.postalCode} 
                        onChange={handleInputChange} 
                        placeholder="37-500" 
                        className="input-cute" 
                      />
                    </div>
                  </div>
                )}

                {deliveryMethod === 'paczkomat' && (
                  <div style={{ background: 'var(--bg-page)', padding: '14px', borderRadius: '16px', marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Kod Paczkomatu InPost *</label>
                    <input 
                      type="text" 
                      name="paczkomatCode" 
                      required 
                      value={formData.paczkomatCode} 
                      onChange={handleInputChange} 
                      placeholder="np. JAR01M (Jarosław, ul. Pruchnicka)" 
                      className="input-cute" 
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>Uwagi do zamówienia (opcjonalne)</label>
                  <input 
                    type="text" 
                    name="notes" 
                    value={formData.notes} 
                    onChange={handleInputChange} 
                    placeholder="np. proszę dzwonić domofonem nr 4 / zostawić pod drzwiami" 
                    className="input-cute" 
                  />
                </div>
              </div>

              {/* 3. Metoda płatności */}
              <div style={{ marginBottom: '28px' }}>
                <label style={{ display: 'block', fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '12px' }}>
                  3. Wybierz metodę płatności:
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                  
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    border: formData.paymentMethod === 'blik' ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                    background: formData.paymentMethod === 'blik' ? 'var(--primary-light)' : '#FFFFFF',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="blik" 
                      checked={formData.paymentMethod === 'blik'} 
                      onChange={handleInputChange} 
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <Smartphone size={18} color="var(--primary)" />
                    <span>BLIK (Szybki kod)</span>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    border: formData.paymentMethod === 'cod' ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                    background: formData.paymentMethod === 'cod' ? 'var(--primary-light)' : '#FFFFFF',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="cod" 
                      checked={formData.paymentMethod === 'cod'} 
                      onChange={handleInputChange} 
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <Banknote size={18} color="#0E8578" />
                    <span>Płatność przy odbiorze</span>
                  </label>

                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    border: formData.paymentMethod === 'card' ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                    background: formData.paymentMethod === 'card' ? 'var(--primary-light)' : '#FFFFFF',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="card" 
                      checked={formData.paymentMethod === 'card'} 
                      onChange={handleInputChange} 
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <CreditCard size={18} color="#845EC2" />
                    <span>Karta / Przelew Online</span>
                  </label>

                </div>

                {formData.paymentMethod === 'blik' && (
                  <div style={{ marginTop: '12px', maxWidth: '240px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>Wpisz 6-cyfrowy kod BLIK:</label>
                    <input 
                      type="text" 
                      maxLength="6"
                      placeholder="• • • • • •"
                      className="input-cute"
                      style={{ textAlign: 'center', letterSpacing: '4px', fontWeight: 800, fontSize: '1.1rem' }}
                    />
                  </div>
                )}
              </div>

              {/* Order Summary & Submit Button */}
              <div style={{
                background: 'var(--bg-card-subtle)',
                borderRadius: '18px',
                padding: '20px',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                  <span>Wartość produktów:</span>
                  <span>{finalSubtotal.toFixed(2)} zł</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                  <span>Koszt dostawy:</span>
                  <span>{deliveryFee === 0 ? <b style={{ color: '#0E8578' }}>0.00 zł (Darmowa)</b> : `${deliveryFee.toFixed(2)} zł`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
                  <span>Do zapłaty:</span>
                  <span style={{ color: 'var(--primary)' }}>{grandTotal.toFixed(2)} zł</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: '16px' }}
                >
                  {isSubmitting ? 'Przetwarzanie zamówienia...' : '🐾 Potwierdzam i Zamawiam'}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
