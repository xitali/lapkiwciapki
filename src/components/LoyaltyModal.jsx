import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Gift, 
  Award, 
  History, 
  Smartphone, 
  CheckCircle2, 
  ChevronRight, 
  Heart, 
  ShoppingBag,
  Copy,
  Check,
  Zap,
  Info
} from 'lucide-react';
import QrCodeCard from './QrCodeCard';
import { api } from '../services/api';
import { playPopSound, playSuccessSound } from '../utils/soundEffects';
import confetti from 'canvas-confetti';

export default function LoyaltyModal({ isOpen, onClose, currentUserCard, onUpdateUserCard }) {
  const [activeTab, setActiveTab] = useState('card'); // 'card' | 'rewards' | 'history' | 'register'
  const [loading, setLoading] = useState(false);
  const [rewards, setRewards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(currentUserCard || null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Form State for new registration or login
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    petName: '',
    petSpecies: 'Pies'
  });

  useEffect(() => {
    if (currentUserCard) {
      setUser(currentUserCard);
    }
  }, [currentUserCard]);

  // Load rewards and user data when modal opens
  useEffect(() => {
    if (!isOpen) return;

    // Load rewards
    api.getLoyaltyRewards().then(data => {
      setRewards(data);
    }).catch(err => console.error(err));

    // If local user exists, refresh their balance from backend
    const savedCardCode = currentUserCard?.card_code || user?.card_code || localStorage.getItem('lapki_loyalty_card_code');
    if (savedCardCode) {
      setLoading(true);
      api.getLoyaltyCard(savedCardCode)
        .then(res => {
          setUser(res.user);
          setTransactions(res.transactions || []);
          if (onUpdateUserCard) onUpdateUserCard(res.user);
        })
        .catch(err => {
          console.warn('Could not refresh card:', err);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, currentUserCard]);


  if (!isOpen) return null;

  const handleRegisterOrLogin = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatusMessage({ type: 'error', text: 'Wpisz imię oraz numer telefonu!' });
      return;
    }

    setLoading(true);
    setStatusMessage(null);
    try {
      const res = await api.getOrCreateLoyaltyCard(formData);
      setUser(res.user);
      setTransactions(res.transactions || []);
      localStorage.setItem('lapki_loyalty_card_code', res.user.card_code);
      if (onUpdateUserCard) onUpdateUserCard(res.user);

      playSuccessSound();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });

      if (res.isNew) {
        setStatusMessage({ type: 'success', text: `Witaj w Klubie! Otrzymujesz +20 pkt na start! 🐾` });
      } else {
        setStatusMessage({ type: 'success', text: `Zalogowano pomyślnie! Twoje saldo to ${res.user.points} pkt.` });
      }
      setActiveTab('card');
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message || 'Wystąpił błąd podczas logowania' });
    } finally {
      setLoading(false);
    }
  };

  const handleRedeemReward = async (reward) => {
    if (!user) {
      setActiveTab('register');
      return;
    }

    if (user.points < reward.points_cost) {
      setStatusMessage({ type: 'error', text: `Brakuje Ci ${reward.points_cost - user.points} pkt do tej nagrody.` });
      return;
    }

    if (!confirm(`Czy na pewno chcesz wymienić ${reward.points_cost} pkt na nagrodę: "${reward.title}"?`)) {
      return;
    }

    setLoading(true);
    try {
      const res = await api.redeemLoyaltyReward(user.card_code, reward.id);
      playSuccessSound();
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.5 }
      });

      setUser(prev => ({ ...prev, points: res.newPoints }));
      if (onUpdateUserCard) onUpdateUserCard({ ...user, points: res.newPoints });

      // Refresh transactions
      const cardRes = await api.getLoyaltyCard(user.card_code);
      setTransactions(cardRes.transactions || []);

      setStatusMessage({ 
        type: 'success', 
        text: `Sukces! Odebrano nagrodę "${reward.title}". Pokaż ten ekran lub podaj kod przy kasie w Jarosławiu!` 
      });
      setActiveTab('card');
    } catch (err) {
      setStatusMessage({ type: 'error', text: err.message || 'Błąd odbierania nagrody' });
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCardCode = () => {
    if (!user?.card_code) return;
    navigator.clipboard.writeText(user.card_code);
    setCopiedCode(true);
    playPopSound();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const calculateProgress = (points = 0) => {
    if (points >= 300) return 100;
    if (points >= 100) return Math.min(100, Math.round(((points - 100) / 200) * 100));
    return Math.min(100, Math.round((points / 100) * 100));
  };

  const getNextTierInfo = (points = 0) => {
    if (points >= 300) return { title: 'Maksymalny Poziom', needed: 0, next: 'Złota Łapka Zarządu 👑' };
    if (points >= 100) return { title: 'Do Złotej Łapki', needed: 300 - points, next: 'Złota Łapka Zarządu 👑' };
    return { title: 'Do Konesera Smaczków', needed: 100 - points, next: 'Koneser Smaczków 🐾' };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-orange-100 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-amber-500 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition"
          >
            <X size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner border border-white/20">
              🐾
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-200">
                Program Lojalnościowy • Jarosław
              </span>
              <h2 className="text-2xl font-black leading-tight">
                Klub Przyjaciół Łapek
              </h2>
            </div>
          </div>

          {/* Quick Sub-Navigation */}
          <div className="flex gap-2 mt-4 pt-3 border-t border-white/20 overflow-x-auto pb-1 text-xs font-bold">
            <button
              onClick={() => { setActiveTab('card'); playPopSound(); }}
              className={`px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'card' ? 'bg-white text-orange-600 shadow font-black' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Smartphone size={14} /> Moja Karta & QR
            </button>
            <button
              onClick={() => { setActiveTab('rewards'); playPopSound(); }}
              className={`px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'rewards' ? 'bg-white text-orange-600 shadow font-black' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Gift size={14} /> Nagrody & Zniżki
            </button>
            <button
              onClick={() => { setActiveTab('history'); playPopSound(); }}
              className={`px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'history' ? 'bg-white text-orange-600 shadow font-black' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <History size={14} /> Historia ({transactions.length})
            </button>
            {!user && (
              <button
                onClick={() => { setActiveTab('register'); playPopSound(); }}
                className={`px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'register' ? 'bg-white text-orange-600 shadow font-black' : 'bg-amber-300 text-slate-900 font-black'
                }`}
              >
                <Sparkles size={14} /> Załóż Kartę (+20 pkt)
              </button>
            )}
          </div>
        </div>

        {/* Status Message Notification */}
        {statusMessage && (
          <div className={`p-3 text-xs font-bold text-center flex items-center justify-center gap-2 ${
            statusMessage.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
          }`}>
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* 1. DIGITAL LOYALTY CARD TAB */}
          {activeTab === 'card' && (
            <div className="space-y-6">
              {user ? (
                <>
                  {/* Virtual Membership Card Visual */}
                  <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-950 text-white rounded-3xl p-6 shadow-xl border-2 border-orange-500/40 relative overflow-hidden">
                    <div className="absolute -right-8 -bottom-8 opacity-10 text-9xl font-black select-none pointer-events-none">
                      🐾
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-orange-500/30 border border-orange-400/40 text-orange-300 px-2.5 py-0.5 rounded-full font-bold">
                            {user.tier || 'Klubowicz'}
                          </span>
                        </div>
                        <h3 className="text-xl font-black mt-2 text-white">{user.name}</h3>
                        <p className="text-xs text-orange-200/80">
                          Pupil: <strong>{user.pet_name}</strong> ({user.pet_species || 'Zwierzak'})
                        </p>
                      </div>

                      {/* Points Big Badge */}
                      <div className="text-right bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
                        <span className="text-[10px] text-orange-200 uppercase font-black tracking-wider block">
                          Twoje Punkty
                        </span>
                        <div className="text-2xl font-black text-amber-400 flex items-center justify-end gap-1">
                          <span>{user.points}</span>
                          <span className="text-xs text-white">pkt</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress to next tier */}
                    <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-slate-300">
                        <span>Postęp poziomu</span>
                        <span>{getNextTierInfo(user.points).needed > 0 ? `Jeszcze ${getNextTierInfo(user.points).needed} pkt do ${getNextTierInfo(user.points).next}` : 'Maksymalny status! 👑'}</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-400 to-amber-300 rounded-full transition-all duration-500"
                          style={{ width: `${calculateProgress(user.points)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Scannable QR Code Section */}
                  <div className="bg-orange-50/80 border border-orange-200/80 rounded-3xl p-5 text-center space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-800 uppercase tracking-wide">
                      <Zap size={14} className="text-orange-500 fill-orange-500" />
                      Pokaż ten kod QR przy kasie w Jarosławiu
                    </div>

                    <div className="flex justify-center">
                      <QrCodeCard value={user.card_code} size={180} />
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs text-slate-500">Numer karty:</span>
                      <button
                        onClick={handleCopyCardCode}
                        className="font-mono text-xs font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-orange-50 text-slate-800 flex items-center gap-1.5 transition"
                      >
                        {copiedCode ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        <span>{user.card_code}</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Za każde wydane <strong>1 zł otrzymujesz 1 punkt</strong> w sklepie stacjonarnym przy ul. Pruchnickiej 1BB oraz w sklepie online!
                    </p>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setActiveTab('rewards')}
                      className="py-3 px-4 rounded-2xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition flex items-center justify-center gap-2 shadow"
                    >
                      <Gift size={16} /> Przeglądaj Nagrody
                    </button>
                    <button
                      onClick={() => setActiveTab('register')}
                      className="py-3 px-4 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 transition flex items-center justify-center gap-2"
                    >
                      Zmień konto / telefon
                    </button>
                  </div>
                </>
              ) : (
                /* No card created yet view */
                <div className="text-center py-6 space-y-4">
                  <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-4xl mx-auto shadow-inner">
                    🎁
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-900">
                      Nie masz jeszcze Karty Stałego Klienta?
                    </h3>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto">
                      Dołącz do <strong>Klubu Przyjaciół Łapek</strong> w 15 sekund! Odbierz <strong>+20 punktów na start</strong>, zbieraj punkty za zakupy w Jarosławiu i wymieniaj na darmowe gryzaki oraz zniżki.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('register')}
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-black text-sm shadow-lg hover:shadow-orange-500/25 transition active:scale-95 flex items-center gap-2 mx-auto"
                  >
                    <Sparkles size={16} /> Dołącz teraz i odbierz +20 pkt
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. REWARDS CATALOG TAB */}
          {activeTab === 'rewards' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-xs text-slate-600">
                  Twoje aktualne saldo: <strong className="text-orange-600">{user?.points || 0} pkt</strong>
                </span>
                <span className="text-xs text-slate-500 font-medium">1 zł zakupu = 1 pkt</span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {rewards.map((reward) => {
                  const canAfford = user && user.points >= reward.points_cost;
                  return (
                    <div
                      key={reward.id}
                      className={`p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                        canAfford 
                          ? 'bg-white border-orange-200 shadow-sm hover:shadow-md' 
                          : 'bg-slate-50 border-slate-200 opacity-80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-2xl flex-shrink-0">
                          {reward.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-slate-900">{reward.title}</h4>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">
                              {reward.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{reward.description}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className="font-black text-sm text-orange-600">
                          {reward.points_cost} pkt
                        </span>
                        <button
                          onClick={() => handleRedeemReward(reward)}
                          disabled={!canAfford || loading}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition active:scale-95 ${
                            canAfford
                              ? 'bg-slate-900 text-white hover:bg-orange-600 shadow'
                              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {canAfford ? 'Odbierz' : `Brak ${reward.points_cost - (user?.points || 0)}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. TRANSACTION HISTORY TAB */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              {transactions.length > 0 ? (
                <div className="space-y-2.5">
                  {transactions.map((tx, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-800">{tx.description}</p>
                        <span className="text-[10px] text-slate-400">
                          {new Date(tx.created_at || Date.now()).toLocaleString('pl-PL')}
                        </span>
                      </div>
                      <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                        tx.points > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {tx.points > 0 ? `+${tx.points}` : tx.points} pkt
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-500 text-xs">
                  Brak historii transakcji. Zrób zakupy w Jarosławiu lub online, aby zebrać pierwsze punkty!
                </div>
              )}
            </div>
          )}

          {/* 4. REGISTER / SWITCH USER TAB */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterOrLogin} className="space-y-4">
              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Info size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  Wpisz swój numer telefonu – jeśli posiadasz już konto, zalogujesz się automatycznie. Nowe konta natychmiast otrzymują <strong>+20 pkt na start</strong>!
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Twoje Imię i Nazwisko *</label>
                <input
                  type="text"
                  required
                  placeholder="np. Anna Kowalska"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Numer Telefonu *</label>
                <input
                  type="tel"
                  required
                  placeholder="np. 515 661 510"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Imię Pupila</label>
                  <input
                    type="text"
                    placeholder="np. Sonia / Leon"
                    value={formData.petName}
                    onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gatunek Pupila</label>
                  <select
                    value={formData.petSpecies}
                    onChange={(e) => setFormData({ ...formData, petSpecies: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm bg-white"
                  >
                    <option value="Pies">Pies 🐕</option>
                    <option value="Kot">Kot 🐱</option>
                    <option value="Gryzoń">Gryzoń / Królik 🐹</option>
                    <option value="Koń">Koń 🐴</option>
                    <option value="Ptak">Ptak 🦜</option>
                    <option value="Inny">Inny pupil ✨</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-black text-sm shadow-lg hover:shadow-orange-500/25 transition active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles size={16} />
                {loading ? 'Przetwarzanie...' : 'Zapisz i Otwórz Kartę Stałego Klienta'}
              </button>
            </form>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Heart size={14} className="text-pink-500 fill-pink-500" />
            <span>Łapki w Ciapki • Jarosław, ul. Pruchnicka 1BB</span>
          </div>
          <button
            onClick={onClose}
            className="font-bold text-slate-700 hover:text-slate-900"
          >
            Zamknij
          </button>
        </div>

      </div>
    </div>
  );
}
