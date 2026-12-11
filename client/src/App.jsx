import { useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Футболка «bless»',
    desc: 'плотный хлопок, эффект состаренности',
    price: 3900,
    tone: '#e7dcc8',
    garment: 'tee',
  },
  {
    id: 2,
    name: 'Худи «home»',
    desc: 'оверсайз, начёс внутри, унисекс',
    price: 8900,
    tone: '#dccdb2',
    garment: 'hoodie',
  },
  {
    id: 3,
    name: 'Брюки «слои»',
    desc: 'многослойная посадка, тёплый серый',
    price: 7900,
    tone: '#d0c2a6',
    garment: 'pants',
  },
  {
    id: 4,
    name: 'Лонгслив «охра»',
    desc: 'мягкий трикотаж, необработанный край',
    price: 5900,
    tone: '#c5b696',
    garment: 'longsleeve',
  },
]

const formatPrice = (value) => `${value.toLocaleString('ru-RU')} ₽`

function Garment({ kind, large = false }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: large ? 2.4 : 3,
    strokeLinejoin: 'round',
    strokeLinecap: 'round',
  }
  const seam = { ...common, strokeWidth: large ? 1 : 1.4, strokeDasharray: '5 5', opacity: 0.55 }

  return (
    <svg viewBox="0 0 200 200" className={large ? 'garment garment--large' : 'garment'} aria-hidden="true">
      {kind === 'tee' && (
        <>
          <path {...common} d="M62 42 L22 62 L36 96 L56 86 L56 168 L144 168 L144 86 L164 96 L178 62 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z" />
          <path {...seam} d="M68 46 C78 57 90 62 100 62 C110 62 122 57 132 46" />
          <path {...seam} d="M60 158 L140 158" />
        </>
      )}
      {kind === 'hoodie' && (
        <>
          <path {...common} d="M70 56 C58 34 76 16 100 16 C124 16 142 34 130 56 L138 42 L178 62 L164 96 L144 86 L144 168 L56 168 L56 86 L36 96 L22 62 L62 42 Z" />
          <path {...common} d="M74 168 L74 128 L126 128 L126 168" />
          <path {...seam} d="M92 30 C90 40 90 46 92 52" />
          <path {...seam} d="M108 30 C110 40 110 46 108 52" />
          <path {...seam} d="M60 158 L140 158" />
        </>
      )}
      {kind === 'pants' && (
        <>
          <path {...common} d="M60 28 L140 28 L149 172 L111 172 L100 92 L89 172 L51 172 Z" />
          <path {...seam} d="M60 40 L140 40" />
          <path {...seam} d="M55 158 L85 158" />
          <path {...seam} d="M115 158 L145 158" />
        </>
      )}
      {kind === 'longsleeve' && (
        <>
          <path {...common} d="M62 42 L18 58 L30 148 L52 142 L56 168 L144 168 L148 142 L170 148 L182 58 L138 42 C128 54 112 60 100 60 C88 60 72 54 62 42 Z" />
          <path {...seam} d="M68 46 C78 57 90 62 100 62 C110 62 122 57 132 46" />
          <path {...seam} d="M60 158 L140 158" />
        </>
      )}
    </svg>
  )
}

function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#">homebless</a>
        <nav className="nav">
          <a href="#catalog">Каталог</a>
          <a href="#about">О бренде</a>
          <a href="#cart" className="nav__cart">
            Корзина
            {cartCount > 0 && <span className="nav__badge">{cartCount}</span>}
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero__text">
          <p className="hero__eyebrow">гендерно-нейтральная одежда · новосибирск</p>
          <h1 className="hero__title">
            честная<br />небрежность
          </h1>
          <p className="hero__lead">
            Одежда, которая стареет вместе с тобой. Тёплая землистая палитра,
            оверсайз-крой и фактура, которую хочется трогать.
          </p>
          <div className="hero__actions">
            <a href="#catalog" className="btn btn--primary">Смотреть каталог</a>
            <a href="#about" className="btn btn--ghost">О бренде</a>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__sun" />
          <div className="hero__card">
            <Garment kind="hoodie" large />
          </div>
          <span className="hero__tag">коллекция «слои» — осень/зима</span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          <span>unisex&nbsp;✳&nbsp;тёплая землистая палитра&nbsp;✳&nbsp;оверсайз&nbsp;✳&nbsp;без скидок и распродаж&nbsp;✳&nbsp;сделано честно&nbsp;✳&nbsp;</span>
          <span>unisex&nbsp;✳&nbsp;тёплая землистая палитра&nbsp;✳&nbsp;оверсайз&nbsp;✳&nbsp;без скидок и распродаж&nbsp;✳&nbsp;сделано честно&nbsp;✳&nbsp;</span>
        </div>
      </div>

      <section className="catalog" id="catalog">
        <div className="catalog__head">
          <h2>база</h2>
          <p>четыре вещи, из которых собирается весь гардероб</p>
        </div>
        <div className="catalog__grid">
          {products.map((product) => (
            <article className="card" key={product.id} style={{ '--tone': product.tone }}>
              <div className="card__media">
                <Garment kind={product.garment} />
              </div>
              <div className="card__info">
                <div>
                  <h3>{product.name}</h3>
                  <p className="card__desc">{product.desc}</p>
                </div>
                <div className="card__row">
                  <span className="card__price">{formatPrice(product.price)}</span>
                  <button
                    type="button"
                    className="card__add"
                    onClick={() => setCartCount((count) => count + 1)}
                  >
                    в корзину
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <p className="cta__kicker">полная коллекция — в каталоге</p>
        <a href="#catalog" className="btn btn--primary btn--big">Смотреть каталог</a>
      </section>

      <footer className="footer" id="about">
        <div className="footer__brand">
          <span className="logo logo--footer">homebless</span>
          <p>гендерно-нейтральная одежда<br />в эстетике честной небрежности</p>
        </div>
        <div className="footer__col">
          <h4>меню</h4>
          <a href="#catalog">Каталог</a>
          <a href="#about">О бренде</a>
          <a href="#cart">Корзина</a>
        </div>
        <div className="footer__col">
          <h4>контакты</h4>
          <a href="mailto:hello@homebless.ru">hello@homebless.ru</a>
          <a href="#">telegram</a>
          <a href="#">vk</a>
        </div>
        <div className="footer__line">
          <span>© homebless, 2026 · новосибирск</span>
          <span>цены в рублях · доставка по россии</span>
        </div>
      </footer>
    </div>
  )
}

export default App
