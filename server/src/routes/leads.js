import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import Lead, { SERVICES, LEAD_STATUSES } from '../models/Lead.js';
import { requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler, HttpError } from '../middleware/error.js';

const router = Router();

const createSchema = z.object({
  name: z.string().trim().min(2, 'Nom trop court').max(120),
  email: z.string().trim().email('E-mail invalide').max(160),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  service: z.enum(SERVICES, { errorMap: () => ({ message: 'Choisissez un service' }) }),
  message: z.string().trim().min(10, 'Décrivez votre projet en quelques mots (10 caractères min.)').max(4000),
  demo: z.string().trim().max(60).optional(),
  website: z.string().max(0).optional(), // champ piège anti-spam (doit rester vide)
});

const updateSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  notes: z.string().trim().max(4000).optional(),
});

// Limite : 5 demandes par IP toutes les 15 minutes.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Trop de demandes, réessayez dans quelques minutes.' },
});

// PUBLIC — formulaire de contact / devis
router.post(
  '/',
  contactLimiter,
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { website, ...data } = req.body;
    const lead = await Lead.create(data);
    res.status(201).json({ ok: true, id: lead._id, message: 'Merci ! Nous vous recontactons très vite.' });
  })
);

// ADMIN — liste avec filtres et pagination
router.get(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, parseInt(req.query.limit, 10) || 20);
    const filter = {};
    if (req.query.status && LEAD_STATUSES.includes(req.query.status)) filter.status = req.query.status;
    if (req.query.q) {
      const q = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ name: new RegExp(q, 'i') }, { email: new RegExp(q, 'i') }, { message: new RegExp(q, 'i') }];
    }
    const [items, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Lead.countDocuments(filter),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 });
  })
);

// ADMIN — changer le statut / ajouter une note
router.patch(
  '/:id',
  requireAdmin,
  validate(updateSchema),
  asyncHandler(async (req, res) => {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!lead) throw new HttpError(404, 'Demande introuvable');
    res.json(lead);
  })
);

// ADMIN — supprimer
router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) throw new HttpError(404, 'Demande introuvable');
    res.json({ ok: true });
  })
);

export default router;
