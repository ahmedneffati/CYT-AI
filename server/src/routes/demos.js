import { Router } from 'express';
import { z } from 'zod';
import Demo, { DEMO_CATEGORIES } from '../models/Demo.js';
import { requireAdmin } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler, HttpError } from '../middleware/error.js';

const router = Router();

const demoSchema = z.object({
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]+$/, 'Slug : lettres, chiffres et tirets'),
  name: z.string().trim().min(2),
  category: z.enum(DEMO_CATEGORIES),
  kind: z.string().optional(),
  url: z.string().optional(),
  theme: z.record(z.union([z.string(), z.number()])).optional(),
  title: z.string().min(2),
  sub: z.string().optional(),
  cta: z.string().optional(),
  hero: z.enum(['olive', 'clinic', 'map', 'dash', 'sea', 'food']).optional(),
  stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
  items: z.array(z.object({ icon: z.string(), title: z.string(), meta: z.string() })).optional(),
  features: z.array(z.string()).optional(),
  order: z.number().optional(),
  published: z.boolean().optional(),
});

// PUBLIC — liste des démos publiées (filtre ?category=IA)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const filter = { published: true };
    if (req.query.category && DEMO_CATEGORIES.includes(req.query.category)) filter.category = req.query.category;
    const demos = await Demo.find(filter).sort({ order: 1, createdAt: 1 });
    res.json(demos);
  })
);

// PUBLIC — une démo
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const demo = await Demo.findOne({ slug: req.params.slug, published: true });
    if (!demo) throw new HttpError(404, 'Démo introuvable');
    res.json(demo);
  })
);

// ADMIN — créer / modifier / supprimer
router.post(
  '/',
  requireAdmin,
  validate(demoSchema),
  asyncHandler(async (req, res) => res.status(201).json(await Demo.create(req.body)))
);

router.put(
  '/:slug',
  requireAdmin,
  validate(demoSchema.partial()),
  asyncHandler(async (req, res) => {
    const demo = await Demo.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true, runValidators: true });
    if (!demo) throw new HttpError(404, 'Démo introuvable');
    res.json(demo);
  })
);

router.delete(
  '/:slug',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const demo = await Demo.findOneAndDelete({ slug: req.params.slug });
    if (!demo) throw new HttpError(404, 'Démo introuvable');
    res.json({ ok: true });
  })
);

export default router;
