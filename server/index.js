import express from 'express';
import cors from 'cors';
import { db } from './db.js';
import { initialProducts, initialCategories } from './seed.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize Database Schema on Startup
async function initDatabaseSchema() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        icon TEXT
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category_id TEXT NOT NULL,
        category_name TEXT NOT NULL,
        brand TEXT NOT NULL,
        price REAL NOT NULL,
        old_price REAL,
        rating REAL DEFAULT 5.0,
        reviews_count INTEGER DEFAULT 0,
        image TEXT NOT NULL,
        badge TEXT,
        is_bestseller INTEGER DEFAULT 0,
        is_promo INTEGER DEFAULT 0,
        is_board_choice INTEGER DEFAULT 0,
        tester_note TEXT,
        tester_name TEXT,
        description TEXT,
        composition TEXT,
        analytical TEXT,
        variants_json TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        customer_email TEXT NOT NULL,
        pet_name TEXT,
        delivery_method TEXT NOT NULL,
        delivery_address TEXT,
        delivery_cost REAL NOT NULL,
        payment_method TEXT NOT NULL,
        total_amount REAL NOT NULL,
        items_count INTEGER NOT NULL,
        notes TEXT,
        status TEXT DEFAULT 'NOWE',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT NOT NULL,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        variant_name TEXT,
        quantity INTEGER NOT NULL,
        unit_price REAL NOT NULL,
        total_price REAL NOT NULL
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS coming_soon (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT DEFAULT 'Akcesoria spacerowe',
        expected_date TEXT DEFAULT 'Czerwiec 2026',
        badge TEXT DEFAULT 'NOWOŚĆ 2026',
        image_url TEXT,
        sort_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS loyalty_users (
        id TEXT PRIMARY KEY,
        card_code TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        pet_name TEXT NOT NULL,
        pet_species TEXT DEFAULT 'Pies',
        points INTEGER DEFAULT 0,
        tier TEXT DEFAULT 'Szczeniak',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS loyalty_transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        card_code TEXT NOT NULL,
        type TEXT NOT NULL,
        amount_pln REAL DEFAULT 0,
        points INTEGER NOT NULL,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS loyalty_rewards (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        points_cost INTEGER NOT NULL,
        icon TEXT NOT NULL,
        description TEXT,
        category TEXT NOT NULL
      );
    `);

    // Demo card
    const demo = await db.execute("SELECT * FROM loyalty_users WHERE card_code = 'LAPKI-2026-SONIA'");
    if (demo.rows.length === 0) {
      await db.execute({
        sql: `INSERT OR IGNORE INTO loyalty_users (id, card_code, name, phone, email, pet_name, pet_species, points, tier)
              VALUES ('usr_demo_sonia', 'LAPKI-2026-SONIA', 'Sonia & Leon (Zarząd)', '515661510', 'sklep@lapkiwciapki.pl', 'Sonia', 'Pies', 180, 'Koneser Smaczków 🐾')`
      });
      await db.execute({
        sql: `INSERT INTO loyalty_transactions (card_code, type, amount_pln, points, description)
              VALUES ('LAPKI-2026-SONIA', 'EARN', 180, 180, 'Zarząd ds. Jakości – punkty powitalne')`
      });
    }

    // Default rewards
    const rewardsCheck = await db.execute("SELECT COUNT(*) as count FROM loyalty_rewards");
    if (rewardsCheck.rows[0].count === 0) {
      const defaultRewards = [
        { id: 'reward-snack-serrano', title: 'Naturalny gryzak ze szynki Serrano', points_cost: 50, icon: '🦴', description: 'Hiszpańska kość Serrano bogata w białko, czyści zęby pupila', category: 'Przysmaki' },
        { id: 'reward-discount-15', title: 'Kupon Rabatowy -15% na całe zakupy', points_cost: 150, icon: '🏷️', description: 'Jednorazowy rabat do wykorzystania w sklepie stacjonarnym lub online', category: 'Zniżki' },
        { id: 'reward-free-delivery', title: 'Darmowa Dostawa pod drzwi w Jarosławiu', points_cost: 75, icon: '🚚', description: 'Bezpłatny dowóz zakupów bez względu na minimalną wartość koszyka', category: 'Dostawa' },
        { id: 'reward-duck-toy', title: 'Piszcząca kaczka lub wędka marabut', points_cost: 80, icon: '🦆', description: 'Kultowa zabawka z bezpiecznego lateksu zatwierdzona przez Zarząd', category: 'Zabawki' },
        { id: 'reward-fountain', title: 'Ceramiczne poidło / Fontanna fontanna', points_cost: 300, icon: '⛲', description: 'Ciche i higieniczne poidło dla kota lub psa', category: 'Akcesoria' }
      ];
      for (const r of defaultRewards) {
        await db.execute({
          sql: 'INSERT OR REPLACE INTO loyalty_rewards (id, title, points_cost, icon, description, category) VALUES (?, ?, ?, ?, ?, ?)',
          args: [r.id, r.title, r.points_cost, r.icon, r.description, r.category]
        });
      }
    }

    console.log('✅ Schemat bazy Turso pomyślnie zsynchronizowany.');
  } catch (err) {
    console.warn('⚠️ Inicjalizacja bazy danych:', err.message);
  }
}

// Health & DB status
app.get('/api/health', async (req, res) => {
  try {
    const dbTest = await db.execute('SELECT COUNT(*) as count FROM products');
    res.json({
      status: 'ok',
      database: 'turso (connected)',
      productsCount: dbTest.rows[0].count,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      database: 'turso connection failed',
      message: error.message
    });
  }
});

// Get Categories
app.get('/api/categories', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM categories');
    if (result.rows.length > 0) {
      res.json(result.rows);
    } else {
      res.json(initialCategories);
    }
  } catch (error) {
    console.warn('Fallback to local categories:', error.message);
    res.json(initialCategories);
  }
});

// Get Products
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, brand, promo } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category && category !== 'all') {
      query += ' AND category_id = ?';
      params.push(category);
    }
    if (search) {
      query += ' AND (name LIKE ? OR brand LIKE ? OR description LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (brand) {
      query += ' AND brand = ?';
      params.push(brand);
    }
    if (promo === 'true') {
      query += ' AND is_promo = 1';
    }

    query += ' ORDER BY is_bestseller DESC, id ASC';

    const result = await db.execute({ sql: query, args: params });
    
    if (result.rows.length > 0) {
      const parsedProducts = result.rows.map(row => ({
        id: row.id,
        name: row.name,
        categoryId: row.category_id,
        categoryName: row.category_name,
        brand: row.brand,
        price: row.price,
        oldPrice: row.old_price,
        rating: row.rating,
        reviewsCount: row.reviews_count,
        image: row.image,
        badge: row.badge,
        isBestseller: row.is_bestseller === 1,
        isPromo: row.is_promo === 1,
        isBoardChoice: row.is_board_choice === 1,
        testerNote: row.tester_note,
        testerName: row.tester_name,
        description: row.description,
        composition: row.composition,
        analytical: row.analytical,
        variants: row.variants_json ? JSON.parse(row.variants_json) : []
      }));
      res.json(parsedProducts);
    } else {
      let filtered = [...initialProducts];
      if (category && category !== 'all') filtered = filtered.filter(p => p.categoryId === category);
      res.json(filtered);
    }
  } catch (error) {
    console.error('Error querying products:', error);
    res.json(initialProducts);
  }
});

// Submit Order
app.post('/api/orders', async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerEmail,
      petName,
      deliveryMethod,
      deliveryAddress,
      deliveryCost,
      paymentMethod,
      totalAmount,
      items,
      notes
    } = req.body;

    const orderId = `LWC-${Math.floor(100000 + Math.random() * 900000)}`;

    await db.execute({
      sql: `INSERT INTO orders (
        id, customer_name, customer_phone, customer_email, pet_name,
        delivery_method, delivery_address, delivery_cost, payment_method,
        total_amount, items_count, notes, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'NOWE')`,
      args: [
        orderId,
        customerName || 'Klient',
        customerPhone || 'Brak',
        customerEmail || '',
        petName || 'Pupil',
        deliveryMethod || 'Odbiór osobisty',
        deliveryAddress || '',
        deliveryCost || 0,
        paymentMethod || 'Gotówka/Karta przy odbiorze',
        totalAmount || 0,
        items?.length || 0,
        notes || ''
      ]
    });

    if (items && items.length > 0) {
      for (const item of items) {
        await db.execute({
          sql: `INSERT INTO order_items (
            order_id, product_id, product_name, variant_name, quantity, unit_price, total_price
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          args: [
            orderId,
            item.id || 'prod',
            item.name || 'Produkt',
            item.selectedSize || '',
            item.quantity || 1,
            item.price || 0,
            (item.price || 0) * (item.quantity || 1)
          ]
        });
      }
    }

    res.status(201).json({
      success: true,
      orderId,
      message: 'Zamówienie zostało pomyślnie złożone i zapisane w chmurze Turso!'
    });
  } catch (error) {
    console.error('Error saving order:', error);
    res.status(500).json({ error: 'Błąd podczas składania zamówienia', details: error.message });
  }
});

