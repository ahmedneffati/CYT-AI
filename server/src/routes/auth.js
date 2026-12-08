import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import User from '../models/User.js';
import { requireAdmin, signToken } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler, HttpError } from '../middleware/error.js';

const router = Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { error: 'Trop de tentatives, attendez 15 minutes.' } });

router.post(
  '/login',
  loginLimiter,
  validate(z.object({ email: z.string().trim().email(), password: z.string().min(1) })),
  asyncHandler(async (req, res) => {
    const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
    if (!user || !(await user.checkPassword(req.body.password))) {
      throw new HttpError(401, 'E-mail ou mot de passe incorrect');
    }
    res.json({ token: signToken(user), user: { id: user._id, name: user.name, email: user.email } });
  })
);

router.get('/me', requireAdmin, (req, res) => {
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email });
});

export default router;
