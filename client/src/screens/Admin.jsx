import { useEffect, useState } from 'react'
import { apiGet, apiPatch } from '../api.js'
import { formatPrice } from '../visuals.js'
import { RoughLine } from './Shop.jsx'

const STATUSES = ['pending', 'paid', 'processing', 'completed', 'cancelled']

export function AdminPanel({ onBack }) {
  const [stats, setStats] = useState(null)
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')

  const load = () => {
    Promise.all([apiGet('/api/admin/stats'), apiGet('/api/admin/orders'), apiGet('/api/admin/products')])
      .then(([s, o, p]) => { setStats(s); setOrders(o); setProducts(p) })
      .catch((err) => setError(err.message))
  }

  useEffect(load, [])

  const updateStatus = async (id, status) => {
    await apiPatch(`/api/admin/orders/${id}`, { status })
    load()
  }

  const updateProduct = async (id, patch) => {
    await apiPatch(`/api/admin/products/${id}`, patch)
    load()
  }

  return (
    <section className="admin">
      <div className="section-head">
        <h1>Админ-панель</h1>
        <button type="button" className="btn btn--stamp modal__cancel" onClick={onBack}>← В каталог</button>
      </div>
      <RoughLine />
      {error && <p className="form__error">{error}</p>}

      {stats && (
        <div className="admin__stats">
          <div className="panel"><span className="stat__label">Заказов</span><span className="stat__value">{stats.orders_count}</span></div>
          <div className="panel"><span className="stat__label">Выручка</span><span className="stat__value">{formatPrice(stats.revenue)}</span></div>
          <div className="panel"><span className="stat__label">Мало на складе</span><span className="stat__value">{stats.low_stock_count}</span></div>
        </div>
      )}

      <h2 className="admin__subtitle">Заказы ({orders.length})</h2>
      <div className="admin__table-wrap">
        <table className="admin__table">
          <thead>
            <tr><th>№</th><th>Клиент</th><th>Состав</th><th>Сумма</th><th>Оплата</th><th>Статус</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>{o.customer_name}<br /><small>{o.phone} · {o.email}</small></td>
                <td>{o.items.map((i) => `${i.name} (${i.size}×${i.qty})`).join(', ')}</td>
                <td>{formatPrice(o.total_amount)}</td>
                <td>{o.payment_status}</td>
                <td>
                  <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="admin__subtitle">Товары ({products.length})</h2>
      <div className="admin__table-wrap">
        <table className="admin__table">
          <thead><tr><th>Название</th><th>Цена, ₽</th><th>Остаток</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td><input type="number" defaultValue={p.price} id={`price-${p.id}`} /></td>
                <td><input type="number" defaultValue={p.stock} id={`stock-${p.id}`} /></td>
                <td>
                  <button type="button" className="btn btn--stamp"
                    onClick={() => updateProduct(p.id, {
                      price: Number(document.getElementById(`price-${p.id}`).value),
                      stock: Number(document.getElementById(`stock-${p.id}`).value),
                    })}>
                    Сохранить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
