import { Router } from 'express';
import { query } from '../db.js';
import { ApiError, ah } from '../errors.js';

export const productsRouter = Router();

productsRouter.get('/', ah(async (req, res) => {
  const { rows } = await query(
    'SELECT id, name, price, category, description, sizes, stock FROM products ORDER BY id'
  );
  res.json(rows.map((r) => ({ ...r, price: Number(r.price) })));
}));

productsRouter.get('/:id', ah(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new ApiError(400, 'VALIDATION_ERROR', 'Некорректный id товара');
  const { rows } = await query(
    'SELECT id, name, price, category, description, sizes, stock FROM products WHERE id = $1',
    [id]
  );
  if (!rows[0]) throw new ApiError(404, 'NOT_FOUND', 'Товар не найден');
  res.json({ ...rows[0], price: Number(rows[0].price) });
}));
