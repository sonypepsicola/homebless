# homebless

Сайт бренда одежды homebless: гендерно-нейтральная одежда в эстетике честной небрежности. Проект производственной практики по ПМ.02 «Осуществление интеграции программных модулей».

## Архитектура и модули

- **Клиент** (`client/`) — React 19 + Vite (SPA без перезагрузки):
  - `src/Garments.jsx` — визуальные компоненты товаров;
  - `src/screens/Shop.jsx` — каталог, карточка товара, корзина, модальное окно размера;
  - `src/screens/Checkout.jsx` — форма заявки с валидацией, экран оплаты, подтверждение;
  - `src/screens/Auth.jsx` — вход по email/паролю;
  - `src/screens/Admin.jsx` — админ-панель (заказы, статусы, цены, остатки, статистика);
  - `src/api.js` — единый клиент REST API.
- **Сервер** (`server/`) — Node.js + Express:
  - `routes/products.js` — модуль каталога (данные из PostgreSQL);
  - `routes/orders.js` — модуль формы заявки и заказов (серверная валидация, транзакция записи в БД, списание остатка);
  - `routes/auth.js` + `auth.js` — модуль авторизации (JWT в httpOnly-cookie, bcryptjs, роли `user`/`admin`);
  - `routes/payments.js` — модуль оплаты и обработки заказов (эмулятор платёжного шлюза, алгоритм Луна);
  - `routes/admin.js` — модуль админ-панели (доступен только роли `admin`);
  - `errors.js` — единый формат ошибок `{ error: { code, message, fields? } }`.
- **БД** — PostgreSQL 19 (`server/db/data/`), схема в `server/schema.sql`, заполнение в `server/seed.js`.

## Схема БД

- `products` (id, name, price, category, description, sizes[], stock)
- `users` (id, email unique, password_hash, role)
- `orders` (id, customer_name, phone, email, address, status, payment_status, total_amount)
- `order_items` (id, order_id → orders, product_id → products, size, qty, price)
- `payments` (id, order_id → orders, provider, status, amount, card_last4)

Индексы: `orders(email)`, `orders(status)`, `order_items(order_id)`, `users(email)`.

## Запуск

Требования: Node.js LTS, PostgreSQL (Postgres.app).

```bash
npm run install:all    # установить зависимости
npm run db:migrate     # применить схему БД
npm run db:seed        # заполнить товары и создать админа
npm run dev            # фронтенд (http://homebless.localhost:5173) + API (http://localhost:3000)
```

Учётная запись администратора: `admin@homebless.ru` / `homebless2026`.

## Тестирование интеграции

При запущенном сервере:

```bash
npm run test:integration   # 15 сквозных проверок модулей
```

Покрываемые сценарии: каталог из БД, валидация заявки (400), транзакция заказа и списание остатка, защита админки (401/403), вход/профиль, валидация карты (400), тестовый отказ платежа (402), успешная оплата, отображение заказа в админке, смена статуса, правка остатка, статистика.

Тестовые карты: `4242 4242 4242 4242` — успех, `4000 0000 0000 0002` — отказ.

## Документация

- `docs/modules.md` — состав модулей и зоны ответственности
- `docs/integration.md` — схема связей и форматы обмена
- `docs/api-examples.json` — примеры реальных JSON-ответов модулей
- `docs/testing.md` — результаты сквозного и нефункционального тестирования
