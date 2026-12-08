// Remplit la base : les 6 démos + le compte administrateur défini dans server/.env
// Utilisation : npm run seed   (depuis la racine ou le dossier server)
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Demo from '../models/Demo.js';
import User from '../models/User.js';
import demos from '../data/demos.js';

try {
  await connectDB();

  for (const d of demos) {
    await Demo.findOneAndUpdate({ slug: d.slug }, d, { upsert: true, new: true, runValidators: true });
  }
  console.log(`✔ ${demos.length} démos enregistrées`);

  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.warn('⚠ ADMIN_EMAIL / ADMIN_PASSWORD absents de .env : aucun compte admin créé');
  } else {
    let admin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() }).select('+password');
    if (!admin) {
      admin = new User({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: 'Admin CYT IA' });
      await admin.save();
      console.log(`✔ Compte admin créé : ${ADMIN_EMAIL}`);
    } else if (await admin.checkPassword(ADMIN_PASSWORD)) {
      console.log(`• Compte admin déjà présent, mot de passe inchangé : ${ADMIN_EMAIL}`);
    } else {
      // Le hook pre('save') du modèle User re-hache le nouveau mot de passe.
      admin.password = ADMIN_PASSWORD;
      await admin.save();
      console.log(`✔ Mot de passe admin mis à jour depuis .env : ${ADMIN_EMAIL}`);
    }
  }
} catch (err) {
  console.error('✖ Seed impossible :', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
