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

export function createApp() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(helmet({ contentSecurityPolicy: isProd ? undefined : false }));
  app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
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

  // En production, Express sert aussi le site React compilé (client/dist).
  if (isProd) {
    const dist = path.resolve(__dirname, '../../client/dist');
    app.use(express.static(dist, { maxAge: '7d', index: false }));
    app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  app.use(errorHandler);
  return app;
}