// Coming Soon Endpoints
app.get('/api/coming-soon', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM coming_soon WHERE is_active = 1 ORDER BY sort_order ASC, id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error querying coming soon:', error);
    res.json([]);
  }
});

app.post('/api/coming-soon', async (req, res) => {
  try {
    const { title, description, category, expected_date, badge, image_url, sort_order, is_active } = req.body;
    if (!title) return res.status(400).json({ error: 'Tytuł jest wymagany' });

    const result = await db.execute({
      sql: `INSERT INTO coming_soon (title, description, category, expected_date, badge, image_url, sort_order, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        title,
        description || '',
        category || 'Akcesoria spacerowe',
        expected_date || 'Czerwiec 2026',
        badge || 'NOWOŚĆ 2026',
        image_url || '',
        sort_order || 0,
        is_active !== undefined ? (is_active ? 1 : 0) : 1
      ]
    });

    res.status(201).json({
      success: true,
      id: Number(result.lastInsertRowid),
      message: 'Pomyślnie dodano nową pozycję do oferty wkrótce!'
    });
  } catch (error) {
    console.error('Error adding coming soon item:', error);
    res.status(500).json({ error: 'Błąd dodawania zapowiedzi', details: error.message });
  }
});

app.put('/api/coming-soon/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, expected_date, badge, image_url, sort_order, is_active } = req.body;

    await db.execute({
      sql: `UPDATE coming_soon SET 
        title = ?, description = ?, category = ?, expected_date = ?, 
        badge = ?, image_url = ?, sort_order = ?, is_active = ?
        WHERE id = ?`,
      args: [
        title,
        description || '',
        category || 'Ogólne',
        expected_date || 'Czerwiec 2026',
        badge || 'Wkrótce',
        image_url || '',
        sort_order || 0,
        is_active !== undefined ? (is_active ? 1 : 0) : 1,
        id
      ]
    });

    res.json({ success: true, message: 'Zaktualizowano pozycję zapowiedzi.' });
  } catch (error) {
    console.error('Error updating coming soon item:', error);
    res.status(500).json({ error: 'Błąd aktualizacji zapowiedzi', details: error.message });
  }
});

app.delete('/api/coming-soon/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute({ sql: 'DELETE FROM coming_soon WHERE id = ?', args: [id] });
    res.json({ success: true, message: 'Usunięto pozycję zapowiedzi.' });
  } catch (error) {
    console.error('Error deleting coming soon item:', error);
    res.status(500).json({ error: 'Błąd usuwania zapowiedzi' });
  }
});

// Admin Endpoints
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  const cleanUsername = (username || '').trim().toLowerCase();
  const cleanPassword = (password || '').trim();
  if (cleanUsername === 'admin' && cleanPassword === 'password1234') {
    res.json({ success: true, token: 'admin-auth-session-lapki-2026' });
  } else {
    res.status(401).json({ error: 'Nieprawidłowy użytkownik lub hasło' });
  }
});

app.get('/api/admin/orders', async (req, res) => {
  try {
    const ordersResult = await db.execute('SELECT * FROM orders ORDER BY created_at DESC');
    const itemsResult = await db.execute('SELECT * FROM order_items');

    const ordersWithItems = ordersResult.rows.map(order => ({
      ...order,
      items: itemsResult.rows.filter(item => item.order_id === order.id)
    }));

    res.json(ordersWithItems);
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    res.status(500).json({ error: 'Błąd pobierania listy zamówień' });
  }
});

app.patch('/api/admin/orders/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await db.execute({ sql: 'UPDATE orders SET status = ? WHERE id = ?', args: [status, id] });
    res.json({ success: true, message: `Status zamówienia ${id} zmieniony na ${status}` });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Błąd zmiany statusu zamówienia' });
  }
});

// --- PROGRAM LOJALNOŚCIOWY: KLUB ŁAPEK W CIAPKI ---
function calculateTier(points) {
  if (points >= 300) return 'Złota Łapka Zarządu 👑';
  if (points >= 100) return 'Koneser Smaczków 🐾';
  return 'Szczeniak Klubowicz 🐕';
}

// 1. Get or Create Loyalty Card
app.post('/api/loyalty/card', async (req, res) => {
  try {
    const { name, phone, email, petName, petSpecies } = req.body;

    if (!phone && !name) {
      return res.status(400).json({ error: 'Numer telefonu lub imię są wymagane' });
    }

    const cleanPhone = phone ? String(phone).replace(/\s+/g, '').replace(/[-+()]/g, '') : '';
    
    // Check if user exists by exact phone or partial match
    const existing = await db.execute({
      sql: 'SELECT * FROM loyalty_users WHERE phone = ? OR phone LIKE ?',
      args: [phone, `%${cleanPhone.slice(-9)}%`]
    });

    if (existing.rows.length > 0) {
      const user = existing.rows[0];
      const transactions = await db.execute({
        sql: 'SELECT * FROM loyalty_transactions WHERE card_code = ? ORDER BY created_at DESC LIMIT 20',
        args: [user.card_code]
      });
      return res.json({ user, transactions: transactions.rows, isNew: false });
    }

    // Generate new card
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const cleanPet = (petName || 'PUPIL').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6);
    const cardCode = `LAPKI-${randomCode}-${cleanPet || 'PUPIL'}`;
    const id = `usr_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const welcomeBonus = 20;

    await db.execute({
      sql: `INSERT INTO loyalty_users (id, card_code, name, phone, email, pet_name, pet_species, points, tier)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [id, cardCode, name || 'Klubowicz', phone || '515661510', email || '', petName || 'Pupil', petSpecies || 'Pies', welcomeBonus, 'Szczeniak Klubowicz 🐕']
    });

    await db.execute({
      sql: `INSERT INTO loyalty_transactions (card_code, type, amount_pln, points, description)
            VALUES (?, 'EARN', 0, ?, 'Bonus powitalny za dołączenie do Klubu Łapek! 🐾')`,
      args: [cardCode, welcomeBonus]
    });

    const userRes = await db.execute({
      sql: 'SELECT * FROM loyalty_users WHERE card_code = ?',
      args: [cardCode]
    });

    res.status(201).json({ user: userRes.rows[0], transactions: [], isNew: true });
  } catch (error) {
    console.error('Error creating loyalty card:', error);
    res.status(500).json({ error: 'Błąd tworzenia karty klubowicza', details: error.message });
  }
});

// 2. Get Card details by cardCode or Phone
app.get('/api/loyalty/card/:cardCode', async (req, res) => {
  try {
    const { cardCode } = req.params;
    const cleanCode = decodeURIComponent(cardCode).trim();

    const userRes = await db.execute({
      sql: 'SELECT * FROM loyalty_users WHERE card_code = ? OR phone = ? OR phone LIKE ?',
      args: [cleanCode, cleanCode, `%${cleanCode}%`]
    });

    if (userRes.rows.length === 0) {
      return res.status(404).json({ error: 'Nie znaleziono karty o podanym kodzie/telefonie' });
    }

    const user = userRes.rows[0];
    const transactions = await db.execute({
      sql: 'SELECT * FROM loyalty_transactions WHERE card_code = ? ORDER BY created_at DESC LIMIT 25',
      args: [user.card_code]
    });

    res.json({ user, transactions: transactions.rows });
  } catch (error) {
    console.error('Error fetching loyalty card:', error);
    res.status(500).json({ error: 'Błąd pobierania danych karty' });
  }
});

// 3. Add Points
app.post('/api/loyalty/add-points', async (req, res) => {
  try {
    const { cardCode, amountPln, customPoints, note } = req.body;
    
    const userRes = await db.execute({
      sql: 'SELECT * FROM loyalty_users WHERE card_code = ? OR phone = ?',
      args: [cardCode, cardCode]
    });

    if (userRes.rows.length === 0) {
      return res.status(404).json({ error: 'Nie znaleziono klienta o podanym kodzie QR / telefonie' });
    }

    const user = userRes.rows[0];
    const pointsToAdd = customPoints ? Number(customPoints) : Math.round(Number(amountPln) || 0);
    const newTotalPoints = Number(user.points) + pointsToAdd;
    const newTier = calculateTier(newTotalPoints);
    const desc = note || `Zakupy w sklepie stacjonarnym (paragon: ${amountPln ? Number(amountPln).toFixed(2) : 0} zł)`;

    await db.execute({
      sql: 'UPDATE loyalty_users SET points = ?, tier = ? WHERE id = ?',
      args: [newTotalPoints, newTier, user.id]
    });

    await db.execute({
      sql: 'INSERT INTO loyalty_transactions (card_code, type, amount_pln, points, description) VALUES (?, ?, ?, ?, ?)',
      args: [user.card_code, 'EARN', Number(amountPln) || 0, pointsToAdd, desc]
    });

    res.json({
      success: true,
      message: `Naliczono +${pointsToAdd} pkt dla klienta ${user.name}!`,
      newPoints: newTotalPoints,
      newTier,
      cardCode: user.card_code
    });
  } catch (error) {
    console.error('Error adding loyalty points:', error);
    res.status(500).json({ error: 'Błąd naliczania punktów' });
  }
});

// 4. Redeem Reward
app.post('/api/loyalty/redeem', async (req, res) => {
  try {
    const { cardCode, rewardId } = req.body;

    const userRes = await db.execute({
      sql: 'SELECT * FROM loyalty_users WHERE card_code = ?',
      args: [cardCode]
    });

    if (userRes.rows.length === 0) {
      return res.status(404).json({ error: 'Nie znaleziono karty klienta' });
    }

    const rewardRes = await db.execute({
      sql: 'SELECT * FROM loyalty_rewards WHERE id = ?',
      args: [rewardId]
    });

    if (rewardRes.rows.length === 0) {
      return res.status(404).json({ error: 'Nie znaleziono wybranej nagrody' });
    }

    const user = userRes.rows[0];
    const reward = rewardRes.rows[0];

    if (Number(user.points) < Number(reward.points_cost)) {
      return res.status(400).json({ error: `Za mało punktów! Posiadasz ${user.points} pkt, a nagroda wymaga ${reward.points_cost} pkt.` });
    }

    const newPoints = Number(user.points) - Number(reward.points_cost);
    const newTier = calculateTier(newPoints);

    await db.execute({
      sql: 'UPDATE loyalty_users SET points = ?, tier = ? WHERE id = ?',
      args: [newPoints, newTier, user.id]
    });

    await db.execute({
      sql: 'INSERT INTO loyalty_transactions (card_code, type, amount_pln, points, description) VALUES (?, ?, ?, ?, ?)',
      args: [user.card_code, 'REDEEM', 0, -Number(reward.points_cost), `Odebrano nagrodę: ${reward.title} (${reward.points_cost} pkt)`]
    });

    res.json({
      success: true,
      message: `Gratulacje! Odebrano nagrodę: ${reward.title}!`,
      newPoints,
      rewardTitle: reward.title
    });
  } catch (error) {
    console.error('Error redeeming loyalty reward:', error);
    res.status(500).json({ error: 'Błąd odbierania nagrody' });
  }
});

// 5. Get Rewards List
app.get('/api/loyalty/rewards', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM loyalty_rewards ORDER BY points_cost ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching loyalty rewards:', error);
    res.status(500).json({ error: 'Błąd pobierania listy nagród' });
  }
});

// 6. Admin Get All Loyalty Users
app.get('/api/loyalty/users', async (req, res) => {
  try {
    const result = await db.execute('SELECT * FROM loyalty_users ORDER BY points DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching loyalty users:', error);
    res.status(500).json({ error: 'Błąd pobierania listy klubowiczów' });
  }
});

// Fallback for unmatched API routes - always JSON
app.use('/api', (req, res) => {
  res.status(404).json({ error: `Nie znaleziono trasy API: ${req.method} ${req.originalUrl}` });
});

// Start Server locally if not running as serverless function
if (!process.env.VERCEL) {
  app.listen(PORT, async () => {
    console.log(`🐾 Backend API Łapki w Ciapki działa na porcie http://localhost:${PORT}`);
    await initDatabaseSchema();
  });
}

export default app;
export { app, initDatabaseSchema };
