import { useState } from 'react'
import { apiPost } from '../api.js'
import { formatPrice } from '../visuals.js'
import { RoughLine } from './Shop.jsx'

export function CheckoutForm({ cartItems, onBack, onCreated }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const total = cartItems.reduce((sum, x) => sum + x.product.price * x.item.qty, 0)

  const submit = async (e) => {
    e.preventDefault()
    setErrors({})
    setMessage('')
    setBusy(true)
    try {
      const order = await apiPost('/api/orders', {
        customer: form,
        items: cartItems.map(({ product, item }) => ({ product_id: product.id, size: item.size, qty: item.qty })),
      })
      onCreated(order)
    } catch (err) {
      setErrors(err.fields || {})
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  const field = (key, label, placeholder, type = 'text') => (
    <label className="form__field">
      {label}
      <input type={type} value={form[key]} placeholder={placeholder}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      {errors[key] && <span className="form__error">{errors[key]}</span>}
    </label>
  )

  return (
    <section className="checkout">
      <div className="section-head"><h1>Оформление заказа</h1></div>
      <RoughLine />
      <div className="checkout__grid">
        <form className="panel form" onSubmit={submit}>
          <h2 className="panel__title">Данные для заявки</h2>
          {field('name', 'ФИО', 'Иванов Иван Иванович')}
          {field('phone', 'Телефон', '+7 913 000-00-00', 'tel')}
          {field('email', 'Email', 'ivan@example.ru', 'email')}
          {field('address', 'Адрес доставки', 'г. Новосибирск, ул. Ломоносова, 56')}
          {errors.items && <p className="form__error">{errors.items}</p>}
          {message && <p className="form__message">{message}</p>}
          <div className="form__actions">
            <button type="button" className="btn btn--stamp modal__cancel" onClick={onBack}>Назад в корзину</button>
            <button type="submit" className="btn btn--stamp btn--filled" disabled={busy}>
              {busy ? 'Сохранение…' : 'Оформить заявку'}
            </button>
          </div>
        </form>
        <div className="panel">
          <h2 className="panel__title">Состав заказа</h2>
          <ul className="summary">
            {cartItems.map(({ product, item }) => (
              <li key={product.id}>
                <span>{product.name} · {item.size} · {item.qty} шт.</span>
                <span>{formatPrice(product.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="summary__total"><span>ИТОГО:</span><span>{formatPrice(total)}</span></div>
        </div>
      </div>
    </section>
  )
}

export function PaymentScreen({ order, onPaid, onCatalog }) {
  const [card, setCard] = useState({ card_number: '', exp_month: '', exp_year: '', cvc: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setErrors({})
    setMessage('')
    setBusy(true)
    try {
      const res = await apiPost('/api/payments', {
        order_id: order.order_id,
        card_number: card.card_number,
        exp_month: Number(card.exp_month),
        exp_year: Number(card.exp_year),
        cvc: card.cvc,
      })
      onPaid(res)
    } catch (err) {
      setErrors(err.fields || {})
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="checkout">
      <div className="section-head"><h1>Оплата заказа</h1></div>
      <RoughLine />
      <div className="checkout__grid">
        <form className="panel form" onSubmit={submit}>
          <h2 className="panel__title">Эмулятор платёжного шлюза</h2>
          <p className="panel__hint">Заказ №{order.order_id} · к оплате <strong>{formatPrice(order.total_amount)}</strong></p>
          <label className="form__field">
            Номер карты
            <input value={card.card_number} placeholder="4242 4242 4242 4242"
              onChange={(e) => setCard({ ...card, card_number: e.target.value })} />
            {errors.card_number && <span className="form__error">{errors.card_number}</span>}
          </label>
          <div className="form__row">
            <label className="form__field">
              Месяц
              <input value={card.exp_month} placeholder="12" onChange={(e) => setCard({ ...card, exp_month: e.target.value })} />
              {errors.exp_month && <span className="form__error">{errors.exp_month}</span>}
            </label>
            <label className="form__field">
              Год
              <input value={card.exp_year} placeholder="2028" onChange={(e) => setCard({ ...card, exp_year: e.target.value })} />
              {errors.exp_year && <span className="form__error">{errors.exp_year}</span>}
            </label>
            <label className="form__field">
              CVC
              <input value={card.cvc} placeholder="123" onChange={(e) => setCard({ ...card, cvc: e.target.value })} />
              {errors.cvc && <span className="form__error">{errors.cvc}</span>}
            </label>
          </div>
          {message && <p className="form__error">{message}</p>}
          <button type="submit" className="btn btn--stamp btn--filled" disabled={busy}>
            {busy ? 'Обработка…' : 'Оплатить'}
          </button>
        </form>
        <div className="panel">
          <h2 className="panel__title">Тестовые карты</h2>
          <ul className="summary summary--col">
            <li><code>4242 4242 4242 4242</code> — успешная оплата</li>
            <li><code>4000 0000 0000 0002</code> — отказ эмитента</li>
          </ul>
          <p className="panel__hint">Реальные денежные средства не списываются.</p>
          <button type="button" className="btn btn--stamp modal__cancel" onClick={onCatalog}>Оплатить позже</button>
        </div>
      </div>
    </section>
  )
}

export function OrderSuccess({ order, payment, onCatalog }) {
  return (
    <section className="checkout">
      <div className="section-head"><h1>Заказ оформлен</h1></div>
      <RoughLine />
      <div className="cart__panel">
        <p className="cart__done">Заказ №{order.order_id} оплачен!</p>
        <p className="cart__done-sub">платёж #{payment.payment_id} · карта •••• {payment.card_last4} · сумма {formatPrice(order.total_amount)}</p>
        <button type="button" className="btn btn--stamp btn--filled" onClick={onCatalog}>Перейти в каталог</button>
      </div>
    </section>
  )
}
