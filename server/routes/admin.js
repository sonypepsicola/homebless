import { Router } from 'express';
import { query } from '../db.js';
import { requireAdmin } from '../auth.js';
import { ApiError, ah } from '../errors.js';

export const adminRouter = Router();
adminRouter.use(requireAdmin);

const ALLOWED_STATUSES = ['pending', 'paid', 'processing', 'completed', 'cancelled'];

adminRouter.get('/stats', ah(async (req, res) => {
  const { rows } = await query(`
    SELECT
      (SELECT COUNT(*) FROM orders) AS orders_count,
      (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE payment_status = 'paid') AS revenue,
      (SELECT COUNT(*) FROM products WHERE stock <= 5) AS low_stock_count
  `);
  res.json({
    orders_count: Number(rows[0].orders_count),
    revenue: Number(rows[0].revenue),
    low_stock_count: Number(rows[0].low_stock_count),
  });
}));

adminRouter.get('/orders', ah(async (req, res) => {
  const { rows } = await query(`
    SELECT o.id, o.customer_name, o.phone, o.email, o.address, o.status, o.payment_status, o.total_amount, o.created_at,
           json_agg(json_build_object('product_id', oi.product_id, 'name', p.name, 'size', oi.size, 'qty', oi.qty, 'price', oi.price) ORDER BY oi.id) AS items
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    LEFT JOIN products p ON p.id = oi.product_id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `);
  res.json(rows.map((r) => ({ ...r, total_amount: Number(r.total_amount) })));
}));

adminRouter.patch('/orders/:id', ah(async (req, res) => {
  const { status } = req.body || {};
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Недопустимый статус заказа');
  }
  const { rows } = await query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING id, status', [status, Number(req.params.id)]);
  if (!rows[0]) throw new ApiError(404, 'NOT_FOUND', 'Заказ не найден');
  res.json(rows[0]);
}));

adminRouter.get('/products', ah(async (req, res) => {
  const { rows } = await query('SELECT id, name, price, category, sizes, stock FROM products ORDER BY id');
  res.json(rows.map((r) => ({ ...r, price: Number(r.price) })));
}));

adminRouter.patch('/products/:id', ah(async (req, res) => {
  const { price, stock } = req.body || {};
  const fields = {};
  if (price !== undefined && (typeof price !== 'number' || price < 0)) fields.price = 'Цена не может быть отрицательной';
  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) fields.stock = 'Остаток — целое число ≥ 0';
  if (Object.keys(fields).length > 0) throw new ApiError(400, 'VALIDATION_ERROR', 'Некорректные значения', fields);

  const { rows } = await query(
    'UPDATE products SET price = COALESCE($1, price), stock = COALESCE($2, stock) WHERE id = $3 RETURNING id, name, price, stock',
    [price ?? null, stock ?? null, Number(req.params.id)]
  );
  if (!rows[0]) throw new ApiError(404, 'NOT_FOUND', 'Товар не найден');
  res.json({ ...rows[0], price: Number(rows[0].price) });
}));
