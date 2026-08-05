import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Send,
  Gift
} from 'lucide-react';
import { playPopSound } from '../utils/soundEffects';

export default function PromotionsBanner() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('LAPKI10');
    setCopied(true);
    playPopSound();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email.trim()) {
      playPopSound();
      setNewsletterSubscribed(true);
    }
  };

  const faqs = [
    {
      q: "Jak działa darmowy odbiór w sklepie w Jarosławiu?",
      a: "Wystarczy dodać produkty do koszyka i wybrać 'Odbiór osobisty (0 zł)'. Nasz zespół skompletuje Twoje zamówienie w ciągu 30 minut. Przyjdź do naszego sklepu przy ul. Pruchnickiej 1BB (obok dworca PKP/PKS) i odbierz spakowane zakupy z darmowym smaczkiem dla pupila!"
    },
    {
      q: "Jak zamówić ekspresowy dowóz do domu w Jarosławiu i okolicach?",
      a: "Wybierz opcję 'Dowóz w Jarosławiu' w kasie lub zadzwoń pod numer 515 661 510. Zamówienia złożone do popołudnia dostarczamy jeszcze tego samego dnia prosto pod Twoje drzwi – wnosimy również ciężkie worki 15kg i żwirek!"
    },
    {
      q: "Czy mogę odwiedzić sklep stacjonarny razem z moim psem?",
      a: "Oczywiście! Jesteśmy w 100% pet-friendly. Na każdego czworonożnego gościa czeka miska ze świeżą wodą oraz pyszny poczęstunek zatwierdzony przez Przewodniczącą Sonię."
    },
    {
      q: "Czy pomożecie mi dobrać karmę dla psa z alergią lub wrażliwym żołądkiem?",
      a: "Tak! Posiadamy ogromną wiedzę z zakresu dietetyki zwierzęcej. W ofercie mamy karmy monobiałkowe, hipoalergiczne, bezzbożowe oraz suplementy wspierające florę bakteryjną i stawy."
    }
  ];

  return (
    <section id="promotions" className="section" style={{ background: 'var(--bg-page-alt)' }}>
      <div className="container">
        
        {/* Promo Voucher Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #FF7043 0%, #FF5376 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px 30px',
          color: '#FFFFFF',
          boxShadow: 'var(--shadow-pop)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '60px'
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(6px)',
              padding: '4px 12px',
              borderRadius: 'var(--radius-pill)',
              fontSize: '0.82rem',
              fontWeight: 700,
              marginBottom: '10px'
            }}>
              <Sparkles size={14} />
              <span>Promocja Powitalna</span>
            </div>
            <h3 style={{ fontSize: '1.8rem', color: '#FFFFFF', marginBottom: '8px' }}>
              Zgarnij -10% na pierwsze zamówienie online!
            </h3>
            <p style={{ fontSize: '0.95rem', opacity: 0.95, maxWidth: '540px' }}>
              Użyj kodu rabatowego w koszyku. Dotyczy wszystkich karm, zabawek i przysmaków!
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              background: '#FFFFFF',
              color: 'var(--primary)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '1.4rem',
              letterSpacing: '2px',
              padding: '12px 24px',
              borderRadius: 'var(--radius-pill)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              LAPKI10
            </div>

            <button
              onClick={handleCopyCode}
              className="btn btn-secondary"
              style={{
                background: '#FFFFFF',
                color: 'var(--text-main)',
                padding: '14px 20px',
                borderRadius: 'var(--radius-pill)'
              }}
            >
              {copied ? (
                <>
                  <Check size={18} color="#0E8578" />
                  <span style={{ color: '#0E8578' }}>Skopiowano!</span>
                </>
              ) : (
                <>
                  <Copy size={18} />
                  <span>Kopiuj kod</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          <div className="section-title-wrap" style={{ marginBottom: '36px' }}>
            <div className="section-subtitle">
              <HelpCircle size={18} />
              <span>Pytania & Odpowiedzi</span>
            </div>
            <h2>Często zadawane pytania (FAQ)</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div 
                  key={idx}
                  className="card-cute"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '18px',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      color: 'var(--text-main)',
                      gap: '12px'
                    }}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={20} color="var(--primary)" /> : <ChevronDown size={20} />}
                  </button>

                  {isOpen && (
                    <div style={{
                      padding: '0 24px 20px 24px',
                      fontSize: '0.92rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      borderTop: '1px solid var(--border-light)',
                      paddingTop: '14px'
                    }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
