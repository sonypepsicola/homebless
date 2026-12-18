import jwt from 'jsonwebtoken';
import { ApiError } from './errors.js';

const JWT_SECRET = process.env.JWT_SECRET || 'homebless-pp-secret-change-in-production';

export function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
}

function getUser(req) {
  const token = req.cookies?.hb_token;
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function requireAuth(req, res, next) {
  const user = getUser(req);
  if (!user) return next(new ApiError(401, 'UNAUTHORIZED', 'Требуется вход в аккаунт или сессия истекла'));
  req.user = user;
  next();
}

export function requireAdmin(req, res, next) {
  const user = getUser(req);
  if (!user) return next(new ApiError(401, 'UNAUTHORIZED', 'Требуется вход в аккаунт или сессия истекла'));
  if (user.role !== 'admin') return next(new ApiError(403, 'FORBIDDEN', 'Доступ только для администратора'));
  req.user = user;
  next();
}
