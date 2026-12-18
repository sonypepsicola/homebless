import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool } from './db.js';

const products = [
  ['Куртка «рабочая»', 12900, 'куртки', 'Хлопковый холст 340 гр, эффект состаренности, латки на локтях', 12],
  ['Худи «молния»', 9900, 'худи', '100% хлопок, плотный футер с начёсом, молния YKK', 15],
  ['Худи «пуговицы»', 10400, 'худи', 'Футер 400 гр, пуговицы на лоскуте, оверсайз', 10],
  ['Футболка «белая»', 3900, 'футболки', '100% хлопок, 220 гр, грудной штамп HB', 30],
  ['Джинсы «рваные»', 8900, 'джинсы', 'Деним 13 унций, рваный край, посадка багги', 8],
  ['Джинсы «тёмные»', 8400, 'джинсы', 'Деним 13 унций, тёмная вода, прямая штанина', 10],
  ['Куртка «холст»', 13400, 'куртки', 'Смесовый холст, вощение, карманы с клапанами', 6],
  ['Брюки «бетон»', 7400, 'брюки', 'Хлопок с эластаном, бахрома на подоле', 14],
];

async function seed() {
  for (const [name, price, category, description, stock] of products) {
    await pool.query(
      `INSERT INTO products (name, price, category, description, stock)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [name, price, category, description, stock]
    );
  }
  const passwordHash = await bcrypt.hash('homebless2026', 10);
  await pool.query(
    `INSERT INTO users (email, password_hash, role)
     VALUES ($1, $2, 'admin')
     ON CONFLICT (email) DO NOTHING`,
    ['admin@homebless.ru', passwordHash]
  );
  console.log('Сид выполнен: товары и админ добавлены');
  await pool.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
