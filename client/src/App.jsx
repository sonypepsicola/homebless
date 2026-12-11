import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Худи «дом»', price: 8900, bg: '#f5efe2', fill: '#96603a', seam: '#7a4c2c', garment: 'hoodie' },
  { id: 2, name: 'Худи «слои»', price: 9400, bg: '#f1e9d8', fill: '#6f6650', seam: '#57503f', garment: 'hoodie' },
  { id: 3, name: 'Футболка «bless»', price: 3900, bg: '#f3ecdc', fill: '#c9b18a', seam: '#a88f66', garment: 'tee' },
  { id: 4, name: 'Футболка «охра»', price: 4200, bg: '#f5efe2', fill: '#b97f35', seam: '#96642a', garment: 'tee' },
  { id: 5, name: 'Лонгслив «серый»', price: 5900, bg: '#efe6d0', fill: '#a89c86', seam: '#8a7f6c', garment: 'longsleeve' },
  { id: 6, name: 'Брюки «слои»', price: 7900, bg: '#f2ead6', fill: '#57503f', seam: '#443e30', garment: 'pants' },
  { id: 7, name: 'Штаны «дом»', price: 7400, bg: '#f0e7d2', fill: '#7a6a55', seam: '#60523f', garment: 'pants' },
  { id: 8, name: 'Шарф «два метра»', price: 3400, bg: '#f1ead9', fill: '#8a7d65', seam: '#6f6650', garment: 'scarf' },
]

const formatPrice = (value) => `${value.toLocaleString('ru-RU')} ₽`

function RoughLine({ light = false }) {
  return (
    <svg
      className={light ? 'rough-line rough-line--light' : 'rough-line'}
      viewBox="0 0 600 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 6 Q 75 2 150 7 T 300 5 T 450 8 T 598 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 7.5 Q 80 4 160 8.5 T 320 6.5 T 470 9.5 T 598 6.5" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
    </svg>
  )
}

