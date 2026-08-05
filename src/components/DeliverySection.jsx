import React from 'react';
import { 
  Truck, 
  Store, 
  Package, 
  Clock, 
  CheckCircle, 
  Phone, 
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function DeliverySection({ onOrderClick }) {
  return (
    <section id="delivery" className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Truck size={18} />
            <span>Wygodne metody realizacji</span>
          </div>
          <h2>Dostawa do domu & Odbiór w sklepie w Jarosławiu</h2>
          <p className="section-desc">
            Nie musisz dźwigać ciężkich 15-kilogramowych worków z karmą czy wielkich drapaków. Zadbamy o to, by zakupy trafiły prosto pod Twoje drzwi!
          </p>
        </div>

        {/* 3 Main Delivery Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '50px'
        }}>
          
          {/* Option 1: Pickup */}
          <div className="card-cute" style={{ padding: '30px 24px', background: 'var(--primary-subtle)', borderColor: 'var(--primary-light)' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'var(--primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              boxShadow: '0 6px 16px rgba(255, 112, 67, 0.3)'
            }}>
              <Store size={26} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="badge badge-eco" style={{ fontSize: '0.85rem' }}>Zawsze 0 zł</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Gotowe w 30 minut</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
              Odbiór osobisty w sklepie
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Wpadnij do naszego sklepu stacjonarnego w Jarosławiu przy <b>ul. Pruchnickiej 1BB</b> (tuż obok dworca PKP/PKS). Twoje zamówienie będzie spakowane i gotowe do odbioru z miłym prezentem dla pupila!
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '24px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--primary)" />
                <span>Zero kosztów dostawy</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--primary)" />
                <span>Wygodny parking pod samym sklepem</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--primary)" />
                <span>Pupile zawsze mile widziani!</span>
              </li>
            </ul>
          </div>

          {/* Option 2: Local Delivery */}
          <div className="card-cute" style={{ padding: '30px 24px', background: 'var(--accent-mint-light)', borderColor: '#B3EFE9' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'var(--accent-mint)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              boxShadow: '0 6px 16px rgba(46, 196, 182, 0.3)'
            }}>
              <Truck size={26} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="badge badge-eco" style={{ fontSize: '0.85rem' }}>Darmowa od 120 zł</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Tego samego dnia</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
              Ekspresowy dowóz w Jarosławiu
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Dostarczamy zamówienia na terenie Jarosławia i okolicznych miejscowości. Przywieziemy i wniesiemy nawet najcięższe worki żwirku, karmy i duże drapaki pod same drzwi.
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '24px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="#0E8578" />
                <span>Dostawa tego samego popołudnia</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="#0E8578" />
                <span>Wniesienie pod drzwi mieszkania</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="#0E8578" />
                <span>Płatność gotówką, BLIK lub kartą</span>
              </li>
            </ul>
          </div>

          {/* Option 3: Paczkomat & Courier */}
          <div className="card-cute" style={{ padding: '30px 24px', background: 'var(--accent-purple-light)', borderColor: '#DDD1FF' }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'var(--accent-purple)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              boxShadow: '0 6px 16px rgba(132, 94, 194, 0.3)'
            }}>
              <Package size={26} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="badge badge-gold" style={{ fontSize: '0.85rem' }}>Darmowa od 150 zł</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>1-2 dni</span>
            </div>

            <h3 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>
              Paczkomaty InPost & Kurier
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Mieszkasz dalej? Żaden problem! Wysyłamy bezpiecznie spakowane paczki do dowolnego Paczkomatu InPost lub kurierem pod wskazany adres w całej Polsce.
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '24px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--accent-purple)" />
                <span>Paczkomaty InPost 24/7 (12.99 zł)</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--accent-purple)" />
                <span>Kurier DPD (14.99 zł)</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={16} color="var(--accent-purple)" />
                <span>Ekologiczne, bezpieczne pakowanie</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Quick Order by Phone Box */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF5F0 0%, #FFFFFF 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '30px 40px',
          border: '2px dashed var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Phone size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '4px' }}>
                Wolisz zamówić telefonicznie?
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Zadzwoń do nas bezpośrednio – przyjmiemy zamówienie i doradzimy w doborze karmy!
              </p>
            </div>
          </div>

          <a 
            href="tel:515661510"
            className="btn btn-primary btn-lg"
            style={{ textDecoration: 'none' }}
          >
            <Phone size={20} />
            <span>Zadzwoń: 515 661 510</span>
          </a>
        </div>

      </div>
    </section>
  );
}
