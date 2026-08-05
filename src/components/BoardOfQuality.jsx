import React, { useState } from 'react';
import { 
  Award, 
  Heart, 
  Sparkles, 
  Volume2, 
  CheckCircle2, 
  Star 
} from 'lucide-react';
import { boardMembers } from '../data/teamData';
import { playPopSound, playSqueakSound, playPurrSound } from '../utils/soundEffects';

export default function BoardOfQuality() {
  const [petClicks, setPetClicks] = useState({});

  const handlePetAction = (member) => {
    setPetClicks(prev => ({
      ...prev,
      [member.id]: (prev[member.id] || 0) + 1
    }));

    if (member.id === 'sonia') {
      playSqueakSound();
    } else if (member.id === 'rysiek') {
      playPopSound();
    } else {
      playPurrSound();
    }
  };

  return (
    <section id="team" className="section" style={{ background: 'linear-gradient(180deg, var(--bg-page) 0%, #FFF8F2 100%)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-title-wrap">
          <div className="section-subtitle">
            <Award size={18} />
            <span>Nasz Oficjalny Zespół</span>
          </div>
          <h2>Zarząd ds. Testów i Jakości 🐾</h2>
          <p className="section-desc">
            Poznaj naszą zwierzęcą rodzinkę! Żaden produkt nie trafia na sklepowe półki bez ich osobistego, surowego testu smaku, wytrzymałości i miękkości.
          </p>
        </div>

        {/* Board Members Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px'
        }}>
          {boardMembers.map(member => {
            const petCount = petClicks[member.id] || 0;

            return (
              <div 
                key={member.id}
                className="card-cute"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden'
                }}
              >
                {/* Photo & Badge */}
                <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  
                  {/* Floating Role Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    background: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(6px)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    color: 'var(--primary)',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {member.badge}
                  </div>

                  {/* Species Icon Badge */}
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    boxShadow: 'var(--shadow-md)'
                  }}>
                    {member.avatarIcon}
                  </div>
                </div>

                {/* Card Content Body */}
                <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  
                  <div>
                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)' }}>
                        {member.name}
                      </h3>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {member.species}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '12px' }}>
                      {member.role}
                    </div>

                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                      {member.bio}
                    </p>

                    {/* Pet Quote */}
                    <div style={{
                      background: 'var(--bg-card-subtle)',
                      borderLeft: '3px solid var(--accent-pink)',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontStyle: 'italic',
                      color: 'var(--text-main)',
                      marginBottom: '16px'
                    }}>
                      {member.quote}
                    </div>

                    {/* Stats */}
                    <div style={{ marginBottom: '18px' }}>
                      {Object.entries(member.stats).map(([statName, val]) => (
                        <div key={statName} style={{ marginBottom: '8px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 600, marginBottom: '3px' }}>
                            <span>{statName}</span>
                            <span style={{ color: 'var(--primary)' }}>{val}%</span>
                          </div>
                          <div style={{ height: '6px', background: '#F0E7DC', borderRadius: '10px', overflow: 'hidden' }}>
                            <div style={{ width: `${val}%`, height: '100%', background: 'linear-gradient(90deg, #FFB300, #FF7043)', borderRadius: '10px' }}></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                      <b>Ulubiony przysmak:</b> {member.favoriteSnack}
                    </div>
                  </div>

                  {/* Interactive Button */}
                  <div style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <button
                      onClick={() => handlePetAction(member)}
                      className="btn btn-secondary btn-sm"
                      style={{ borderRadius: 'var(--radius-pill)', gap: '6px' }}
                    >
                      <Heart size={15} color="#FF5376" fill={petCount > 0 ? "#FF5376" : "none"} />
                      <span>Pogłaszcz ({petCount})</span>
                    </button>

                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      ✅ Atest 100% jakości
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
