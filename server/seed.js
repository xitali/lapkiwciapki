import { db } from './db.js';
import { products, categories } from '../src/data/products.js';

export const initialCategories = categories.map(c => ({
  id: c.id,
  name: c.name,
  icon: c.icon
}));

export const initialProducts = products.map(p => ({
  id: p.id,
  name: p.name,
  categoryId: p.category,
  categoryName: categories.find(c => c.id === p.category)?.name || p.category,
  brand: p.brand,
  price: p.price,
  oldPrice: p.oldPrice,
  rating: p.rating,
  reviewsCount: p.reviewCount,
  image: p.image,
  badge: p.badge,
  isBestseller: p.badge?.includes('Bestseller') || p.isFeatured ? 1 : 0,
  isPromo: p.oldPrice ? 1 : 0,
  isBoardChoice: p.badge?.includes('Soni') || p.badge?.includes('Leon') || p.badge?.includes('Safi') || p.badge?.includes('Lili') || p.badge?.includes('Ryśka') || p.badge?.includes('Komisja') ? 1 : 0,
  testerNote: p.testerNote,
  testerName: p.testerNote?.split('–')[1]?.trim() || 'Zarząd Łapki w Ciapki',
  description: p.description || p.shortDesc,
  composition: p.composition,
  analytical: p.analytical || 'Produkt atestowany, 100% naturalny skład.',
  variants: JSON.stringify(p.sizes || [])
}));

export async function seedDatabase() {
  console.log('🚀 Rozpoczynam inicjalizację i ładowanie 24 produktów do bazy Turso...');

  try {
    // 1. Create tables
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
        total_price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id)
      );
    `);

    // Loyalty Program Tables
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
        description TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS loyalty_rewards (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        points_cost INTEGER NOT NULL,
        icon TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT NOT NULL
      );
    `);

    console.log('✅ Tabele utworzone.');

    // Seed Loyalty Rewards
    const initialRewards = [
      { id: 'reward-snack-serrano', title: 'Naturalny gryzak ze szynki Serrano', points_cost: 100, icon: '🦴', description: 'Hiszpańska kość Serrano bogata w białko, czyści zęby pupila', category: 'Przysmaki' },
      { id: 'reward-discount-15', title: 'Kupon Rabatowy -15% na całe zakupy', points_cost: 150, icon: '🏷️', description: 'Jednorazowy rabat do wykorzystania w sklepie stacjonarnym lub online', category: 'Zniżki' },
      { id: 'reward-free-delivery', title: 'Darmowa Dostawa pod drzwi w Jarosławiu', points_cost: 75, icon: '🚚', description: 'Bezpłatny dowóz zakupów bez względu na minimalną wartość koszyka', category: 'Dostawa' },
      { id: 'reward-duck-toy', title: 'Piszcząca kaczka lub wędka marabut', points_cost: 200, icon: '🦆', description: 'Kultowa zabawka z bezpiecznego lateksu zatwierdzona przez Zarząd', category: 'Zabawki' },
      { id: 'reward-silk-spa', title: 'Luksusowy szampon z proteinami jedwabiu', points_cost: 300, icon: '🛁', description: 'Botaniqa Spa dla lśniącej i pachnącej sierści', category: 'Pielęgnacja' }
    ];

    for (const r of initialRewards) {
      await db.execute({
        sql: `INSERT INTO loyalty_rewards (id, title, points_cost, icon, description, category)
              VALUES (?, ?, ?, ?, ?, ?)
              ON CONFLICT(id) DO UPDATE SET title = excluded.title, points_cost = excluded.points_cost, icon = excluded.icon, description = excluded.description, category = excluded.category`,
        args: [r.id, r.title, r.points_cost, r.icon, r.description, r.category]
      });
    }

    // Seed demo loyalty user
    await db.execute({
      sql: `INSERT INTO loyalty_users (id, card_code, name, phone, email, pet_name, pet_species, points, tier)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(card_code) DO NOTHING`,
      args: ['usr_demo_sonia', 'LAPKI-7729-SONIA', 'Aleksandra & Sonia', '515661510', 'klub@lapkiwciapki.pl', 'Sonia', 'Pies', 180, 'Koneser Smaczków']
    });

    // 2. Insert Categories
    for (const cat of initialCategories) {
      await db.execute({
        sql: `INSERT INTO categories (id, name, icon) VALUES (?, ?, ?)
              ON CONFLICT(id) DO UPDATE SET name = excluded.name, icon = excluded.icon`,
        args: [cat.id, cat.name, cat.icon]
      });
    }

    // 3. Insert Products
    for (const p of initialProducts) {
      await db.execute({
        sql: `INSERT INTO products (
          id, name, category_id, category_name, brand, price, old_price, rating, reviews_count,
          image, badge, is_bestseller, is_promo, is_board_choice, tester_note, tester_name,
          description, composition, analytical, variants_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          category_id = excluded.category_id,
          category_name = excluded.category_name,
          brand = excluded.brand,
          price = excluded.price,
          old_price = excluded.old_price,
          image = excluded.image,
          badge = excluded.badge,
          is_bestseller = excluded.is_bestseller,
          is_promo = excluded.is_promo,
          is_board_choice = excluded.is_board_choice,
          tester_note = excluded.tester_note,
          tester_name = excluded.tester_name,
          description = excluded.description,
          composition = excluded.composition,
          analytical = excluded.analytical,
          variants_json = excluded.variants_json`,
        args: [
          p.id, p.name, p.categoryId, p.categoryName, p.brand, p.price, p.oldPrice || null,
          p.rating, p.reviewsCount, p.image, p.badge || null, p.isBestseller, p.isPromo,
          p.isBoardChoice, p.testerNote || null, p.testerName || null,
          p.description, p.composition || null, p.analytical || null, p.variants
        ]
      });
    }

    const res = await db.execute('SELECT COUNT(*) as count FROM products');
    console.log(`🎉 Zsynchronizowano ${res.rows[0].count} produktów w chmurze Turso!`);
    return true;
  } catch (error) {
    console.error('❌ Błąd seeder:', error);
    throw error;
  }
}

// Export seed function for external invocation
export default seedDatabase;

