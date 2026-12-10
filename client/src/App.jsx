import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState(null)

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setApiStatus(data))
      .catch(() => setApiStatus({ error: 'API недоступен' }))
  }, [])

  return (
    <main className="page">
      <h1>homebless</h1>
      <p className="tagline">
        Гендерно-нейтральная одежда в эстетике честной небрежности.
        Сайт в разработке.
      </p>
      <p className="status">
        API:{' '}
        {apiStatus === null
          ? 'проверка…'
          : apiStatus.status === 'ok'
            ? `подключено (${apiStatus.service})`
            : apiStatus.error}
      </p>
    </main>
  )
}

export default App
