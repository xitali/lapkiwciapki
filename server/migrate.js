import { db } from './db.js';

async function migrate() {
  console.log('🔄 Aktualizacja schematu tabel orders i order_items w Turso...');
  
  await db.execute(`DROP TABLE IF EXISTS order_items;`);
  await db.execute(`DROP TABLE IF EXISTS orders;`);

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

  console.log('✅ Schemat tabel orders i order_items został pomyślnie zaktualizowany.');
}

migrate().then(() => process.exit(0)).catch(err => {
  console.error(err);
  process.exit(1);
});
