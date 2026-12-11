# homebless

Сайт бренда одежды homebless: гендерно-нейтральная одежда в эстетике честной небрежности.

## Стек

- **Фронтенд** — React + Vite (`client/`), dev-сервер на http://localhost:5173
- **Бэкенд** — Node.js + Express (`server/`), API на http://localhost:3000
- **База данных** — PostgreSQL (Postgres.app), кластер с данными проекта в `server/db/data/`
- Vite проксирует запросы `/api/*` на бэкенд, поэтому фронт обращается к API по относительному пути `/api`

## Требования

- Node.js LTS (через [nvm](https://github.com/nvm-sh/nvm): `nvm install --lts`)
- PostgreSQL из [Postgres.app](https://postgresapp.com) (бинарники: `/Applications/Postgres.app/Contents/Versions/latest/bin`)

## Запуск

```bash
npm run install:all   # установить зависимости (первый раз)
npm run dev           # запустить фронтенд и бэкенд одной командой
```

Сайт открывается по локальному адресу **http://homebless.localhost:5173** (браузеры на Chromium резолвят `*.localhost` в 127.0.0.1 автоматически; классический адрес http://localhost:5173 тоже работает).

Отдельно, если нужно:

```bash
npm run dev:client    # только фронтенд (localhost:5173)
npm run dev:server    # только бэкенд (localhost:3000)
```

## База данных

Проект использует локальный кластер PostgreSQL, данные которого лежат в `server/db/data/` (в git не попадают).

Первичная инициализация (уже выполнена при настройке, приведено для справки):

```bash
PGBIN=/Applications/Postgres.app/Contents/Versions/latest/bin
$PGBIN/initdb -D server/db/data --auth=trust -U "$(whoami)"
$PGBIN/pg_ctl -D server/db/data -l server/db/postgres.log start
$PGBIN/createdb homebless
$PGBIN/psql -d homebless -f server/schema.sql
```

Управление кластером:

```bash
$PGBIN/pg_ctl -D server/db/data -l server/db/postgres.log start   # запустить
$PGBIN/pg_ctl -D server/db/data stop                               # остановить
```

Строка подключения задаётся в `server/.env` (образец — `server/.env.example`): `postgresql://localhost:5432/homebless`.

Проверка API: http://localhost:3000/api/health должен вернуть `{ "status": "ok", "service": "homebless-api", "db": "connected" }`.

## Структура

```
site/
├── client/        # React-приложение (Vite)
│   └── src/
│       └── App.jsx   # главная страница-заготовка
├── server/        # Express API
│   ├── index.js      # маршруты /api/*
│   ├── db.js         # подключение к PostgreSQL (pg)
│   ├── schema.sql    # схема БД
│   └── db/           # данные кластера PostgreSQL (в git не попадают)
├── package.json   # корневые скрипты (npm run dev)
└── README.md
```

## API

| Метод | Путь            | Описание                                  |
| ----- | --------------- | ----------------------------------------- |
| GET   | `/api/health`   | Проверка API и соединения с БД            |
| GET   | `/api/products` | Список товаров из таблицы `products`      |

## Таблицы БД

**products** — товары каталога:

| Поле        | Тип         | Описание                  |
| ----------- | ----------- | ------------------------- |
| id          | SERIAL, PK  | Идентификатор             |
| name        | VARCHAR(200)| Название (обязательно)    |
| price       | NUMERIC(10,2)| Цена в рублях (обязательно, ≥ 0) |
| category    | VARCHAR(100)| Категория                 |
| description | TEXT        | Описание                  |
| created_at  | TIMESTAMP   | Дата добавления           |
