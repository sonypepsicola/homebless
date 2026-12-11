import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Худи «основа»', price: 8900, garment: 'hoodie', fill: '#8a7d65', seam: '#6f6552' },
  { id: 2, name: 'Худи «коричневый»', price: 9400, garment: 'hoodie', fill: '#6b5b47', seam: '#554838' },
  { id: 3, name: 'Футболка «беж»', price: 3900, garment: 'tee', fill: '#d9cbb2', seam: '#b8a888' },
  { id: 4, name: 'Футболка «охра»', price: 4200, garment: 'tee', fill: '#c9964e', seam: '#a67a3a' },
  { id: 5, name: 'Брюки «широкие»', price: 7900, garment: 'pants', fill: '#4e4437', seam: '#3c342a' },
  { id: 6, name: 'Брюки «хаки»', price: 7400, garment: 'pants', fill: '#a89a7d', seam: '#8a7d63' },
]

const formatPrice = (value) => `${value.toLocaleString('ru-RU')} ₽`

/* чистый студийный «снимок» товара: ровный силуэт, тонкие швы */
function GarmentPhoto({ kind, fill, seam }) {
  const line = { stroke: seam, strokeWidth: 1.2, fill: 'none', opacity: 0.8 }

  return (
    <svg viewBox="0 0 200 190" className="garment" aria-hidden="true">
      <rect width="200" height="190" fill="#ffffff" />
      <ellipse cx="100" cy="174" rx="62" ry="6" fill="#000" opacity="0.08" />

      {kind === 'hoodie' && (
        <g>
          <path
            d="M70 56 C58 34 76 16 100 16 C124 16 142 34 130 56 L138 42 L178 62 L164 96 L144 86 L144 166 L56 166 L56 86 L36 96 L22 62 L62 42 Z"
            fill={fill}
          />
          <path d="M80 50 C74 34 86 24 100 24 C114 24 126 34 120 50 C112 58 88 58 80 50 Z" fill={seam} opacity="0.55" />
          <path d="M92 34 L90 60 M108 34 L110 60" stroke={seam} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <rect x="74" y="126" width="52" height="40" fill={seam} opacity="0.35" />
          <path d="M56 152 L144 152" stroke="#ffffff" strokeWidth="1.4" opacity="0.5" />
          <path d="M62 70 L138 70" {...line} />
          <rect x="126" y="96" width="14" height="10" fill="#f4f0e8" stroke={seam} strokeWidth="1" />
          <text x="133" y="104" textAnchor="middle" fontSize="7" fill={seam} fontFamily="Arial, sans-serif">hb</text>
        </g>
      )}

      {kind === 'tee' && (
        <g>
          <path
            d="M62 42 L22 62 L36 96 L56 86 L56 166 L144 166 L144 86 L164 96 L178 62 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z"
            fill={fill}
          />
          <path d="M70 47 C80 58 90 63 100 63 C110 63 120 58 130 47 L126 43 C117 52 108 56 100 56 C92 56 83 52 74 43 Z" fill={seam} opacity="0.5" />
          <path d="M62 152 L138 152" stroke="#ffffff" strokeWidth="1.4" opacity="0.55" />
          <path d="M70 76 L130 76" {...line} />
          <rect x="88" y="88" width="24" height="12" fill="#f4f0e8" stroke={seam} strokeWidth="1" />
          <text x="100" y="97" textAnchor="middle" fontSize="8" fill={seam} fontFamily="Arial, sans-serif">hb</text>
        </g>
      )}

      {kind === 'pants' && (
        <g>
          <path d="M58 26 L142 26 L150 170 L110 170 L100 96 L90 170 L50 170 Z" fill={fill} />
          <rect x="56" y="26" width="88" height="12" fill={seam} opacity="0.6" />
          <path d="M100 96 L100 166" stroke={seam} strokeWidth="1.4" opacity="0.7" />
          <path d="M56 158 L88 158 M112 158 L144 158" stroke="#ffffff" strokeWidth="1.4" opacity="0.5" />
          <path d="M70 44 L130 44" {...line} />
          <path d="M74 38 L74 60 M126 38 L126 60" {...line} />
        </g>
      )}
    </svg>
  )
}

/* фото ткани: ровное регулярное плетение */
function FabricPhoto() {
  return (
    <svg viewBox="0 0 800 560" className="fabric" aria-hidden="true">
      <defs>
        <pattern id="weave" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#6f6650" />
          <rect width="18" height="8" y="0" fill="#7d7261" />
          <rect width="8" height="10" x="0" y="8" fill="#655c48" />
          <rect width="10" height="10" x="8" y="8" fill="#746a56" />
        </pattern>
        <linearGradient id="fabricShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.10" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <rect width="800" height="560" fill="url(#weave)" />
      <rect width="800" height="560" fill="url(#fabricShade)" />
      <path d="M0 140 H800 M0 300 H800 M0 460 H800" stroke="#00000018" strokeWidth="10" />
    </svg>
  )
}

function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#">Homebless</a>
        <nav className="nav">
          <a href="#catalog">Каталог</a>
          <a href="#about">О бренде</a>
          <a href="#cart" className="nav__cart">
            Корзина
            {cartCount > 0 && <span className="nav__badge">{cartCount}</span>}
          </a>
        </nav>
      </header>

      <main className="main">
        <section className="catalog" id="catalog">
          <div className="section-head">
            <h1>Каталог</h1>
            <span className="section-note">осень–зима 2026 · {products.length} позиций</span>
          </div>

          <div className="grid">
            {products.map((product) => (
              <article className="card" key={product.id}>
                <div className="card__photo">
                  <GarmentPhoto kind={product.garment} fill={product.fill} seam={product.seam} />
                </div>
                <div className="card__meta">
                  <h2>{product.name}</h2>
                  <div className="card__row">
                    <span className="card__price">{formatPrice(product.price)}</span>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setCartCount((count) => count + 1)}
                    >
                      В корзину
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about__media">
            <FabricPhoto />
          </div>
          <div className="about__text">
            <h2 className="about__title">О бренде</h2>
            <p>
              Homebless — гендерно-нейтральная одежда из Новосибирска. Рабочие
              куртки, худи и брюки в тёплой землистой палитре: коричневый, беж,
              хаки, охра. Вещи собираются в многослойные образы и стареют
              вместе с владельцем.
            </p>
            <p>
              Никаких распродаж и предзаказов — товар появляется по факту
              готовности и стоит столько, сколько стоит.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="logo logo--footer">Homebless</span>
            <p>гендерно-нейтральная одежда<br />в тёплой землистой палитре</p>
          </div>
          <div className="footer__col">
            <h3>Соцсети</h3>
            <a href="#">Telegram</a>
            <a href="#">VK</a>
          </div>
          <div className="footer__col">
            <h3>Контакты</h3>
            <a href="mailto:hello@homebless.ru">hello@homebless.ru</a>
            <a href="#">Новосибирск, Россия</a>
          </div>
          <div className="footer__col">
            <h3>Меню</h3>
            <a href="#catalog">Каталог</a>
            <a href="#about">О бренде</a>
          </div>
        </div>
        <div className="footer__line">
          <span>© Homebless, 2026</span>
          <span>Цены в рублях · доставка по России</span>
        </div>
      </footer>
    </div>
  )
}

export default App
