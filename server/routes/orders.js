import { Router } from 'express';
import { pool, query } from '../db.js';
import { ApiError, ah } from '../errors.js';
import { requireAuth } from '../auth.js';

export const ordersRouter = Router();

function validateOrder(body) {
  const fields = {};
  const customer = body?.customer || {};
  const name = String(customer.name || '').trim();
  const phone = String(customer.phone || '').trim();
  const email = String(customer.email || '').trim();
  const address = String(customer.address || '').trim();
  const items = body?.items;

  if (name.length < 5 || !/[a-zA-Zа-яА-ЯёЁ]/.test(name)) {
    fields.name = 'Укажите ФИО полностью (не менее 5 символов)';
  }
  if (!/^\+?[0-9][0-9\s\-()]{9,17}$/.test(phone)) {
    fields.phone = 'Некорректный номер телефона';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fields.email = 'Некорректный email';
  }
  if (address.length < 10) {
    fields.address = 'Укажите адрес доставки полностью';
  }
  if (!Array.isArray(items) || items.length === 0) {
    fields.items = 'Корзина пуста';
  } else {
    items.forEach((item, idx) => {
      if (!Number.isInteger(item?.product_id) || !Number.isInteger(item?.qty) || item.qty < 1 || item.qty > 99) {
        fields.items = `Некорректная позиция корзины (${idx + 1})`;
      }
    });
  }
  return { fields, customer: { name, phone, email, address }, items };
}

ordersRouter.post('/', ah(async (req, res) => {
  const { fields, customer, items } = validateOrder(req.body);
  if (Object.keys(fields).length > 0) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Проверьте корректность полей формы', fields);
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let total = 0;
    const resolved = [];

    for (const item of items) {
      const { rows } = await client.query(
        'SELECT id, name, price, sizes, stock FROM products WHERE id = $1 FOR UPDATE',
        [item.product_id]
      );
      const product = rows[0];
      if (!product) throw new ApiError(404, 'NOT_FOUND', `Товар #${item.product_id} не найден`);
      if (!product.sizes.includes(item.size)) {
        throw new ApiError(400, 'VALIDATION_ERROR', `Недопустимый размер для товара «${product.name}»`);
      }
      if (product.stock < item.qty) {
        throw new ApiError(409, 'OUT_OF_STOCK', `Недостаточно товара «${product.name}» на складе (осталось: ${product.stock})`);
      }
      const price = Number(product.price);
      total += price * item.qty;
      resolved.push({ ...product, size: item.size, qty: item.qty, price });
    }

    const orderRes = await client.query(
      `INSERT INTO orders (customer_name, phone, email, address, total_amount)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, status, payment_status, total_amount`,
      [customer.name, customer.phone, customer.email, customer.address, total]
    );
    const order = orderRes.rows[0];

    for (const r of resolved) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, size, qty, price) VALUES ($1, $2, $3, $4, $5)',
        [order.id, r.id, r.size, r.qty, r.price]
      );
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [r.qty, r.id]);
    }

    await client.query('COMMIT');
    res.status(201).json({
      order_id: order.id,
      status: order.status,
      payment_status: order.payment_status,
      total_amount: Number(order.total_amount),
    });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));

ordersRouter.get('/:id', requireAuth, ah(async (req, res) => {
  const { rows } = await query(
    `SELECT o.id, o.customer_name, o.status, o.payment_status, o.total_amount, o.created_at,
            json_agg(json_build_object('product_id', oi.product_id, 'size', oi.size, 'qty', oi.qty, 'price', oi.price)) AS items
     FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
     WHERE o.id = $1 GROUP BY o.id`,
    [Number(req.params.id)]
  );
  if (!rows[0]) throw new ApiError(404, 'NOT_FOUND', 'Заказ не найден');
  res.json(rows[0]);
}));
