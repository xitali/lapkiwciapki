import React from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  ExternalLink, 
  Car, 
  Check, 
  Building2,
  CalendarCheck
} from 'lucide-react';
import { storeInfo } from '../data/storeInfo';
import { getStoreStatus } from '../utils/storeStatus';

export default function LocationAndHours() {
  const status = getStoreStatus();

  return (
    <section id="location" className="section" style={{ background: 'var(--bg-page)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <MapPin size={18} />
            <span>Sklep Stacjonarny</span>
          </div>
          <h2>Godziny Otwarcia & Dojazd do Sklepu</h2>
          <p className="section-desc">
            Odwiedź nas osobiście w Jarosławiu – łatwy dojazd z każdego punktu miasta, darmowy parking i mnóstwo smaczków dla Twojego pupila!
          </p>
        </div>

        {/* Content Layout Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Hours & Contact Details */}
          <div className="card-cute" style={{ padding: '32px', background: '#FFFFFF' }}>
            
            {/* Live Status Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '20px',
              borderBottom: '1px solid var(--border-light)',
              marginBottom: '24px'
            }}>
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Status sklepu:</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', marginTop: '2px' }}>
                  {status.statusText}
                </div>
              </div>

              <div className={`live-status-pill ${status.isOpen ? 'live-status-open' : 'live-status-closed'}`}>
                <div className="dot"></div>
                <span>{status.badgeText}</span>
              </div>
            </div>

            {/* Opening Hours Schedule Table */}
            <div style={{ marginBottom: '28px' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={18} color="var(--primary)" />
                <span>Godziny otwarcia sklepu:</span>
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {storeInfo.openingHours.map((item, idx) => (
                  <div 
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      background: item.isWorkday ? 'var(--bg-page)' : 'transparent',
                      fontSize: '0.9rem'
                    }}
                  >
                    <span style={{ fontWeight: item.isWorkday ? 700 : 500, color: 'var(--text-main)' }}>
                      {item.day}
                    </span>
                    <span style={{ fontWeight: 700, color: item.hours === 'Zamknięte' ? 'var(--text-muted)' : 'var(--primary)' }}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Landmark */}
            <div style={{
              background: 'var(--primary-subtle)',
              border: '1.5px solid var(--primary-light)',
              borderRadius: '18px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <MapPin size={22} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '4px' }}>
                    {storeInfo.address.full}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    📍 <b>Lokalizacja:</b> {storeInfo.address.landmark}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a 
                href={`tel:${storeInfo.phone}`}
                className="btn btn-secondary"
                style={{ flexGrow: 1 }}
              >
                <Phone size={18} color="var(--primary)" />
                <span>Zadzwoń: {storeInfo.phoneFormatted}</span>
              </a>

              <a 
                href={storeInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ flexGrow: 1 }}
              >
                <Navigation size={18} />
                <span>Nawiguj w Google Maps</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Map Widget & Store Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Google Map Card */}
            <div className="card-cute" style={{ overflow: 'hidden', padding: '0', background: '#FFFFFF' }}>
              
              {/* Map Embed Frame */}
              <div style={{ position: 'relative', width: '100%', height: '320px', background: '#E8DFD4' }}>
                <iframe
                  title="Mapa dojazdu do Łapki w Ciapki w Jarosławiu"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight="0"
                  marginWidth="0"
                  src={`https://maps.google.com/maps?q=${storeInfo.coordinates.lat},${storeInfo.coordinates.lng}&hl=pl&z=17&output=embed`}
                  style={{ border: 0 }}
                />
                
                {/* Floating Map Pin Overlay */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(6px)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-main)'
                }}>
                  <span>🐾</span>
                  <span>Łapki w Ciapki • Jarosław</span>
                </div>
              </div>

              {/* Map Card Footer */}
              <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Darmowy parking pod sklepem</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Wygodne pakowanie ciężkich zakupów do bagażnika!</div>
                </div>

                <a 
                  href={storeInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <ExternalLink size={15} />
                  <span>Otwórz w aplikacji</span>
                </a>
              </div>

            </div>

            {/* Store Perks Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '14px'
            }}>
              
              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{ fontSize: '1.8rem' }}>🐕❤️</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Pet Friendly</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Wejdź ze swoim psem!</div>
                </div>
              </div>

              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{ fontSize: '1.8rem' }}>💳✨</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Płatności</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Karta, BLIK, Gotówka</div>
                </div>
              </div>

              <div style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{ fontSize: '1.8rem' }}>🎓🐾</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Fachowe Doradztwo</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pomożemy dobrać karmę</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
