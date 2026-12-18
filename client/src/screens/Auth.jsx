import { useState } from 'react'
import { apiPost } from '../api.js'
import { RoughLine } from './Shop.jsx'

export function LoginScreen({ onBack, onLoggedIn }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setMessage('')
    setBusy(true)
    try {
      const data = await apiPost('/api/auth/login', form)
      onLoggedIn(data.user)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="checkout">
      <div className="section-head"><h1>Вход в аккаунт</h1></div>
      <RoughLine />
      <form className="panel form form--narrow" onSubmit={submit}>
        <label className="form__field">
          Email
          <input type="email" value={form.email} placeholder="admin@homebless.ru"
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="form__field">
          Пароль
          <input type="password" value={form.password} placeholder="••••••••"
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        {message && <p className="form__error">{message}</p>}
        <div className="form__actions">
          <button type="button" className="btn btn--stamp modal__cancel" onClick={onBack}>Назад</button>
          <button type="submit" className="btn btn--stamp btn--filled" disabled={busy}>
            {busy ? 'Вход…' : 'Войти'}
          </button>
        </div>
      </form>
    </section>
  )
}
