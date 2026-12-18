import { useState } from 'react'
import { GarmentPhoto } from '../Garments.jsx'
import { getVisual, formatPrice } from '../visuals.js'

export function RoughLine({ light = false }) {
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

export function Counter({ qty, onChange }) {
  return (
    <div className="counter">
      <button type="button" aria-label="Убавить" onClick={() => onChange(-1)}>−</button>
      <span>{qty}</span>
      <button type="button" aria-label="Прибавить" onClick={() => onChange(1)}>+</button>
    </div>
  )
}

export function CatalogScreen({ products, loading, error, cart, onOpenProduct, onOpenSizeModal, onChangeQty }) {
  if (loading) return <p className="screen-note">Загрузка каталога из базы данных…</p>
  if (error) return <p className="screen-note">Ошибка загрузки каталога: {error}</p>

  return (
    <section className="catalog" id="catalog">
      <div className="section-head">
        <h1>Каталог</h1>
        <span className="section-note">осень–зима 2026 · {products.length} позиций · данные из БД</span>
      </div>
      <RoughLine />
      <div className="grid">
        {products.map((item, index) => {
          const qty = cart[item.id]?.qty || 0
          const v = getVisual(item.id)
          return (
            <article className={`card torn torn--${(index % 3) + 1}`} key={item.id}>
              <div className="card__photo" onClick={() => onOpenProduct(item.id)} role="button" tabIndex={0}>
                <GarmentPhoto kind={v.garment} bg={v.bg} w1={v.w1} w2={v.w2} />
              </div>
              <div className="card__meta">
                <h2 onClick={() => onOpenProduct(item.id)} role="button" tabIndex={0}>{item.name}</h2>
                <div className="card__row">
                  <span className="card__price">{formatPrice(item.price)}</span>
                  {qty === 0 ? (
                    <button type="button" className="btn btn--stamp" onClick={() => onOpenSizeModal(item.id)}>В корзину</button>
                  ) : (
                    <Counter qty={qty} onChange={(d) => onChangeQty(item.id, d)} />
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function ProductScreen({ product, onBack, onAdd }) {
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0] || 'M')
  const v = getVisual(product.id)
  return (
    <section className="product">
      <button type="button" className="btn btn--stamp product__back" onClick={onBack}>← Назад в каталог</button>
      <div className="product__grid">
        <div className="product__photo torn torn--2">
          <GarmentPhoto kind={v.garment} bg={v.bg} w1={v.w1} w2={v.w2} />
        </div>
        <div className="product__info">
          <h1>{product.name}</h1>
          <RoughLine />
          <p className="product__price">{formatPrice(product.price)}</p>
          <p className="product__desc">{product.description.toUpperCase()}</p>
          <p className="product__stock">В наличии: {product.stock} шт.</p>
          <label className="product__field">
            Размер
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <button type="button" className="btn btn--stamp product__add" onClick={() => onAdd(product.id, size)}>Добавить в корзину</button>
        </div>
      </div>
    </section>
  )
}

export function CartScreen({ cartItems, onChangeQty, onRemove, onCheckout, onCatalog }) {
  const total = cartItems.reduce((sum, x) => sum + x.product.price * x.item.qty, 0)
  return (
    <section className="cart">
      <div className="section-head"><h1>Корзина</h1></div>
      <RoughLine />
      {cartItems.length === 0 ? (
        <div className="cart__panel">
          <p className="cart__empty">Корзина пуста</p>
          <button type="button" className="btn btn--stamp" onClick={onCatalog}>Перейти в каталог</button>
        </div>
      ) : (
        <>
          <ul className="cart__list">
            {cartItems.map(({ product, item }) => {
              const v = getVisual(product.id)
              return (
                <li className="cart__item" key={product.id}>
                  <div className="cart__thumb">
                    <GarmentPhoto kind={v.garment} bg={v.bg} w1={v.w1} w2={v.w2} />
                  </div>
                  <div className="cart__info">
                    <span className="cart__name">{product.name}</span>
                    {item.size && <span className="cart__size">размер: {item.size}</span>}
                  </div>
                  <Counter qty={item.qty} onChange={(d) => onChangeQty(product.id, d)} />
                  <span className="cart__price">{formatPrice(product.price * item.qty)}</span>
                  <button type="button" className="cart__remove" onClick={() => onRemove(product.id)}>Удалить</button>
                </li>
              )
            })}
          </ul>
          <div className="cart__total"><span>ИТОГО:</span><span>{formatPrice(total)}</span></div>
          <button type="button" className="btn btn--stamp btn--filled cart__checkout" onClick={onCheckout}>Перейти к оформлению</button>
        </>
      )}
    </section>
  )
}

export function SizeModal({ product, onClose, onConfirm }) {
  const [size, setSize] = useState(product.sizes[1] || product.sizes[0] || 'M')
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal__title">Выбор размера</h2>
        <p className="modal__product">{product.name}</p>
        <div className="modal__sizes">
          {product.sizes.map((s) => (
            <button key={s} type="button" className={size === s ? 'size-btn size-btn--active' : 'size-btn'} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>
        <p className="modal__hint">в наличии: {product.stock} шт.</p>
        <div className="modal__actions">
          <button type="button" className="btn btn--stamp modal__cancel" onClick={onClose}>Отмена</button>
          <button type="button" className="btn btn--stamp btn--filled" onClick={() => onConfirm(product.id, size)}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  )
}
