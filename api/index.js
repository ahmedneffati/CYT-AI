// Fonction serverless Vercel : toute l'API Express (/api/*) passe par ce fichier.
// vercel.json réécrit /api/(.*) vers /api ; Vercel garde l'URL d'origine dans req.url,
// donc Express reçoit bien /api/demos, /api/leads/:id, /api/auth/login…
import { createApp } from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

// Créée une seule fois par instance, puis réutilisée entre les appels.
const app = createApp();

// Connexion MongoDB en cache sur globalThis : une instance « chaude » ne se reconnecte pas à chaque appel.
const cache = (globalThis.__cytMongo ??= { conn: null, promise: null });

function connectOnce() {
  if (cache.conn?.readyState === 1) return Promise.resolve(cache.conn);
  if (cache.conn?.readyState === 0) cache.promise = null; // connexion fermée : on la rouvre
  cache.promise ??= connectDB(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
    .then((conn) => (cache.conn = conn))
    .catch((err) => {
      cache.promise = null; // l'appel suivant réessaiera
      throw err;
    });
  return cache.promise;
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export default async (req, res) => {
  if (!process.env.JWT_SECRET) {
    console.error('✖ JWT_SECRET manquant dans les variables d’environnement Vercel');
    return sendJson(res, 500, { error: 'Configuration du serveur incomplète.', code: 'CONFIG_MISSING' });
  }
  try {
    await connectOnce();
  } catch (err) {
    // Le détail reste dans les logs Vercel ; le visiteur reçoit un message simple.
    console.error('✖ Connexion MongoDB impossible :', err.message);
    console.error('  → Vérifiez MONGODB_URI et l’accès réseau d’Atlas (Network Access : 0.0.0.0/0)');
    return sendJson(res, 500, {
      error: 'Base de données injoignable, réessayez dans un instant.',
      code: 'DB_UNAVAILABLE',
    });
  }
  return app(req, res);
};
