import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import Subscriber from '../models/Subscriber.js';
import { validate } from '../middleware/validate.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { error: 'Trop de tentatives.' } });

// PUBLIC — "Laissez votre e-mail" (FAQ)
router.post(
  '/',
  limiter,
  validate(z.object({ email: z.string().trim().email('E-mail invalide') })),
  asyncHandler(async (req, res) => {
    await Subscriber.updateOne({ email: req.body.email }, { $setOnInsert: { email: req.body.email } }, { upsert: true });
    res.status(201).json({ ok: true, message: 'Merci ! On vous recontacte rapidement.' });
  })
);

// ADMIN — liste
router.get(
  '/',
  requireAdmin,
  asyncHandler(async (_req, res) => res.json(await Subscriber.find().sort({ createdAt: -1 })))
);

export default router;
