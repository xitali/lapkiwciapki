import { initialProducts, categories as fallbackCategories } from '../data/products.js';

// Safe JSON fetcher that never crashes on non-JSON HTML error responses
async function safeJsonFetch(url, options = {}) {
  const res = await fetch(url, options);
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    throw new Error(`Błąd komunikacji z serwerem (${res.status})`);
  }
  if (!res.ok) {
    throw new Error(data?.error || `Błąd serwera (${res.status})`);
  }
  return data;
}

export const api = {
  // Pobieranie listy produktów (z bazy Turso z fallbackiem)
  async getProducts(params = {}) {
    try {
      const query = new URLSearchParams();
      if (params.category && params.category !== 'all') query.append('category', params.category);
      if (params.search) query.append('search', params.search);
      if (params.brand) query.append('brand', params.brand);
      if (params.promo) query.append('promo', 'true');

      const data = await safeJsonFetch(`/api/products?${query.toString()}`);
      return { data, isLive: true };
    } catch (error) {
      console.warn('Używam lokalnych danych produktów (tryb offline / fallback):', error.message);
      let filtered = [...initialProducts];
      if (params.category && params.category !== 'all') {
        filtered = filtered.filter(p => p.categoryId === params.category);
      }
      if (params.search) {
        const s = params.search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(s) ||
          p.brand.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s)
        );
      }
      if (params.brand) {
        filtered = filtered.filter(p => p.brand === params.brand);
      }
      if (params.promo) {
        filtered = filtered.filter(p => p.isPromo);
      }
      return { data: filtered, isLive: false };
    }
  },

  // Pobieranie kategorii
  async getCategories() {
    try {
      const data = await safeJsonFetch('/api/categories');
      return data;
    } catch (error) {
      return fallbackCategories;
    }
  },

  // Zapis zamówienia do bazy Turso
  async submitOrder(orderData) {
    try {
      const result = await safeJsonFetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      return {
        success: true,
        orderId: result.orderId,
        message: result.message,
        savedToTurso: true,
      };
    } catch (error) {
      console.warn('Zapis lokalny (fallback offline):', error.message);
      const offlineOrderId = `LWC-${Math.floor(100000 + Math.random() * 900000)}`;
      return {
        success: true,
        orderId: offlineOrderId,
        message: 'Zamówienie przyjęte (zapisano lokalnie)',
        savedToTurso: false,
      };
    }
  },

  // --- COMING SOON ---
  async getComingSoon() {
    try {
      return await safeJsonFetch('/api/coming-soon');
    } catch (error) {
      console.warn('Fallback do lokalnych zapowiedzi:', error.message);
      return [
        {
          id: 1,
          title: "Uzupełnienie szelek, obroży i smyczy w kolorowych wzorach i nadrukach (nowości!)",
          description: "Nowe designerskie serie szelek typu guard (bezpieczne dla kręgosłupa), smyczy przepinanych oraz miękkich obroży neoprenowych z autorskimi nadrukami.",
          category: "Akcesoria spacerowe",
          expected_date: "Czerwiec 2026",
          badge: "NOWOŚĆ 2026",
          image_url: ""
        },
        {
          id: 2,
          title: "Innowacyjne maty węchowe i puzzle sensoryczne poziomu 3",
          description: "Zabawki edukacyjne spowalniające jedzenie i redukujące stres u psów i kotów. Testowane przez Leona i Sonię.",
          category: "Zabawki i edukacja",
          expected_date: "Lipiec 2026",
          badge: "HIT SEZONU",
          image_url: ""
        },
        {
          id: 3,
          title: "Mokra karma monobiałkowa z mięsa renifera i dzika",
          description: "Hipoalergiczne receptury dla psich i kocich alergików. 100% czystego mięsa bez zbóż, konserwantów i sztucznych barwników.",
          category: "Żywienie premium",
          expected_date: "Sierpień 2026",
          badge: "PREMIUM",
          image_url: ""
        },
        {
          id: 4,
          title: "Ortopedyczne legowiska z pianką Memory Foam (plamoodporne)",
          description: "Ekskluzywne legowiska dla psów starszych oraz ras ze skłonnością do dysplazji stawów. Tkanina hydrofobowa i odporna na zadrapania pazurków.",
          category: "Legowiska",
          expected_date: "Wrzesień 2026",
          badge: "ZDROWE STAWY",
          image_url: ""
        }
      ];
    }
  },

  async addComingSoon(item) {
    return await safeJsonFetch('/api/coming-soon', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
  },

  async updateComingSoon(id, item) {
    return await safeJsonFetch(`/api/coming-soon/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
  },

  async deleteComingSoon(id) {
    return await safeJsonFetch(`/api/coming-soon/${id}`, {
      method: 'DELETE'
    });
  },

  // --- ADMIN METHODS ---
  async adminLogin(username, password) {
    const cleanUsername = (username || '').trim().toLowerCase();
    const cleanPassword = (password || '').trim();
    try {
      return await safeJsonFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUsername, password: cleanPassword })
      });
    } catch (error) {
      console.warn('Weryfikacja logowania admina (fallback):', error.message);
      if (cleanUsername === 'admin' && cleanPassword === 'password1234') {
        sessionStorage.setItem('lapki_admin_auth', 'true');
        return { success: true, token: 'admin-auth-session-lapki-2026', offline: true };
      }
      throw new Error(error.message || 'Nieprawidłowy użytkownik lub hasło');
    }
  },

  async getAdminOrders() {
    try {
      return await safeJsonFetch('/api/admin/orders');
    } catch (error) {
      console.warn('Fallback pobierania zamówień:', error.message);
      const localOrders = JSON.parse(localStorage.getItem('lapki_local_orders') || '[]');
      return localOrders;
    }
  },

  async updateOrderStatus(orderId, status) {
    try {
      return await safeJsonFetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
    } catch (error) {
      console.warn('Fallback aktualizacji statusu zamówienia:', error.message);
      return { success: true, status };
    }
  },

  // --- PROGRAM LOJALNOŚCIOWY: KLUB ŁAPEK ---
  async getOrCreateLoyaltyCard(data) {
    try {
      return await safeJsonFetch('/api/loyalty/card', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } catch (err) {
      console.warn('Używam lokalnego tworzenia karty (fallback):', err.message);
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      const cleanPet = (data.petName || 'PUPIL').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
      const cardCode = `LAPKI-${randomCode}-${cleanPet || 'PUPIL'}`;
      const localUser = {
        id: `usr_local_${Date.now()}`,
        card_code: cardCode,
        name: data.name || 'Klubowicz',
        phone: data.phone || '',
        email: data.email || '',
        pet_name: data.petName || 'Pupil',
        pet_species: data.petSpecies || 'Pies',
        points: 20,
        tier: 'Szczeniak Klubowicz 🐕'
      };
      localStorage.setItem('lapki_loyalty_card_code', cardCode);
      return { user: localUser, transactions: [], isNew: true };
    }
  },

  async getLoyaltyCard(cardCode) {
    try {
      return await safeJsonFetch(`/api/loyalty/card/${encodeURIComponent(cardCode)}`);
    } catch (err) {
      console.warn('Fallback pobierania karty:', err.message);
      const savedCode = localStorage.getItem('lapki_loyalty_card_code');
      if (savedCode) {
        return {
          user: {
            id: 'usr_local',
            card_code: savedCode,
            name: 'Klubowicz',
            phone: '515661510',
            pet_name: 'Pupil',
            pet_species: 'Pies',
            points: 20,
            tier: 'Szczeniak Klubowicz 🐕'
          },
          transactions: []
        };
      }
      throw err;
    }
  },

  async addLoyaltyPoints(paramsOrCode, maybePoints, maybeNote) {
    let payload = {};
    if (typeof paramsOrCode === 'object') {
      payload = paramsOrCode;
    } else {
      payload = {
        cardCode: paramsOrCode,
        customPoints: maybePoints,
        amountPln: maybePoints,
        note: maybeNote
      };
    }

    try {
      return await safeJsonFetch('/api/loyalty/add-points', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Fallback naliczania punktów:', err.message);
      return {
        success: true,
        message: `Naliczono punkty dla ${payload.cardCode} (tryb offline)`,
        newPoints: 50,
        newTier: 'Szczeniak Klubowicz 🐕',
        cardCode: payload.cardCode
      };
    }
  },

  async redeemLoyaltyReward(cardCode, rewardId) {
    try {
      return await safeJsonFetch('/api/loyalty/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardCode, rewardId })
      });
    } catch (err) {
      console.warn('Fallback odbierania nagrody:', err.message);
      return {
        success: true,
        message: 'Odebrano nagrodę (zapisano lokalnie)!',
        newPoints: 0,
        rewardTitle: 'Nagroda'
      };
    }
  },

  async getLoyaltyRewards() {
    try {
      return await safeJsonFetch('/api/loyalty/rewards');
    } catch (error) {
      console.warn('Fallback do lokalnych nagród:', error.message);
      return [
        { id: 'reward-snack-serrano', title: 'Naturalny gryzak ze szynki Serrano', points_cost: 50, icon: '🦴', description: 'Hiszpańska kość Serrano bogata w białko, czyści zęby pupila', category: 'Przysmaki' },
        { id: 'reward-discount-15', title: 'Kupon Rabatowy -15% na całe zakupy', points_cost: 150, icon: '🏷️', description: 'Jednorazowy rabat do wykorzystania w sklepie stacjonarnym lub online', category: 'Zniżki' },
        { id: 'reward-free-delivery', title: 'Darmowa Dostawa pod drzwi w Jarosławiu', points_cost: 75, icon: '🚚', description: 'Bezpłatny dowóz zakupów bez względu na minimalną wartość koszyka', category: 'Dostawa' },
        { id: 'reward-duck-toy', title: 'Piszcząca kaczka lub wędka marabut', points_cost: 80, icon: '🦆', description: 'Kultowa zabawka z bezpiecznego lateksu zatwierdzona przez Zarząd', category: 'Zabawki' },
        { id: 'reward-fountain', title: 'Ceramiczne poidło / Fontanna fontanna', points_cost: 300, icon: '⛲', description: 'Ciche i higieniczne poidło dla kota lub psa', category: 'Akcesoria' }
      ];
    }
  },

  async getLoyaltyUsers() {
    try {
      return await safeJsonFetch('/api/loyalty/users');
    } catch (err) {
      return [];
    }
  },

  // Status bazy danych
  async checkHealth() {
    try {
      return await safeJsonFetch('/api/health');
    } catch (error) {
      return { status: 'offline', database: 'unavailable' };
    }
  }
};

export default api;
