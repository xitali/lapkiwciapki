import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Truck, 
  Store, 
  ShieldCheck, 
  Heart, 
  Star,
  ArrowRight,
  PawPrint
} from 'lucide-react';
import { playSqueakSound, playPopSound } from '../utils/soundEffects';

export default function HeroBanner({ onExploreClick, onOpenQuiz, onMeetTeamClick }) {
  return (
    <section id="hero" style={{
      position: 'relative',
      padding: '60px 0 80px 0',
      overflow: 'hidden'
    }}>
      {/* Decorative floating cute bubbles */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '4%',
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 237, 230, 0.8) 0%, rgba(255, 237, 230, 0) 70%)',
        filter: 'blur(20px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '160px',
        height: '160px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 248, 225, 0.9) 0%, rgba(255, 248, 225, 0) 70%)',
        filter: 'blur(25px)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Copy & Actions */}
          <div>
            
            {/* Top Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#FFFFFF',
              border: '1.5px solid #FFE4D6',
              padding: '6px 16px',
              borderRadius: 'var(--radius-pill)',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '20px'
            }}>
              <span style={{ fontSize: '1.1rem' }}>🐾</span>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--primary)', fontSize: '0.92rem' }}>
                Sklep Zoologiczny Jarosław • ul. Pruchnicka 1BB
              </span>
            </div>

            {/* Main Headline */}
            <h1 style={{ marginBottom: '20px', color: 'var(--text-main)' }}>
              Najsłodszy sklep zoologiczny w mieście, testowany przez <span style={{ 
                background: 'linear-gradient(135deg, #FF7043 0%, #FF5376 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>Zwierzęcy Zarząd!</span> 🐾
            </h1>

            {/* Subtitle */}
            <p style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              marginBottom: '32px',
              lineHeight: 1.6
            }}>
              Zdrowe, naturalne karmy, pachnące smaczki i akcesoria dla psów, kotów, koni i gryzoni. 
              <b> Odbierz za darmo w sklepie</b> lub skorzystaj z <b>ekspresowej dostawy pod drzwi</b> w Jarosławiu i okolicach!
            </p>

            {/* CTA Action Buttons */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              marginBottom: '36px'
            }}>
              <button 
                onClick={() => { playPopSound(); onExploreClick(); }}
                className="btn btn-primary btn-lg"
              >
                <ShoppingBag size={20} />
                <span>Przeglądaj Sklep</span>
              </button>

              <button 
                onClick={() => { playPopSound(); onOpenQuiz(); }}
                className="btn btn-pink btn-lg"
              >
                <Sparkles size={20} />
                <span>Quiz: Dobierz Karmę ✨</span>
              </button>

              <button 
                onClick={() => { playSqueakSound(); onMeetTeamClick(); }}
                className="btn btn-secondary"
                style={{ padding: '14px 22px' }}
              >
                <span>Poznaj Zarząd 🐕</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px dashed var(--border-light)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ 
                  background: 'var(--secondary-light)', 
                  color: '#D48800', 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px'
                }}>
                  ⭐
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>5.0 / 5.0</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Opinie Google Maps</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ 
                  background: 'var(--accent-mint-light)', 
                  color: '#0E8578', 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Store size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Odbiór 0 zł</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>W sklepie w 30 min</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ 
                  background: 'var(--primary-light)', 
                  color: 'var(--primary)', 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Truck size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Dowóz w Jarosławiu</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nawet tego samego dnia</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual & Interactive Cute Pets Card */}
          <div style={{ position: 'relative' }}>
            
            {/* Main Visual Box */}
            <div style={{
              background: '#FFFFFF',
              borderRadius: 'var(--radius-xl)',
              padding: '24px',
              boxShadow: 'var(--shadow-lg)',
              border: '2px solid var(--primary-light)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              
              {/* Pet Showcase Image Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '14px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                marginBottom: '18px'
              }}>
                <div style={{ position: 'relative', height: '240px' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=600&q=80" 
                    alt="Sonia - Przewodnicząca Beagle" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(6px)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-main)'
                  }}>
                    🐕 Sonia (Przewodnicząca)
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '14px', height: '240px' }}>
                  <div style={{ position: 'relative' }}>
                    <img 
                      src="https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=600&q=80" 
                      alt="Inspektor Rysiek" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '8px',
                      background: 'rgba(255, 255, 255, 0.92)',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}>
                      🐹 Rysiek (Nocna zmiana)
                    </div>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <img 
                      src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80" 
                      alt="Kocie przysmaki" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '8px',
                      background: 'rgba(255, 255, 255, 0.92)',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.72rem',
                      fontWeight: 700
                    }}>
                      🐱 Kocia Rada
                    </div>
                  </div>
                </div>
              </div>

              {/* Speech bubble from the pets */}
              <div style={{
                background: 'var(--primary-subtle)',
                border: '1.5px solid var(--primary-light)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px'
              }}>
                <div style={{ fontSize: '2rem', flexShrink: 0 }}>🐾</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.45 }}>
                  <b style={{ color: 'var(--primary)' }}>Wiadomość od Zarządu:</b> „W naszym sklepie każde zwierzak jest mile widziany! Odwiedź nas z pupilem po darmowy przysmaczek!”
                </div>
              </div>

            </div>

            {/* Floating Cute Sticker 1 */}
            <div 
              onClick={playSqueakSound}
              className="animate-float"
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                background: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 16px',
                boxShadow: 'var(--shadow-md)',
                border: '2px solid #FF5376',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '0.85rem',
                color: '#FF5376',
                cursor: 'pointer',
                userSelect: 'none'
              }}
              title="Kliknij, aby pisnąć zabawką!"
            >
              <span>🦆 Piszczałka Soni!</span>
              <span style={{ fontSize: '0.75rem', background: '#FFEBF0', padding: '2px 6px', borderRadius: '10px' }}>PISK!</span>
            </div>

            {/* Floating Cute Sticker 2 */}
            <div 
              className="animate-float"
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-15px',
                background: '#FFFFFF',
                borderRadius: 'var(--radius-pill)',
                padding: '10px 18px',
                boxShadow: 'var(--shadow-md)',
                border: '2px solid var(--accent-mint)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '0.88rem',
                color: '#0E8578',
                animationDelay: '1.5s'
              }}
            >
              <span>🚚 Dostawa dzisiaj pod drzwi!</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
