import { useEffect, useState } from 'react'
import './App.css'
import { apiGet, apiPost } from './api.js'
import { CatalogScreen, ProductScreen, CartScreen, SizeModal, RoughLine } from './screens/Shop.jsx'
import { CheckoutForm, PaymentScreen, OrderSuccess } from './screens/Checkout.jsx'
import { LoginScreen } from './screens/Auth.jsx'
import { AdminPanel } from './screens/Admin.jsx'

function App() {
  const [screen, setScreen] = useState('catalog')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [productId, setProductId] = useState(null)
  const [cart, setCart] = useState({})
  const [user, setUser] = useState(null)
  const [modalProductId, setModalProductId] = useState(null)
  const [order, setOrder] = useState(null)
  const [payment, setPayment] = useState(null)

  const loadProducts = () => {
    apiGet('/api/products')
      .then(setProducts)
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadProducts()
    apiGet('/api/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setUser(null))
  }, [])

  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.qty, 0)
  const cartItems = Object.entries(cart)
    .map(([id, item]) => ({ product: products.find((p) => p.id === Number(id)), item }))
    .filter((x) => x.product)
  const product = products.find((p) => p.id === productId)
  const modalProduct = products.find((p) => p.id === modalProductId)

  const goCatalog = () => { setScreen('catalog'); window.scrollTo({ top: 0 }) }

  const addToCart = (id, size) => {
    setCart((current) => ({
      ...current,
      [id]: { qty: (current[id]?.qty || 0) + 1, size: size || current[id]?.size || 'M' },
    }))
    setModalProductId(null)
  }

  const changeQty = (id, delta) => {
    setCart((current) => {
      const item = current[id]
      if (!item) return current
      const qty = item.qty + delta
      if (qty <= 0) {
        const rest = { ...current }
        delete rest[id]
        return rest
      }
      return { ...current, [id]: { ...item, qty } }
    })
  }

  const removeItem = (id) => {
    setCart((current) => {
      const rest = { ...current }
      delete rest[id]
      return rest
    })
  }

  const logout = async () => {
    await apiPost('/api/auth/logout', {})
    setUser(null)
    goCatalog()
  }

  return (
    <div className="page">
      <header className="header">
        <a className="stamp-logo" href="#" onClick={(e) => { e.preventDefault(); goCatalog() }}>homebless</a>
        <nav className="nav">
          <a href="#catalog" onClick={(e) => { e.preventDefault(); goCatalog() }}>Каталог</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); goCatalog(); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 60) }}>О бренде</a>
          <a href="#cart" className="nav__cart" onClick={(e) => { e.preventDefault(); setScreen('cart') }}>
            Корзина
            {cartCount > 0 && <span className="nav__badge">{cartCount}</span>}
          </a>
          {user?.role === 'admin' && (
            <a href="#admin" onClick={(e) => { e.preventDefault(); setScreen('admin') }}>Админ</a>
          )}
          {user ? (
            <a href="#logout" onClick={(e) => { e.preventDefault(); logout() }} title={user.email}>Выйти</a>
          ) : (
            <a href="#login" onClick={(e) => { e.preventDefault(); setScreen('login') }}>Войти</a>
          )}
        </nav>
      </header>

      <main className="main">
        {screen === 'catalog' && (
          <>
            <CatalogScreen
              products={products}
              loading={loading}
              error={loadError}
              cart={cart}
              onOpenProduct={(id) => { setProductId(id); setScreen('product'); window.scrollTo({ top: 0 }) }}
              onOpenSizeModal={setModalProductId}
              onChangeQty={changeQty}
            />
            <section className="about" id="about">
              <div className="about__text">
                <h2 className="about__title">О бренде</h2>
                <RoughLine />
                <p>
                  homebless — гендерно-нейтральная одежда из Новосибирска. Рабочие
                  куртки, худи на молнии, рваные джинсы: вещи, которые выглядят так,
                  будто с тобой давно. Состаренность — не приём, а естественный
                  след времени: мы просто не прячем её.
                </p>
                <p>
                  Никаких распродаж и предзаказов: товар появляется по факту
                  готовности и стоит столько, сколько стоит. Многослойность,
                  оверсайз, тёплая грязная палитра — гардероб собирается как архив,
                  а не как капсула сезона.
                </p>
                <p className="about__sign">— homebless, 2026</p>
              </div>
            </section>
          </>
        )}

        {screen === 'product' && product && (
          <ProductScreen product={product} onBack={goCatalog} onAdd={addToCart} />
        )}

        {screen === 'cart' && (
          <CartScreen
            cartItems={cartItems}
            onChangeQty={changeQty}
            onRemove={removeItem}
            onCheckout={() => { setScreen('checkout'); window.scrollTo({ top: 0 }) }}
            onCatalog={goCatalog}
          />
        )}

        {screen === 'checkout' && (
          <CheckoutForm
            cartItems={cartItems}
            onBack={() => setScreen('cart')}
            onCreated={(created) => { setOrder(created); setCart({}); setScreen('payment'); window.scrollTo({ top: 0 }) }}
          />
        )}

        {screen === 'payment' && order && (
          <PaymentScreen
            order={order}
            onPaid={(res) => { setPayment(res); setScreen('success') }}
            onCatalog={goCatalog}
          />
        )}

        {screen === 'success' && order && payment && (
          <OrderSuccess order={order} payment={payment} onCatalog={() => { loadProducts(); goCatalog() }} />
        )}

        {screen === 'login' && (
          <LoginScreen
            onBack={goCatalog}
            onLoggedIn={(u) => { setUser(u); setScreen(u.role === 'admin' ? 'admin' : 'catalog') }}
          />
        )}

        {screen === 'admin' && user?.role === 'admin' && (
          <AdminPanel onBack={() => { loadProducts(); goCatalog() }} />
        )}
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
            <a href="#catalog" onClick={(e) => { e.preventDefault(); goCatalog() }}>каталог</a>
            <a href="#cart" onClick={(e) => { e.preventDefault(); setScreen('cart') }}>корзина</a>
          </div>
        </div>
        <div className="footer__line">
          <span>© homebless, 2026</span>
          <span>цены в рублях · доставка по россии</span>
        </div>
      </footer>

      {modalProduct && (
        <SizeModal product={modalProduct} onClose={() => setModalProductId(null)} onConfirm={addToCart} />
      )}
    </div>
  )
}

export default App
