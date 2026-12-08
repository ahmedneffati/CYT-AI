import { Router } from 'express';
import Lead, { LEAD_STATUSES } from '../models/Lead.js';
import Demo from '../models/Demo.js';
import Subscriber from '../models/Subscriber.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/error.js';

const router = Router();

// ADMIN — chiffres du tableau de bord
router.get(
  '/',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const since = new Date(Date.now() - 30 * 24 * 3600 * 1000);
    const [leads, last30, byStatusRaw, byServiceRaw, demos, subscribers] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ createdAt: { $gte: since } }),
      Lead.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
      Lead.aggregate([{ $group: { _id: '$service', n: { $sum: 1 } } }, { $sort: { n: -1 } }]),
      Demo.countDocuments({ published: true }),
      Subscriber.countDocuments(),
    ]);
    const byStatus = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0]));
    byStatusRaw.forEach((r) => (byStatus[r._id] = r.n));
    res.json({
      leads,
      last30,
      byStatus,
      byService: byServiceRaw.map((r) => ({ service: r._id, n: r.n })),
      demos,
      subscribers,
    });
  })
);

export default router;
