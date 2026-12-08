import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  console.error('✖ JWT_SECRET manquant : copiez server/.env.example en server/.env');
  process.exit(1);
}

try {
  await connectDB();
  createApp().listen(PORT, () => console.log(`✔ API CYT IA prête sur http://localhost:${PORT}/api`));
} catch (err) {
  console.error('✖ Impossible de démarrer le serveur :', err.message);
  console.error('  → Vérifiez que MongoDB est lancé et que MONGODB_URI est correct dans server/.env');
  process.exit(1);
}
