import { db } from './db.js';

async function initComingSoon() {
  console.log('🐾 Inicjalizacja tabeli coming_soon w bazie Turso...');

  await db.execute(`
    CREATE TABLE IF NOT EXISTS coming_soon (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT DEFAULT 'Ogólne',
      expected_date TEXT DEFAULT 'Czerwiec 2026',
      badge TEXT DEFAULT 'Wkrótce',
      image_url TEXT,
      is_active INTEGER DEFAULT 1,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log('✅ Tabela coming_soon gotowa.');

  // Check if rows already exist
  const existing = await db.execute('SELECT COUNT(*) as count FROM coming_soon;');
  const count = existing.rows[0].count;

  if (count === 0) {
    console.log('Wstawianie początkowych zapowiedzi z lapkiwciapki.pl...');
    
    const initialItems = [
      {
        title: "Uzupełnienie szelek, obroży i smyczy w kolorowych wzorach i nadrukach",
        description: "Nowe designerskie serie szelek typu guard (bezpieczne dla kręgosłupa), smyczy przepinanych oraz miękkich obroży neoprenowych z autorskimi nadrukami.",
        category: "Akcesoria spacerowe",
        expected_date: "Czerwiec 2026",
        badge: "NOWOŚĆ 2026",
        image_url: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80",
        sort_order: 1
      },
      {
        title: "Nowa amerykańska marka niezniszczalnych zabawek dla psów",
        description: "Innowacyjne zabawki z naturalnego ultra-wytrzymałego kauczuku, szarpaki bungee oraz piłki z labiryntem na przysmaki – przetestowane i zatwierdzone przez energiczne psy!",
        category: "Zabawki & Gryzaki",
        expected_date: "Czerwiec 2026",
        badge: "HIT Z USA 🇺🇸",
        image_url: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80",
        sort_order: 2
      },
      {
        title: "Nowe marki karm bezzbożowych, monoproteinowych mokrych i suchych",
        description: "Rozszerzenie asortymentu o niszowe manufaktury europejskie z zawartością czystego mięsa powyżej 75%, dedykowane dla alergików i wrażliwych brzuszków.",
        category: "Karmy Superpremium",
        expected_date: "Czerwiec 2026",
        badge: "BEZ ZBÓŻ",
        image_url: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80",
        sort_order: 3
      },
      {
        title: "Akcesoria letnie dla zwierząt na upalne dni",
        description: "Samochłodzące maty żelowe wielokrotnego użytku, składane baseniki ogrodowe dla psów, kamizelki chłodzące oraz butelki turystyczne z automatycznym poidłem.",
        category: "Lato & Chłodzenie",
        expected_date: "Czerwiec 2026",
        badge: "SEZON LETNI ☀️",
        image_url: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80",
        sort_order: 4
      },
      {
        title: "Uzupełnienie działu akwarystycznego i terrarystycznego",
        description: "Nowe podłoża aktywne, naturalne korzenie mopani i lawa wulkaniczna, energooszczędne oświetlenie LED, kryjówki kokosowe oraz testy kropelkowe do wody.",
        category: "Akwarystyka & Terrarystyka",
        expected_date: "Czerwiec 2026",
        badge: "NOWY DZIAŁ 🌿",
        image_url: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80",
        sort_order: 5
      }
    ];

    for (const item of initialItems) {
      await db.execute({
        sql: `INSERT INTO coming_soon (title, description, category, expected_date, badge, image_url, sort_order)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
        args: [item.title, item.description, item.category, item.expected_date, item.badge, item.image_url, item.sort_order]
      });
    }

    console.log(`✅ Pomyślnie dodano ${initialItems.length} zapowiedzi do Turso!`);
  } else {
    console.log(`W tabeli coming_soon znajduje się już ${count} pozycji.`);
  }
}

initComingSoon().then(() => {
  console.log('Gotowe!');
  process.exit(0);
}).catch(err => {
  console.error('Błąd inicjalizacji coming_soon:', err);
  process.exit(1);
});
