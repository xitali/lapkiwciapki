import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Lock, 
  Unlock, 
  Plus, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Package, 
  ShoppingBag, 
  Database, 
  ArrowRight, 
  RefreshCw, 
  Calendar, 
  Tag, 
  QrCode,
  Gift,
  Coins,
  Search,
  Check,
  User,
  Zap,
  Phone,
  Image as ImageIcon
} from 'lucide-react';
import { playSuccessSound, playPopSound } from '../utils/soundEffects';
import confetti from 'canvas-confetti';
import QrCodeCard from '../components/QrCodeCard';

export default function AdminPage({ onNavigate }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('lapki_admin_auth') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('loyalty-pos'); // 'loyalty-pos' | 'coming-soon' | 'orders' | 'database'

  // Loyalty POS State
  const [loyaltySearch, setLoyaltySearch] = useState('LAPKI-2026-SONIA');
  const [loyaltyCustomer, setLoyaltyCustomer] = useState(null);
  const [loyaltyTransactions, setLoyaltyTransactions] = useState([]);
  const [loyaltyRewards, setLoyaltyRewards] = useState([]);
  const [loadingLoyalty, setLoadingLoyalty] = useState(false);
  const [posAmount, setPosAmount] = useState('65.00');
  const [posNote, setPosNote] = useState('Zakupy w sklepie Jarosław');

  // Coming Soon State
  const [comingSoonItems, setComingSoonItems] = useState([]);
  const [loadingComingSoon, setLoadingComingSoon] = useState(false);
  const [editModalItem, setEditModalItem] = useState(null);
  const [formComingSoon, setFormComingSoon] = useState({
    title: '',
    description: '',
    category: 'Akcesoria spacerowe',
    expected_date: 'Czerwiec 2026',
    badge: 'NOWOŚĆ 2026',
    image_url: '',
    sort_order: 0,
    is_active: 1
  });

  // Orders State
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Health State
  const [dbHealth, setDbHealth] = useState(null);

  // Toast message
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToastMessage({ text: msg, type });
    if (type === 'success') playSuccessSound();
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      await api.adminLogin(username, password);
      setIsAuthenticated(true);
      sessionStorage.setItem('lapki_admin_auth', 'true');
      playSuccessSound();
    } catch (err) {
      setAuthError(err.message || 'Nieprawidłowe hasło administratora');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('lapki_admin_auth');
    setUsername('');
    setPassword('');
  };

  // Load Loyalty POS Data
  const searchLoyaltyCustomer = async (identifier = loyaltySearch) => {
    if (!identifier || !identifier.trim()) return;
    setLoadingLoyalty(true);
    try {
      const res = await api.getLoyaltyCard(identifier.trim());
      setLoyaltyCustomer(res.user);
      setLoyaltyTransactions(res.transactions || []);
      showToast(`Znaleziono klienta: ${res.user.name} (${res.user.points} pkt)`);
    } catch (err) {
      setLoyaltyCustomer(null);
      showToast(err.message || 'Nie znaleziono karty o takim kodzie/telefonie', 'error');
    } finally {
      setLoadingLoyalty(false);
    }
  };

  const loadRewardsList = async () => {
    try {
      const data = await api.getLoyaltyRewards();
      setLoyaltyRewards(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPosPoints = async (e) => {
    e.preventDefault();
    if (!loyaltyCustomer) {
      showToast('Wybierz lub zeskanuj najpierw kartę klienta!', 'error');
      return;
    }

    const amountNum = parseFloat(posAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      showToast('Wprowadź prawidłową kwotę paragonu w zł!', 'error');
      return;
    }

    const pointsToAward = Math.round(amountNum);
    setLoadingLoyalty(true);
    try {
      const res = await api.addLoyaltyPoints(loyaltyCustomer.card_code, pointsToAward, `${posNote || 'Zakupy w sklepie Jarosław'} (Paragon: ${amountNum.toFixed(2)} zł)`);
      
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
      showToast(`Dodano +${pointsToAward} pkt dla ${loyaltyCustomer.name}! Nowe saldo: ${res.newPoints} pkt`);
      
      // Refresh user
      await searchLoyaltyCustomer(loyaltyCustomer.card_code);
    } catch (err) {
      showToast(err.message || 'Błąd dodawania punktów', 'error');
    } finally {
      setLoadingLoyalty(false);
    }
  };

  const handleRedeemRewardCashier = async (reward) => {
    if (!loyaltyCustomer) return;
    if (loyaltyCustomer.points < reward.points_cost) {
      showToast(`Klient nie ma wystarczającej liczby punktów (brak ${reward.points_cost - loyaltyCustomer.points} pkt)`, 'error');
      return;
    }

    if (!confirm(`Czy na pewno wydać nagrodę "${reward.title}" klientowi ${loyaltyCustomer.name} za ${reward.points_cost} pkt?`)) {
      return;
    }

    setLoadingLoyalty(true);
    try {
      const res = await api.redeemLoyaltyReward(loyaltyCustomer.card_code, reward.id);
      showToast(`Wydano nagrodę "${reward.title}". Nowe saldo klienta: ${res.newPoints} pkt`);
      await searchLoyaltyCustomer(loyaltyCustomer.card_code);
    } catch (err) {
      showToast(err.message || 'Błąd wydawania nagrody', 'error');
    } finally {
      setLoadingLoyalty(false);
    }
  };

  // Load Coming Soon
  const loadComingSoon = async () => {
    setLoadingComingSoon(true);
    try {
      const data = await api.getComingSoon();
      setComingSoonItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingComingSoon(false);
    }
  };

  // Load Orders
  const loadOrders = async () => {
    setLoadingOrders(true);
    try {
      const data = await api.getAdminOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  // Load Health
  const loadHealth = async () => {
    const health = await api.checkHealth();
    setDbHealth(health);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadComingSoon();
      loadOrders();
      loadHealth();
      loadRewardsList();
      searchLoyaltyCustomer('LAPKI-2026-SONIA');
    }
  }, [isAuthenticated]);

  // Handle Save / Add Coming Soon
  const handleSaveComingSoon = async (e) => {
    e.preventDefault();
    try {
      if (editModalItem && editModalItem.id) {
        await api.updateComingSoon(editModalItem.id, formComingSoon);
        showToast('Zaktualizowano zapowiedź w bazie Turso!');
      } else {
        await api.addComingSoon(formComingSoon);
        showToast('Dodano nową zapowiedź do bazy Turso!');
      }
      setEditModalItem(null);
      loadComingSoon();
    } catch (err) {
      showToast(err.message || 'Błąd zapisu', 'error');
    }
  };

  const handleDeleteComingSoon = async (id) => {
    if (!window.confirm('Czy na pewno chcesz usunąć tę zapowiedź?')) return;
    try {
      await api.deleteComingSoon(id);
      showToast('Usunięto zapowiedź z bazy Turso!');
      loadComingSoon();
    } catch (err) {
      showToast(err.message || 'Błąd usuwania', 'error');
    }
  };

  const openEditModal = (item = null) => {
    if (item) {
      setEditModalItem(item);
      setFormComingSoon({
        title: item.title,
        description: item.description || '',
        category: item.category || 'Ogólne',
        expected_date: item.expected_date || 'Czerwiec 2026',
        badge: item.badge || 'Wkrótce',
        image_url: item.image_url || '',
        sort_order: item.sort_order || 0,
        is_active: item.is_active !== undefined ? item.is_active : 1
      });
    } else {
      setEditModalItem({});
      setFormComingSoon({
        title: '',
        description: '',
        category: 'Akcesoria spacerowe',
        expected_date: 'Czerwiec 2026',
        badge: 'NOWOŚĆ 2026',
        image_url: '',
        sort_order: comingSoonItems.length + 1,
        is_active: 1
      });
    }
    playPopSound();
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      showToast(`Zmieniono status zamówienia ${orderId} na: ${newStatus}`);
      loadOrders();
    } catch (err) {
      showToast(err.message || 'Błąd zmiany statusu', 'error');
    }
  };

  const presetImages = [
    { label: 'Szelki i Smycze', url: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80' },
    { label: 'Zabawki dla psa', url: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80' },
    { label: 'Karmy i Puszki', url: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80' },
    { label: 'Maty chłodzące / Lato', url: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80' },
    { label: 'Akwarystyka & Rośliny', url: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80' },
    { label: 'Koty i Drapaki', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80' },
    { label: 'Gryzonie i Klatki', url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=600&q=80' },
    { label: 'Konie i Jeździectwo', url: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=600&q=80' }
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-2xl max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto shadow-inner">
            <Lock size={32} />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">Panel Administratora & POS</h2>
            <p className="text-xs text-slate-500">
              Wprowadź dane logowania, aby obsługiwać kasę punktów lojalnościowych, zamówienia i bazę danych.
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-bold flex items-center justify-center gap-2">
              <AlertCircle size={16} /> {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Użytkownik
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hasło Administratora
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password1234"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <Unlock size={16} /> Zaloguj do Panelu & Kasy POS
            </button>
            <p className="text-center text-xs text-slate-500">
              Konto testowe: admin / password1234
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20 max-w-7xl mx-auto px-4">
      {/* Toast notification */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce ${
          toastMessage.type === 'error' ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
        }`}>
          <CheckCircle2 size={16} />
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Admin Header */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Turso Cloud Active</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black">Panel Zarządzania & Kasa POS 🐾</h1>
          <p className="text-xs text-slate-400">
            Obsługuj punkty lojalnościowe klientów z kodem QR, zamówienia i zapowiedzi produktów.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('o-nas')}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition flex items-center gap-1.5"
          >
            <span>Otwórz Symulator LED</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            Wyloguj
          </button>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('loyalty-pos')}
          className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'loyalty-pos'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md font-black'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <QrCode size={16} />
          <span>🐾 Kasa POS & Skaner QR</span>
        </button>

        <button
          onClick={() => setActiveTab('coming-soon')}
          className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'coming-soon'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Sparkles size={16} />
          <span>Wkrótce w ofercie ({comingSoonItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'bg-orange-500 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ShoppingBag size={16} />
          <span>Zamówienia online ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`px-5 py-2.5 rounded-2xl text-xs md:text-sm font-black transition flex items-center gap-2 ${
            activeTab === 'database'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Database size={16} />
          <span>Baza Turso & Status</span>
        </button>
      </div>

      {/* TAB 1: LOYALTY POS & QR SCANNER */}
      {activeTab === 'loyalty-pos' && (
        <div className="space-y-8">
          {/* Top Search / Scan Bar */}
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-3xl border border-amber-200/80 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">
                  Stanowisko Kasowe • Jarosław, ul. Pruchnicka 1BB
                </span>
                <h3 className="text-xl md:text-2xl font-black text-slate-900">
                  Skaner Karty Stałego Klienta & Naliczenie Punktów
                </h3>
              </div>

              {/* Demo quick selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-bold">Karty demo:</span>
                <button
                  onClick={() => { setLoyaltySearch('LAPKI-2026-SONIA'); searchLoyaltyCustomer('LAPKI-2026-SONIA'); }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold hover:bg-orange-50 transition text-slate-700"
                >
                  Sonia (Sonia & Leon)
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
                <input
                  type="text"
                  value={loyaltySearch}
                  onChange={(e) => setLoyaltySearch(e.target.value)}
                  placeholder="Zeskanuj kod QR lub wpisz numer karty / telefon (np. LAPKI-2026-SONIA lub 515661510)..."
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-mono"
                  onKeyDown={(e) => { if (e.key === 'Enter') searchLoyaltyCustomer(); }}
                />
              </div>
              <button
                onClick={() => searchLoyaltyCustomer()}
                disabled={loadingLoyalty}
                className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-orange-600 text-white font-black text-xs shadow-md transition flex items-center justify-center gap-2 flex-shrink-0 active:scale-95"
              >
                <Search size={16} />
                <span>Wyszukaj Kartę</span>
              </button>
            </div>
          </div>

          {/* Active Customer View & POS Actions */}
          {loyaltyCustomer ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Customer Card info & Points Awarding */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Customer Profile Card */}
                <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl border-2 border-orange-500/40 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[11px] bg-orange-500/30 text-orange-300 px-2.5 py-0.5 rounded-full font-bold">
                        {loyaltyCustomer.tier || 'Klubowicz'}
                      </span>
                      <h4 className="text-2xl font-black text-white mt-1">{loyaltyCustomer.name}</h4>
                      <p className="text-xs text-slate-300 flex items-center gap-2">
                        <span>Pupil: <strong>{loyaltyCustomer.pet_name}</strong> ({loyaltyCustomer.pet_species || 'Zwierzak'})</span>
                        <span>•</span>
                        <span>Tel: {loyaltyCustomer.phone}</span>
                      </p>
                    </div>

                    <div className="bg-white/10 px-4 py-2.5 rounded-2xl text-right border border-white/10">
                      <span className="text-[10px] text-orange-200 uppercase font-black tracking-wider block">
                        Saldo Punktów
                      </span>
                      <div className="text-3xl font-black text-amber-400 flex items-center justify-end gap-1">
                        <span>{loyaltyCustomer.points}</span>
                        <span className="text-xs text-white">pkt</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                    <span>Kod karty: <strong className="font-mono text-amber-300">{loyaltyCustomer.card_code}</strong></span>
                    <span>Wydane 1 zł = 1 punkt</span>
                  </div>
                </div>

                {/* Cashier Quick Sale / Point Grant Form */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-slate-900">
                    <Coins size={20} className="text-orange-500" />
                    <h4 className="font-black text-lg">Nalicz punkty za zakupy (1 zł = 1 pkt)</h4>
                  </div>

                  <form onSubmit={handleAddPosPoints} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Wartość paragonu (w PLN):
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={posAmount}
                            onChange={(e) => setPosAmount(e.target.value)}
                            placeholder="np. 85.00"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-base font-black text-slate-900 font-mono"
                          />
                          <span className="absolute right-4 top-2.5 text-xs font-bold text-slate-400">zł</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Naliczane punkty:
                        </label>
                        <div className="px-4 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black text-base flex items-center justify-between">
                          <span>+{Math.round(parseFloat(posAmount) || 0)} pkt</span>
                          <Sparkles size={16} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Tytuł / Opis transakcji:
                      </label>
                      <input
                        type="text"
                        value={posNote}
                        onChange={(e) => setPosNote(e.target.value)}
                        placeholder="np. Zakupy karmy i przysmaków w sklepie"
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loadingLoyalty}
                      className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-sm shadow-md hover:shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Coins size={18} />
                      <span>🐾 Dodaj +{Math.round(parseFloat(posAmount) || 0)} pkt do Karty Klienta</span>
                    </button>
                  </form>
                </div>

                {/* In-Store Rewards Redemption Counter */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-900">
                      <Gift size={20} className="text-pink-500" />
                      <h4 className="font-black text-lg">Wydaj nagrodę z punktów przy kasie</h4>
                    </div>
                    <span className="text-xs text-slate-500 font-semibold">
                      Dostępne dla {loyaltyCustomer.points} pkt
                    </span>
                  </div>

                  <div className="space-y-3">
                    {loyaltyRewards.map((reward) => {
                      const canRedeem = loyaltyCustomer.points >= reward.points_cost;
                      return (
                        <div
                          key={reward.id}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                            canRedeem ? 'bg-amber-50/60 border-amber-200' : 'bg-slate-50 border-slate-200 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{reward.icon}</span>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{reward.title}</p>
                              <span className="text-[10px] text-slate-500">{reward.points_cost} pkt • {reward.category}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleRedeemRewardCashier(reward)}
                            disabled={!canRedeem || loadingLoyalty}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition active:scale-95 ${
                              canRedeem
                                ? 'bg-slate-900 hover:bg-pink-600 text-white shadow'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            {canRedeem ? `Wydaj (-${reward.points_cost} pkt)` : `Brak ${reward.points_cost - loyaltyCustomer.points}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Column: QR Code & Recent History */}
              <div className="lg:col-span-5 space-y-6">
                {/* Visual QR Code box */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-center space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Cyfrowa Karta Klienta
                  </span>
                  <div className="flex justify-center">
                    <QrCodeCard value={loyaltyCustomer.card_code} size={190} />
                  </div>
                  <p className="text-xs text-slate-600">
                    Klient może okazać ten kod w smartfonie lub podać numer <strong>{loyaltyCustomer.phone}</strong>.
                  </p>
                </div>

                {/* Customer Recent Transactions */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="font-bold text-sm text-slate-900">Historia transakcji klienta:</h4>
                  {loyaltyTransactions.length > 0 ? (
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                      {loyaltyTransactions.map((tx, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-bold text-slate-800">{tx.description}</p>
                            <span className="text-[10px] text-slate-400">
                              {new Date(tx.created_at || Date.now()).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })}
                            </span>
                          </div>
                          <span className={`font-black px-2 py-0.5 rounded-md ${
                            tx.points > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                          }`}>
                            {tx.points > 0 ? `+${tx.points}` : tx.points} pkt
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 py-4 text-center">Brak transakcji</p>
                  )}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
              <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto text-2xl">
                🔍
              </div>
              <h4 className="text-lg font-black text-slate-900">Wyszukaj lub zeskanuj kartę klienta</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Wpisz powyżej kod karty lub numer telefonu, aby natychmiast zobaczyć saldo punktów i naliczyć punkty za zakupy w Jarosławiu.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: COMING SOON MANAGEMENT */}
      {activeTab === 'coming-soon' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-purple-50 p-6 rounded-3xl border border-purple-100">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">Zarządzanie Ofertą</span>
              <h3 className="text-xl font-black text-slate-900">Zapowiedzi Nowości („Wkrótce w ofercie”)</h3>
              <p className="text-xs text-slate-600">Dodawaj, edytuj i usuwaj produkty, które pojawią się w ofercie sklepu.</p>
            </div>
            <button
              onClick={() => openEditModal()}
              className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus size={16} /> Dodaj Nową Zapowiedź
            </button>
          </div>

          {loadingComingSoon ? (
            <div className="text-center py-12 text-slate-500 flex items-center justify-center gap-2">
              <RefreshCw className="animate-spin" size={20} />
              <span>Ładowanie pozycji z bazy Turso...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comingSoonItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition"
                >
                  <div className="space-y-3">
                    {item.image_url ? (
                      <div className="h-40 rounded-2xl overflow-hidden bg-slate-100">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="h-28 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-3xl">
                        ✨
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                    <p className="text-xs text-slate-600 font-medium">📅 Data: {item.expected_date}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Edit2 size={13} /> Edytuj
                    </button>
                    <button
                      onClick={() => handleDeleteComingSoon(item.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Trash2 size={13} /> Usuń
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Zamówienia Online</span>
              <h3 className="text-xl font-black text-slate-900">Lista Zamówień ze Sklepu</h3>
              <p className="text-xs text-slate-600">Przeglądaj i zmieniaj statusy zamówień złożonych przez klientów.</p>
            </div>
            <button
              onClick={loadOrders}
              className="p-2.5 rounded-xl bg-white text-orange-600 border border-orange-200 hover:bg-orange-100 transition shadow-sm"
              title="Odśwież"
            >
              <RefreshCw size={18} />
            </button>
          </div>

          {loadingOrders ? (
            <div className="text-center py-12 text-slate-500 flex items-center justify-center gap-2">
              <RefreshCw className="animate-spin" size={20} />
              <span>Ładowanie zamówień...</span>
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-500">ID: #{order.id}</span>
                      <h4 className="font-bold text-slate-900 text-base">{order.customer_name} ({order.customer_phone})</h4>
                      <p className="text-xs text-slate-500">Dostawa: {order.delivery_method} • Adres: {order.address || 'Odbiór stacjonarny'}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-orange-600">{order.total_amount?.toFixed(2)} zł</div>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <span className="text-xs text-slate-500">Zmień status zamówienia:</span>
                    <div className="flex gap-2">
                      {['Nowe', 'W realizacji', 'Gotowe do odbioru', 'Zrealizowane'].map((st) => (
                        <button
                          key={st}
                          onClick={() => handleStatusChange(order.id, st)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
                            order.status === st
                              ? 'bg-slate-900 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500">
              Brak zamówień w bazie danych.
            </div>
          )}
        </div>
      )}

      {/* TAB 4: DATABASE & HEALTH */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-xl font-black">Stan Połączenia Turso Cloud Database ☁️</h3>
            <p className="text-xs text-slate-300">
              Baza danych Turso działa w architekturze SQLite Edge i przechowuje stan katalogu, produktów, zapowiedzi, punktów lojalnościowych i zamówień.
            </p>

            {dbHealth && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-xs text-slate-400 block">Status:</span>
                  <span className="font-bold text-emerald-400 text-base">● {dbHealth.status}</span>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-xs text-slate-400 block">Czas odpowiedzi:</span>
                  <span className="font-bold text-white text-base">{dbHealth.pingMs} ms</span>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-xs text-slate-400 block">Baza danych:</span>
                  <span className="font-bold text-amber-300 text-base">Turso libSQL</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Edit / Create Coming Soon Modal */}
      {editModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 md:p-8 border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-black text-slate-900">
              {editModalItem.id ? 'Edytuj Zapowiedź' : 'Nowa Zapowiedź w Ofercie'}
            </h3>

            <form onSubmit={handleSaveComingSoon} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tytuł produktu / nowości *
                </label>
                <input
                  type="text"
                  required
                  value={formComingSoon.title}
                  onChange={(e) => setFormComingSoon({ ...formComingSoon, title: e.target.value })}
                  placeholder="np. Designerskie Szelki Guard dla Psa"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategoria
                  </label>
                  <select
                    value={formComingSoon.category}
                    onChange={(e) => setFormComingSoon({ ...formComingSoon, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs bg-white"
                  >
                    <option value="Akcesoria spacerowe">Akcesoria spacerowe</option>
                    <option value="Zabawki & Gryzaki">Zabawki & Gryzaki</option>
                    <option value="Karmy & Diety">Karmy & Diety</option>
                    <option value="Dla Kotów">Dla Kotów</option>
                    <option value="Akwarystyka">Akwarystyka</option>
                    <option value="Gryzonie & Króliki">Gryzonie & Króliki</option>
                    <option value="Dla Koni">Dla Koni</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Przewidywana Data
                  </label>
                  <input
                    type="text"
                    value={formComingSoon.expected_date}
                    onChange={(e) => setFormComingSoon({ ...formComingSoon, expected_date: e.target.value })}
                    placeholder="np. Czerwiec 2026, W tym tygodniu"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Etykieta / Badge
                </label>
                <input
                  type="text"
                  value={formComingSoon.badge}
                  onChange={(e) => setFormComingSoon({ ...formComingSoon, badge: e.target.value })}
                  placeholder="np. NOWOŚĆ 2026, HIT Z USA, SEZON LETNI"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Opis zapowiedzi
                </label>
                <textarea
                  rows={3}
                  value={formComingSoon.description}
                  onChange={(e) => setFormComingSoon({ ...formComingSoon, description: e.target.value })}
                  placeholder="Krótki opis dlaczego warto czekać na ten produkt..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs"
                />
              </div>

              {/* Image URL & Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  Zdjęcie (URL) – opcjonalne (zostaw puste dla czystego układu z gradientem):
                </label>
                <input
                  type="url"
                  value={formComingSoon.image_url}
                  onChange={(e) => setFormComingSoon({ ...formComingSoon, image_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-xs font-mono"
                />

                <div className="pt-1">
                  <span className="text-[11px] font-bold text-slate-500 block mb-1">
                    Szybki wybór zdjęcia tematycznego:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {presetImages.map((p, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setFormComingSoon({ ...formComingSoon, image_url: p.url })}
                        className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-purple-100 text-slate-700 hover:text-purple-700 border border-slate-200 transition"
                      >
                        {p.label}
                      </button>
                    ))}
                    {formComingSoon.image_url && (
                      <button
                        type="button"
                        onClick={() => setFormComingSoon({ ...formComingSoon, image_url: '' })}
                        className="text-[10px] px-2.5 py-1 rounded-lg bg-red-50 text-red-600 border border-red-200 font-bold"
                      >
                        Wyczyść zdjęcie
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditModalItem(null)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-700 shadow-md transition"
                >
                  {editModalItem.id ? 'Zapisz zmiany w Turso' : 'Dodaj pozycję do Turso'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
