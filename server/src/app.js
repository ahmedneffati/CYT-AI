import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';

import leadsRouter from './routes/leads.js';
import demosRouter from './routes/demos.js';
import newsletterRouter from './routes/newsletter.js';
import authRouter from './routes/auth.js';
import statsRouter from './routes/stats.js';
import { errorHandler, notFound } from './middleware/error.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Le navigateur envoie-t-il la requête depuis le site lui-même ? (front et API sur le même domaine, ex. Vercel)
function isSameOrigin(origin, host) {
  try {
    return Boolean(host) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function createApp() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  // CLIENT_URL peut contenir plusieurs adresses séparées par des virgules (ex. domaine perso + vercel.app).
  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((url) => url.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.set('trust proxy', 1);
  app.use(helmet({ contentSecurityPolicy: isProd ? undefined : false }));
  // CORS : seules les origines de CLIENT_URL et celle du site lui-même sont autorisées.
  app.use(
    cors((req, done) => {
      const origin = req.headers.origin;
      const allowed = !origin || allowedOrigins.includes(origin) || isSameOrigin(origin, req.headers.host);
      done(null, { origin: allowed });
    })
  );
  app.use(express.json({ limit: '100kb' }));
  if (process.env.NODE_ENV !== 'test') app.use(morgan(isProd ? 'combined' : 'dev'));

  app.get('/api/health', (_req, res) =>
    res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connecté' : 'déconnecté', time: new Date() })
  );
  app.use('/api/leads', leadsRouter);
  app.use('/api/demos', demosRouter);
  app.use('/api/newsletter', newsletterRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/stats', statsRouter);
  app.use('/api', notFound);

  // En production (npm start), Express sert aussi le site React compilé (client/dist).
  // Sur Vercel, le front est servi par Vercel : Express ne gère que /api.
  if (isProd && !process.env.VERCEL) {
    const dist = path.resolve(__dirname, '../../client/dist');
    app.use(express.static(dist, { maxAge: '7d', index: false }));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  app.use(errorHandler);
  return app;
}
