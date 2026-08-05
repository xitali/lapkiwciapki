import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  ShoppingBag, 
  Check, 
  Heart,
  Dog,
  Cat,
  Rat,
  Footprints
} from 'lucide-react';
import { products } from '../data/products';
import { playPopSound, playPurrSound, playSqueakSound } from '../utils/soundEffects';

export default function PetQuizModal({ isOpen, onClose, onAddToCart }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    species: '',
    age: '',
    need: ''
  });
  const [results, setResults] = useState([]);

  if (!isOpen) return null;

  const handleSelectSpecies = (sp) => {
    playPopSound();
    setAnswers(prev => ({ ...prev, species: sp }));
    setStep(2);
  };

  const handleSelectAge = (ag) => {
    playPopSound();
    setAnswers(prev => ({ ...prev, age: ag }));
    setStep(3);
  };

  const handleSelectNeed = (nd) => {
    playPurrSound();
    const finalAnswers = { ...answers, need: nd };
    setAnswers(finalAnswers);

    // Calculate best matching recommendations
    let matching = [];
    if (finalAnswers.species === 'pies') {
      matching = products.filter(p => p.category === 'dogs');
      if (nd === 'alergik') {
        matching = matching.filter(p => p.tags.some(t => t.toLowerCase().includes('bez zbóż') || t.toLowerCase().includes('hipoalergiczna')));
      } else if (nd === 'siersc') {
        matching = matching.filter(p => p.tags.some(t => t.toLowerCase().includes('omega') || t.name.toLowerCase().includes('olej')));
      }
    } else if (finalAnswers.species === 'kot') {
      matching = products.filter(p => p.category === 'cats');
      if (nd === 'niejadek') {
        matching = matching.filter(p => p.tags.some(t => t.toLowerCase().includes('sosie') || t.name.toLowerCase().includes('ragout')));
      }
    } else if (finalAnswers.species === 'gryzon') {
      matching = products.filter(p => p.category === 'rodents');
    } else {
      matching = products.filter(p => p.category === 'horses');
    }

    if (matching.length === 0) {
      matching = products.slice(0, 3);
    } else {
      matching = matching.slice(0, 3);
    }

    setResults(matching);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({ species: '', age: '', need: '' });
    setResults([]);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px', padding: '0', overflow: 'hidden' }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          background: 'linear-gradient(135deg, #FFEBF0 0%, #FFF5F0 100%)',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              background: 'var(--accent-pink)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>
                Quiz: Dobierz Idealną Karmę 🐾
              </h3>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Inteligentny doradca żywieniowy Zarządu Łapki w Ciapki
              </div>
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

        {/* Quiz Steps */}
        <div style={{ padding: '28px 24px', maxHeight: '75vh', overflowY: 'auto' }}>
          
          {step === 1 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span className="badge badge-cute" style={{ marginBottom: '8px' }}>Krok 1 z 3</span>
                <h2 style={{ fontSize: '1.45rem', marginTop: '6px' }}>Kto jest Twoim wspaniałym pupilem?</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Wybierz zwierzaka, dla którego szukamy smakołyków:</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <button
                  onClick={() => handleSelectSpecies('pies')}
                  className="card-cute"
                  style={{ padding: '24px 16px', textAlign: 'center', background: '#FFFFFF' }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🐕</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem' }}>Piesek</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Szczeniak, dorosły, senior</div>
                </button>

                <button
                  onClick={() => handleSelectSpecies('kot')}
                  className="card-cute"
                  style={{ padding: '24px 16px', textAlign: 'center', background: '#FFFFFF' }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🐱</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem' }}>Kotek</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Kociak, kanapowiec, wychodzący</div>
                </button>

                <button
                  onClick={() => handleSelectSpecies('gryzon')}
                  className="card-cute"
                  style={{ padding: '24px 16px', textAlign: 'center', background: '#FFFFFF' }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🐹</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem' }}>Gryzoń / Królik</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Chomik, królik, świnka</div>
                </button>

                <button
                  onClick={() => handleSelectSpecies('kon')}
                  className="card-cute"
                  style={{ padding: '24px 16px', textAlign: 'center', background: '#FFFFFF' }}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🐴</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem' }}>Koń / Kucyk</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Przysmaki, lizawki, zioła</div>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span className="badge badge-cute" style={{ marginBottom: '8px' }}>Krok 2 z 3</span>
                <h2 style={{ fontSize: '1.45rem', marginTop: '6px' }}>W jakim wieku jest pupil?</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Wiek determinuje zapotrzebowanie na białko i minerały:</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  onClick={() => handleSelectAge('junior')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '16px 20px', borderRadius: '16px' }}
                >
                  <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>🍼</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Junior / Młodziak (do 12 miesięcy)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wsparcie szybkiego wzrostu i kośćca</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectAge('adult')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '16px 20px', borderRadius: '16px' }}
                >
                  <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>⚡</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Dorosły (1 - 7 lat)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Optymalna energia, kondycja i lśniąca sierść</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectAge('senior')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '16px 20px', borderRadius: '16px' }}
                >
                  <span style={{ fontSize: '1.5rem', marginRight: '10px' }}>🧓</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Senior (7+ lat)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wsparcie stawów, serduszka i lekkostrawna dieta</div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span className="badge badge-cute" style={{ marginBottom: '8px' }}>Krok 3 z 3</span>
                <h2 style={{ fontSize: '1.45rem', marginTop: '6px' }}>Jakie ma specjalne wymagania?</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Nasz Zarząd dobierze karmę spełniającą te kryteria:</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                <button
                  onClick={() => handleSelectNeed('alergik')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '14px 18px', borderRadius: '14px' }}
                >
                  <span style={{ fontSize: '1.4rem', marginRight: '10px' }}>🌿</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Alergik / Bez zbóż (Monobiałkowa)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wrażliwy żołądek, drapanie się</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectNeed('siersc')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '14px 18px', borderRadius: '14px' }}
                >
                  <span style={{ fontSize: '1.4rem', marginRight: '10px' }}>✨</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Piękna sierść & Zdrowa skóra (Omega-3)</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Redukcja linienia, miękki włos</div>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectNeed('niejadek')}
                  className="btn btn-secondary"
                  style={{ justifyContent: 'flex-start', padding: '14px 18px', borderRadius: '14px' }}
                >
                  <span style={{ fontSize: '1.4rem', marginRight: '10px' }}>🍖</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 700 }}>Wyjątkowy smakosz / Niejadek</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wysoka zawartość świeżego mięsa</div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '6px' }}>🎉🐾</div>
                <h2 style={{ fontSize: '1.4rem', color: 'var(--text-main)' }}>
                  Zarząd wytypował idealne produkty!
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Dopasowane na podstawie Twoich odpowiedzi:
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {results.map((prod) => (
                  <div
                    key={prod.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      background: '#FFFFFF',
                      borderRadius: '16px',
                      border: '1.5px solid var(--primary-light)',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      style={{ width: '65px', height: '65px', borderRadius: '12px', objectFit: 'cover' }}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>
                        {prod.brand}
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.2 }}>
                        {prod.name}
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--primary)', marginTop: '4px' }}>
                        {prod.price.toFixed(2)} zł
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onAddToCart({ ...prod, selectedSize: prod.unit });
                        onClose();
                      }}
                      className="btn btn-primary btn-sm"
                      style={{ padding: '8px 14px' }}
                    >
                      <ShoppingBag size={15} />
                      <span>Kupuję</span>
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                <button
                  onClick={handleReset}
                  className="btn btn-secondary btn-sm"
                >
                  <RotateCcw size={15} />
                  <span>Rozwiąż quiz ponownie</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
