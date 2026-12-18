CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  price       NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  category    VARCHAR(100),
  description TEXT,
  sizes       TEXT[] NOT NULL DEFAULT ARRAY['S', 'M', 'L', 'XL'],
  stock       INT NOT NULL DEFAULT 10 CHECK (stock >= 0),
  created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

ALTER TABLE products ADD COLUMN IF NOT EXISTS sizes TEXT[] NOT NULL DEFAULT ARRAY['S', 'M', 'L', 'XL'];
ALTER TABLE products ADD COLUMN IF NOT EXISTS stock INT NOT NULL DEFAULT 10 CHECK (stock >= 0);

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id             SERIAL PRIMARY KEY,
  customer_name  VARCHAR(200) NOT NULL,
  phone          VARCHAR(30) NOT NULL,
  email          VARCHAR(255) NOT NULL,
  address        TEXT NOT NULL,
  status         VARCHAR(30) NOT NULL DEFAULT 'pending'
                 CHECK (status IN ('pending', 'paid', 'processing', 'completed', 'cancelled')),
  payment_status VARCHAR(30) NOT NULL DEFAULT 'unpaid'
                 CHECK (payment_status IN ('unpaid', 'paid', 'failed')),
  total_amount   NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
  created_at     TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INT NOT NULL REFERENCES products(id),
  size       VARCHAR(10) NOT NULL,
  qty        INT NOT NULL CHECK (qty > 0),
  price      NUMERIC(10, 2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE IF NOT EXISTS payments (
  id          SERIAL PRIMARY KEY,
  order_id    INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  provider    VARCHAR(50) NOT NULL DEFAULT 'emulator',
  status      VARCHAR(30) NOT NULL CHECK (status IN ('succeeded', 'failed')),
  amount      NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  card_last4  VARCHAR(4) NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
