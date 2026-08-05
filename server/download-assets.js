import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = path.resolve(__dirname, '../public/assets/original');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const assets = [
  { url: 'http://files.clickweb.home.pl/a4/35/a435bf7b-200a-4d7a-b2ce-183e07b0328a.png', file: 'logo.png' },
  { url: 'http://files.clickweb.home.pl/2a/29/2a29fb55-aba6-4509-abdc-04205a267948.png', file: 'photowall.png' },
  { url: 'http://files.clickweb.home.pl/87/92/87922ae7-6a37-4a4e-b3bd-e291d12885d5.jpeg', file: 'board_sonia_leon_lila.jpg' },
  { url: 'http://files.clickweb.home.pl/e8/a8/e8a8abbb-347e-43b7-a83b-9ced73d8b87e.jpeg', file: 'board_safi.jpg' },
  { url: 'http://files.clickweb.home.pl/60/ef/60ef8175-4a16-473e-ad3f-972731748dc7.jpeg', file: 'board_rysiek.jpg' },
  { url: 'http://files.clickweb.home.pl/e1/0b/e10ba289-fdf3-4f3a-a973-6840ce612605.jpeg', file: 'board_mikus.jpg' },
  { url: 'http://files.clickweb.home.pl/b2/dc/b2dce7ee-efe7-4c97-a535-cbecef7a109c.jpeg', file: 'board_queenie.jpg' },
  { url: 'http://files.clickweb.home.pl/0f/ff/0fff09fa-3c96-45cd-9d88-a9ebc0b20ef0.png', file: 'delivery_banner.png' },
  { url: 'http://files.clickweb.home.pl/97/3f/973fbe8d-4150-4b48-a69e-3d0a192d13c7.jpeg', file: 'store_shelves.jpg' },
  { url: 'http://files.clickweb.home.pl/3a/57/3a575747-8fd8-4ccd-9a64-4bc67985e6e6.jpeg', file: 'gallery_1.jpg' },
  { url: 'http://files.clickweb.home.pl/8a/2f/8a2f1bfd-02ac-4a16-b4fc-6f7db37c6bae.jpeg', file: 'gallery_2.jpg' },
  { url: 'http://files.clickweb.home.pl/75/82/7582b8dd-1a1e-4a1f-a35c-caa04df8f32b.jpeg', file: 'gallery_3.jpg' },
  { url: 'http://files.clickweb.home.pl/64/21/64215fba-3302-4b5a-9700-20ae0ef6066b.jpeg', file: 'gallery_4.jpg' }
];

async function downloadAll() {
  console.log('Rozpoczynam pobieranie oryginalnych grafik ze sklepu...');
  for (const item of assets) {
    const dest = path.join(targetDir, item.file);
    try {
      const res = await globalThis.fetch(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(dest, buffer);
      console.log(`✅ Zapisano: ${item.file} (${buffer.length} bajtów)`);
    } catch (e) {
      console.error(`❌ Błąd dla ${item.file}:`, e.message);
    }
  }
  console.log('Ukończono pobieranie zasobów!');
}

downloadAll();
