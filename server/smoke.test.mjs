// Сквозные интеграционные тесты модулей homebless (запуск: node smoke.test.mjs при работающем API на :3000)
const BASE = process.env.BASE_URL || 'http://localhost:3000';
let cookie = '';
let passed = 0;
let failed = 0;

async function req(method, path, body) {
  const started = performance.now();
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  const json = await res.json();
  return { status: res.status, json, ms: Math.round(performance.now() - started) };
}

function check(name, cond, details = '') {
  if (cond) {
    passed++;
    console.log(`✓ ${name}${details ? ` (${details})` : ''}`);
  } else {
    failed++;
    console.error(`✗ ${name}`, details);
  }
}

const products = await req('GET', '/api/products');
check('Каталог: GET /api/products возвращает товары из БД', products.status === 200 && products.json.length === 8, `${products.ms} мс`);
const product = products.json[0];

const badOrder = await req('POST', '/api/orders', {
  customer: { name: 'А', phone: '123', email: 'bad', address: 'коротко' },
  items: [],
});
check('Форма заявки: валидация неверных полей → 400 VALIDATION_ERROR', badOrder.status === 400 && badOrder.json.error?.code === 'VALIDATION_ERROR');

const qty = 2;
const order = await req('POST', '/api/orders', {
  customer: { name: 'Иванов Иван Иванович', phone: '+79130000000', email: 'ivan@example.ru', address: 'г. Новосибирск, ул. Ломоносова, 56' },
  items: [{ product_id: product.id, size: 'M', qty }],
});
const expectedTotal = product.price * qty;
check('Форма заявки + БД: заказ создан, сумма рассчитана на сервере', order.status === 201 && order.json.total_amount === expectedTotal, `заказ #${order.json.order_id}, ${expectedTotal} ₽`);
const orderId = order.json.order_id;

const afterOrder = await req('GET', `/api/products/${product.id}`);
check('Связь заказов и каталога: остаток товара списался в БД', afterOrder.json.stock === product.stock - qty, `было ${product.stock}, стало ${afterOrder.json.stock}`);

const noAuth = await req('GET', '/api/admin/orders');
check('Разграничение доступа: без токена админка → 401 UNAUTHORIZED', noAuth.status === 401 && noAuth.json.error?.code === 'UNAUTHORIZED');

const badLogin = await req('POST', '/api/auth/login', { email: 'admin@homebless.ru', password: 'wrong' });
check('Авторизация: неверный пароль → 401', badLogin.status === 401);

const login = await req('POST', '/api/auth/login', { email: 'admin@homebless.ru', password: 'homebless2026' });
check('Авторизация: вход администратора, выдан JWT-cookie', login.status === 200 && login.json.user?.role === 'admin' && cookie.includes('hb_token='));

const me = await req('GET', '/api/auth/me');
check('Авторизация: GET /api/auth/me возвращает профиль', me.status === 200 && me.json.user?.email === 'admin@homebless.ru');

const badPay = await req('POST', '/api/payments', { order_id: orderId, card_number: '1234', exp_month: 1, exp_year: 2020, cvc: '1' });
check('Оплата: валидация реквизитов карты → 400', badPay.status === 400 && badPay.json.error?.code === 'VALIDATION_ERROR');

const declined = await req('POST', '/api/payments', { order_id: orderId, card_number: '4000000000000002', exp_month: 12, exp_year: 2028, cvc: '123' });
check('Оплата: тестовая карта отказа → 402 PAYMENT_FAILED', declined.status === 402 && declined.json.error?.code === 'PAYMENT_FAILED');

const paid = await req('POST', '/api/payments', { order_id: orderId, card_number: '4242424242424242', exp_month: 12, exp_year: 2028, cvc: '123' });
check('Оплата: успешный платёж → заказ оплачен', paid.status === 200 && paid.json.status === 'paid', `платёж #${paid.json.payment_id}`);

const adminOrders = await req('GET', '/api/admin/orders');
const found = adminOrders.json.find((o) => o.id === orderId);
check('Админ-панель: созданный заказ виден в списке со статусом paid', adminOrders.status === 200 && found?.payment_status === 'paid');

const patched = await req('PATCH', `/api/admin/orders/${orderId}`, { status: 'processing' });
check('Админ-панель: смена статуса заказа', patched.status === 200 && patched.json.status === 'processing');

const patchedProd = await req('PATCH', `/api/admin/products/${product.id}`, { stock: 25 });
check('Админ-панель: обновление остатка товара', patchedProd.status === 200 && patchedProd.json.stock === 25);

const stats = await req('GET', '/api/admin/stats');
check('Админ-панель: статистика учитывает выручку', stats.status === 200 && stats.json.revenue >= expectedTotal, `выручка ${stats.json.revenue} ₽`);

console.log(`\nИтог: ${passed} пройдено, ${failed} ошибок`);
process.exit(failed ? 1 : 0);
