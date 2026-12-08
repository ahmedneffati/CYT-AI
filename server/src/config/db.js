import mongoose from 'mongoose';

export async function connectDB(uri = process.env.MONGODB_URI, options = {}) {
  if (!uri) throw new Error('MONGODB_URI manquant (server/.env en local, variables d’environnement sur Vercel)');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, options);
  console.log(`✔ MongoDB connecté : ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}
