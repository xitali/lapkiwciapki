import app, { initDatabaseSchema } from '../server/index.js';

let initialized = false;

export default async function handler(req, res) {
  if (!initialized) {
    try {
      await initDatabaseSchema();
    } catch (e) {
      console.error("Vercel DB Init Error:", e);
    }
    initialized = true;
  }
  return app(req, res);
}
