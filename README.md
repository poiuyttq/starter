# Стартовое состояние: почти готовый Next.js-проект

Блог и чат на App Router, RSC, route handlers, SSE и **PostgreSQL**. Нужно дописать **3 небольшие функции** — 20–40 минут.

## Репозиторий

- **origin:** https://github.com/pet4ru/starter
- `main` — готовый проект (final)
- `develop` — этот стартер (задания)
- ветка команды создаётся от `develop`:

```bash
git checkout develop
git checkout -b intensive-2026-a-alpha
git push -u origin intensive-2026-a-alpha
```

## Что готово

> CI на `main` красный **намеренно**: 9 тестов падают, пока не реализованы три функции. Это и есть задания.

- Страницы `/`, `/posts/[id]`, `/chat`; API-роуты; валидация zod; SSE-поток.
- Слой БД на `pg`: пул, ленивое создание схемы, запросы (`lib/db.ts`, `lib/store.ts`).
- Тесты: `npm test` (сейчас **красные** — это задачи).
- CI, Dockerfile, compose (dev — только БД, prod — db + web), приёмка и деплой — готовы.

## Запуск

```bash
npm i
npm run dev        # http://localhost:3000
```

Локально: **http://localhost:3000**. Общий стенд: **http://pet4ru-starter.tech:3000/**. В исходном `develop` четыре из девяти базовых тестов падают до реализации задач.

Всё в контейнерах (прод): `docker compose -f compose.prod.yml up -d --build`.

## Что реализовано

- App Router: `/`, `/posts/[id]`, `/chat`.
- Server Components читают данные напрямую (`lib/store`).
- Route handlers: `GET/POST /api/posts`, `GET/DELETE /api/posts/[id]`, `GET/POST /api/chat`, SSE `/api/chat/stream`.
- Валидация zod, коды 200/201/204/400/404.
- Чат: SSE + `EventSource`, история из файла.

## Фича Эпсилон: сортировка постов

На главной странице можно сортировать посты по дате (по умолчанию, новые сверху) или по заголовку. Выбор сохраняется в параметре URL `sort`; допустимые значения — `date` и `title`, неизвестные значения возвращают сортировку по дате. API поддерживает те же параметры, например `GET /api/posts?sort=title`.

## Проверки

```bash
npm test           # 9 базовых тестов и 3 теста сортировки
npm run typecheck
npm run build
```

## Ограничения

JSON-хранилище (`data/db.json`), один инстанс SSE, без авторизации.