/* чистый «снимок» товара: ровный фон, аккуратная вещь, мягкая тень */
function GarmentPhoto({ kind, fill, seam, bg }) {
  const stitch = { stroke: seam, strokeWidth: 1.4, strokeDasharray: '5 4', fill: 'none', opacity: 0.7 }
  const fold = { stroke: seam, strokeWidth: 2, fill: 'none', opacity: 0.55, strokeLinecap: 'round' }

  return (
    <svg viewBox="0 0 200 190" className="garment" aria-hidden="true">
      <rect width="200" height="190" fill={bg} />
      <ellipse cx="100" cy="172" rx="66" ry="7" fill="#000" opacity="0.10" />
      {kind === 'tee' && (
        <g>
          <path d="M62 42 L22 62 L36 96 L56 86 L56 166 L144 166 L144 86 L164 96 L178 62 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z" fill={fill} />
          <path d="M70 47 C80 58 90 63 100 63 C110 63 120 58 130 47 L126 43 C117 52 108 56 100 56 C92 56 83 52 74 43 Z" fill={seam} opacity="0.65" />
          <path {...stitch} d="M62 152 L138 152" />
          <path {...fold} d="M78 70 C76 100 77 130 79 150" />
          <path {...fold} d="M124 70 C126 100 125 130 123 150" />
        </g>
      )}
      {kind === 'hoodie' && (
        <g>
          <path d="M70 56 C58 34 76 16 100 16 C124 16 142 34 130 56 L138 42 L178 62 L164 96 L144 86 L144 166 L56 166 L56 86 L36 96 L22 62 L62 42 Z" fill={fill} />
          <path d="M78 50 C72 34 84 24 100 24 C116 24 128 34 122 50 C114 58 86 58 78 50 Z" fill={seam} opacity="0.7" />
          <path d="M88 52 L86 74" {...fold} />
          <path d="M112 52 L114 74" {...fold} />
          <rect x="74" y="126" width="52" height="40" fill={seam} opacity="0.55" />
          <path {...stitch} d="M60 152 L140 152" />
          <path {...fold} d="M58 70 C56 100 57 130 59 150" />
          <path {...fold} d="M142 70 C144 100 143 130 141 150" />
        </g>
      )}
      {kind === 'pants' && (
        <g>
          <path d="M60 26 L140 26 L150 172 L110 172 L100 90 L90 172 L50 172 Z" fill={fill} />
          <rect x="58" y="26" width="84" height="14" fill={seam} opacity="0.7" />
          <path {...stitch} d="M62 40 L138 40" />
          <path {...fold} d="M100 92 L100 168" />
          <path {...stitch} d="M56 158 L88 158" />
          <path {...stitch} d="M112 158 L144 158" />
          <path {...fold} d="M72 46 C70 90 68 130 66 158" />
          <path {...fold} d="M130 46 C132 90 134 130 136 158" />
        </g>
      )}
      {kind === 'longsleeve' && (
        <g>
          <path d="M62 42 L18 58 L30 146 L52 140 L56 166 L144 166 L148 140 L170 146 L182 58 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z" fill={fill} />
          <path d="M70 47 C80 58 90 63 100 63 C110 63 120 58 130 47 L126 43 C117 52 108 56 100 56 C92 56 83 52 74 43 Z" fill={seam} opacity="0.65" />
          <path {...stitch} d="M62 152 L138 152" />
          <path {...fold} d="M84 70 C82 100 83 130 85 150" />
          <path {...fold} d="M118 70 C120 100 119 130 117 150" />
        </g>
      )}
      {kind === 'scarf' && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M28 ${52 + i * 18} q 24 -7 48 0 t 48 0 t 48 0`}
              stroke={i % 2 ? seam : fill}
              strokeWidth="13"
              fill="none"
              strokeLinecap="round"
            />
          ))}
          {[34, 62, 90, 118, 146].map((x) => (
            <path key={x} d={`M${x} 166 l -3 12 M${x + 5} 166 l 1 12`} stroke={seam} strokeWidth="2" strokeLinecap="round" />
          ))}
        </g>
      )}
    </svg>
  )
}

/* макро-текстура ткани для блока «О бренде» */
function FabricMacro() {
  return (
    <svg viewBox="0 0 800 620" className="fabric" aria-hidden="true">
      <defs>
        <pattern id="weave" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#6f6650" />
          <rect width="16" height="7" y="0" fill="#7d7261" />
          <rect width="7" height="8" x="0" y="8" fill="#655c48" />
          <rect width="8" height="8" x="8" y="8" fill="#746a56" />
        </pattern>
        <filter id="warp">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="34" />
        </filter>
        <filter id="fuzz">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <g filter="url(#warp)">
        <rect width="800" height="620" fill="url(#weave)" />
        <path d="M110 150 q 90 10 170 -6" stroke="#5a5140" strokeWidth="9" fill="none" opacity="0.5" />
        <path d="M420 420 q 110 -12 210 4" stroke="#5a5140" strokeWidth="7" fill="none" opacity="0.4" />
        <path d="M180 520 q 80 8 150 -4" stroke="#867b66" strokeWidth="6" fill="none" opacity="0.5" />
      </g>
      <rect width="800" height="620" filter="url(#fuzz)" opacity="0.16" />
    </svg>
  )
}

function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <div className="page">
      <header className="header">
        <a className="stamp-logo" href="#">homebless</a>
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
            <span className="section-note">осень–зима 2026 · {products.length} позиций · без скидок, честные цены</span>
          </div>
          <RoughLine />

          <div className="grid">
            {products.map((product, index) => (
              <article className={`card torn torn--${(index % 3) + 1}`} key={product.id}>
                <div className="card__photo">
                  <GarmentPhoto kind={product.garment} fill={product.fill} seam={product.seam} bg={product.bg} />
                </div>
                <div className="card__meta">
                  <h2>{product.name}</h2>
                  <div className="card__row">
                    <span className="card__price">{formatPrice(product.price)}</span>
                    <button
                      type="button"
                      className="btn btn--stamp"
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
          <div className="about__media torn torn--2">
            <FabricMacro />
            <span className="about__caption">фактура · хлопок 400 гр, начёс</span>
          </div>
          <div className="about__text">
            <h2 className="about__title">О бренде</h2>
            <RoughLine />
            <p>
              homebless — гендерно-нейтральная одежда из Новосибирска. Название
              собрано из оксюморона: домашнее тепло (home) и уличная небрежность
              (bless). Мы шьём вещи, которые стареют красиво, — состаренность
              здесь не трюк, а естественный след времени.
            </p>
            <p>
              Никаких распродаж и предзаказов: товар появляется по факту готовности
              и стоит столько, сколько стоит. Тёплая землистая палитра, оверсайз-крой,
              многослойность — гардероб собирается как архив, а не как капсула сезона.
            </p>
            <p className="about__sign">— homebless, 2026</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <RoughLine light />
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="stamp-logo stamp-logo--footer">homebless</span>
            <p>одежда, которая стареет<br />вместе с тобой</p>
          </div>
          <div className="footer__col">
            <h3>соцсети</h3>
            <a href="#">telegram</a>
            <a href="#">vk</a>
            <a href="#">instagram</a>
          </div>
          <div className="footer__col">
            <h3>контакты</h3>
            <a href="mailto:hello@homebless.ru">hello@homebless.ru</a>
            <a href="#">новосибирск, россия</a>
          </div>
          <div className="footer__col">
            <h3>меню</h3>
            <a href="#catalog">каталог</a>
            <a href="#about">о бренде</a>
            <a href="#cart">корзина</a>
          </div>
        </div>
        <div className="footer__line">
          <span>© homebless, 2026</span>
          <span>цены в рублях · доставка по россии</span>
        </div>
      </footer>
    </div>
  )
}

export default App
