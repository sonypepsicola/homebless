# Схема связей модулей и форматы обмена (пункт 2.4)

## Поток данных

```
Покупатель
   │ HTTP/JSON (cookie с JWT)
   ▼
Клиент (React SPA)
   │ /api/products   ──► Каталог ──► БД products (GET)
   │ /api/orders     ──► Корзина ──► Форма заявки ──► БД (транзакция: orders + order_items − products.stock)
   │ /api/payments   ──► Оплата ──► Платёжный шлюз (эмулятор) ──► БД (payments, orders.status)
   │ /api/auth/*     ──► Авторизация ──► БД users ──► JWT (httpOnly cookie)
   │ /api/admin/*    ──► Админ-панель (только role=admin) ──► БД (все таблицы)
```

## Точки интеграции и форматы

Все обмены выполняются по REST API в формате JSON. Дата-время — ISO 8601, суммы — в рублях (на сервере хранятся как `NUMERIC(10,2)`).

### 1. Каталог ↔ Клиент
`GET /api/products` → `[{ "id": 1, "name": "...", "price": 12900, "sizes": ["S","M","L","XL"], "stock": 12, ... }]`

### 2. Корзина + Форма заявки ↔ Заказы ↔ БД
`POST /api/orders`
```json
{
  "customer": { "name": "Иванов Иван Иванович", "phone": "+79130000000", "email": "ivan@example.ru", "address": "г. Новосибирск, ул. Ломоносова, 56" },
  "items": [{ "product_id": 1, "size": "M", "qty": 2 }]
}
```
Ответ: `{ "order_id": 1, "status": "pending", "payment_status": "unpaid", "total_amount": 25800 }`.
Сумма считается на сервере по ценам из БД. Ошибки: `400 VALIDATION_ERROR`, `409 OUT_OF_STOCK`.

### 3. Заказ ↔ Модуль оплаты ↔ БД
`POST /api/payments` — `{ "order_id": 1, "card_number": "4242424242424242", "exp_month": 12, "exp_year": 2028, "cvc": "123" }`
Ответ: `{ "payment_id": 1, "order_id": 1, "status": "paid", "card_last4": "4242" }`.
Карта `4000 0000 0000 0002` имитирует отказ: `402 PAYMENT_FAILED`.

### 4. Авторизация ↔ Все закрытые модули
`POST /api/auth/login` — `{ "email": "admin@homebless.ru", "password": "homebless2026" }` → выставляет `Set-Cookie: hb_token=...; HttpOnly`.
Ответ: `{ "user": { "id": 1, "email": "admin@homebless.ru", "role": "admin" } }`.
Ошибки: `401 UNAUTHORIZED` (нет/неверен токен), `403 FORBIDDEN` (роль не admin).

## Единый формат ошибок

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Проверьте корректность полей формы", "fields": { "phone": "Некорректный номер телефона" } } }
```
