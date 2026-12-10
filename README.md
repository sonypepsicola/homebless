# homebless

Сайт бренда одежды homebless: гендерно-нейтральная одежда в эстетике честной небрежности.

## Стек

- **Фронтенд** — React + Vite (`client/`), dev-сервер на http://localhost:5173
- **Бэкенд** — Node.js + Express (`server/`), API на http://localhost:3000
- Vite проксирует запросы `/api/*` на бэкенд, поэтому фронт обращается к API по относительному пути `/api`

## Требования

- Node.js LTS (ставится через [nvm](https://github.com/nvm-sh/nvm): `nvm install --lts`)

## Запуск

```bash
npm run install:all   # установить зависимости (первый раз)
npm run dev           # запустить фронтенд и бэкенд одной командой
```

Отдельно, если нужно:

```bash
npm run dev:client    # только фронтенд (localhost:5173)
npm run dev:server    # только бэкенд (localhost:3000)
```

Проверка API: открыть http://localhost:3000/api/health — должен вернуться JSON `{ "status": "ok", "service": "homebless-api" }`.

## Структура

```
site/
├── client/        # React-приложение (Vite)
│   └── src/
│       └── App.jsx   # главная страница-заготовка
├── server/        # Express API
│   └── index.js      # маршруты /api/*
├── package.json   # корневые скрипты (npm run dev)
└── README.md
```

## API

| Метод | Путь           | Описание                       |
| ----- | -------------- | ------------------------------ |
| GET   | `/api/health`  | Проверка работы API            |
| GET   | `/api/products` | Список товаров (заглушка, пока пустой) |
