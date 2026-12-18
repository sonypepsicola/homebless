import { Router } from 'express';
import { pool } from '../db.js';
import { ApiError, ah } from '../errors.js';

export const paymentsRouter = Router();

function luhnValid(digits) {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return digits.length >= 13 && digits.length <= 19 && sum % 10 === 0;
}

paymentsRouter.post('/', ah(async (req, res) => {
  const { order_id, card_number, exp_month, exp_year, cvc } = req.body || {};
  const fields = {};

  const digits = String(card_number || '').replace(/\D/g, '');
  const month = Number(exp_month);
  const year = Number(exp_year);
  const now = new Date();

  if (!luhnValid(digits)) fields.card_number = 'Некорректный номер карты (проверка по алгоритму Луна)';
  if (!Number.isInteger(month) || month < 1 || month > 12) fields.exp_month = 'Месяц от 1 до 12';
  if (!Number.isInteger(year) || year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) {
    fields.exp_year = 'Срок действия карты истёк';
  }
  if (!/^[0-9]{3}$/.test(String(cvc || ''))) fields.cvc = 'CVC — 3 цифры';
  if (!Number.isInteger(Number(order_id))) fields.order_id = 'Некорректный id заказа';

  if (Object.keys(fields).length > 0) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Проверьте реквизиты карты', fields);
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT id, status, payment_status, total_amount FROM orders WHERE id = $1 FOR UPDATE', [order_id]);
    const order = rows[0];
    if (!order) throw new ApiError(404, 'NOT_FOUND', 'Заказ не найден');
    if (order.status === 'cancelled') throw new ApiError(409, 'ORDER_CANCELLED', 'Заказ отменён');
    if (order.payment_status === 'paid') throw new ApiError(409, 'ALREADY_PAID', 'Заказ уже оплачен');

    const last4 = digits.slice(-4);
    const amount = Number(order.total_amount);

    if (digits === '4000000000000002') {
      await client.query(
        `INSERT INTO payments (order_id, status, amount, card_last4) VALUES ($1, 'failed', $2, $3)`,
        [order.id, amount, last4]
      );
      await client.query(`UPDATE orders SET payment_status = 'failed' WHERE id = $1`, [order.id]);
      await client.query('COMMIT');
      throw new ApiError(402, 'PAYMENT_FAILED', 'Платёж отклонён эмитентом (тестовый отказ)');
    }

    const payRes = await client.query(
      `INSERT INTO payments (order_id, status, amount, card_last4) VALUES ($1, 'succeeded', $2, $3) RETURNING id`,
      [order.id, amount, last4]
    );
    await client.query(`UPDATE orders SET payment_status = 'paid', status = 'paid' WHERE id = $1`, [order.id]);
    await client.query('COMMIT');

    res.json({ payment_id: payRes.rows[0].id, order_id: order.id, status: 'paid', card_last4: last4 });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}));
