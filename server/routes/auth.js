import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { query } from '../db.js';
import { ApiError, ah } from '../errors.js';
import { signToken, requireAuth } from '../auth.js';

export const authRouter = Router();

authRouter.post('/login', ah(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Введите email и пароль');
  }
  const { rows } = await query('SELECT id, email, password_hash, role FROM users WHERE email = $1', [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new ApiError(401, 'UNAUTHORIZED', 'Неверный email или пароль');
  }
  res.cookie('hb_token', signToken(user), {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ user: { id: user.id, email: user.email, role: user.role } });
}));

authRouter.post('/logout', (req, res) => {
  res.clearCookie('hb_token');
  res.json({ ok: true });
});

authRouter.get('/me', requireAuth, ah(async (req, res) => {
  const { rows } = await query('SELECT id, email, role FROM users WHERE id = $1', [req.user.id]);
  if (!rows[0]) throw new ApiError(401, 'UNAUTHORIZED', 'Пользователь не найден');
  res.json({ user: rows[0] });
}));
