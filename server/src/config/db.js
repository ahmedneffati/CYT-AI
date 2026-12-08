import mongoose from 'mongoose';

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error('MONGODB_URI manquant dans server/.env');
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  console.log(`✔ MongoDB connecté : ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}
