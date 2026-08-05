import { createClient } from '@libsql/client';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root
dotenv.config({ path: path.join(__dirname, '../.env') });

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  console.warn('⚠️ Ostrzeżenie: Brak TURSO_DATABASE_URL lub TURSO_AUTH_TOKEN w pliku .env');
}

export const db = createClient({
  url: url || 'file:local.db',
  authToken: authToken || undefined,
});

export default db;
