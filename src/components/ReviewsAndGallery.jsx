import React from 'react';
import { 
  Star, 
  Heart, 
  MessageCircle, 
  ExternalLink, 
  CheckCircle2,
  Share2
} from 'lucide-react';
import { storeInfo } from '../data/storeInfo';

export default function ReviewsAndGallery() {
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80",
      caption: "Zadowolony klient z nową zabawką 🐕"
    },
    {
      url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
      caption: "Kocia degustacja karmy bezzbożowej 🐾"
    },
    {
      url: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=600&q=80",
      caption: "Leon testuje nowe szelki Adventure ⚡"
    },
    {
      url: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80",
      caption: "Świeże pachnące siano z ziołami 🌾"
    }
  ];

  return (
    <section id="reviews" className="section" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Star size={18} fill="#FFB300" stroke="#FFB300" />
            <span>Opinie & Społeczność</span>
          </div>
          <h2>Pokochały nas setki zwierzaków i opiekunów w Jarosławiu!</h2>
          <p className="section-desc">
            Średnia ocen <b>5.0 / 5.0 w Google Maps</b>. Zobacz, co mówią o nas nasi klienci i dołącz do naszej społeczności w mediach społecznościowych!
          </p>
        </div>

        {/* Top Google Rating Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '40px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #FFF8E1 0%, #FFF3D6 100%)',
            border: '1.5px solid #FFE082',
            padding: '10px 24px',
            borderRadius: 'var(--radius-pill)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', gap: '3px' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#FFB300" stroke="#FFB300" />
              ))}
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem', color: '#B27B00' }}>
              5.0 / 5.0 na podstawie recenzji Google
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '60px'
        }}>
          {storeInfo.googleReviews.map(rev => (
            <div 
              key={rev.id}
              className="card-cute"
              style={{
                padding: '24px',
                background: 'var(--bg-card-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: '#FFFFFF',
                      boxShadow: 'var(--shadow-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px'
                    }}>
                      {rev.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                        {rev.author}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {rev.pet}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#FFB300" stroke="#FFB300" />
                    ))}
                  </div>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55, fontStyle: 'italic' }}>
                  „{rev.text}”
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '16px', borderTop: '1px solid var(--border-light)', paddingTop: '10px' }}>
                <CheckCircle2 size={14} color="#0E8578" />
                <span>Zweryfikowana opinia z Google Maps • {rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Social Media & Pet Gallery Showcase */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF5F0 0%, #FFFDF9 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px 30px',
          border: '2px dashed var(--primary-light)'
        }}>
          
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 32px auto' }}>
            <span className="badge badge-cute" style={{ marginBottom: '8px' }}>Bądźmy w kontakcie!</span>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>
              Śledź przygody Zarządu w Social Mediach 📸
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Codzienne relacje z testowania smaczków, konkursy i nowe dostawy w Jarosławiu!
            </p>
          </div>

          {/* Social Media Channel Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '36px'
          }}>
            
            {/* Facebook */}
            <a 
              href={storeInfo.socialMedia.facebook}
              target="_blank"
              rel="noreferrer"
              className="card-cute"
              style={{
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                background: '#FFFFFF'
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: '#1877F2',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 800
              }}>
                f
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Facebook</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>@lapkiwciapki</div>
              </div>
            </a>

            {/* Instagram */}
            <a 
              href={storeInfo.socialMedia.instagram}
              target="_blank"
              rel="noreferrer"
              className="card-cute"
              style={{
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                background: '#FFFFFF'
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px'
              }}>
                📷
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Instagram</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>@lapkiwciapki.jaroslaw</div>
              </div>
            </a>

            {/* TikTok */}
            <a 
              href={storeInfo.socialMedia.tiktok}
              target="_blank"
              rel="noreferrer"
              className="card-cute"
              style={{
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                background: '#FFFFFF'
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: '#000000',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px'
              }}>
                🎵
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>TikTok</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>@lapkiwciapki</div>
              </div>
            </a>

          </div>

          {/* Photo Gallery Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            {galleryImages.map((img, i) => (
              <div 
                key={i}
                style={{
                  position: 'relative',
                  height: '180px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <img 
                  src={img.url} 
                  alt={img.caption}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '8px 12px',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                  color: '#FFFFFF',
                  fontSize: '0.78rem',
                  fontWeight: 600
                }}>
                  {img.caption}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
