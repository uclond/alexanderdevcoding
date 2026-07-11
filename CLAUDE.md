@AGENTS.md

# alexanderdevcoding — портфолио-сайт

Личный портфолио-сайт для публикации на домене alexanderdevcoding. Витрина для клиентов с фриланс-площадок (Kwork/FL.ru/Upwork) — показывает реальные проекты, а не выдуманные кейсы. Визуальный стиль — тёмная тема в духе Apple/космоса: звёздное небо, туманности-градиенты, стеклянные карточки, крупная типографика.

## Стек

- Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4
- Без UI-библиотек и иконных пакетов — свои SVG-иконки в `src/components/icons.tsx`
- Цветовые токены и шрифты — `src/app/globals.css` (`@theme` блок)

## Команды

```
npm run dev     # разработка (Turbopack)
npm run build   # статическая сборка (output: export) в out/
npm run lint    # eslint
```

Сайт собирается как **статический экспорт** (`output: "export"` в `next.config.ts`) — хостится на GitHub Pages, сервер Node не нужен, `npm run start` не используется в проде.

## Деплой (GitHub Pages)

- Живёт в отдельном **публичном** репозитории (не в приватном `ClaudeDekstop`) — `deploy.yml` пушит только код этого сайта, без остальных проектов воркспейса.
- `.github/workflows/deploy.yml` — при пуше в `main` собирает статику (`GITHUB_PAGES=true npm run build`) и публикует через `actions/deploy-pages`. Ручной запуск — `workflow_dispatch`.
- `src/lib/base-path.ts` — единственный источник правды для basePath (`/alexanderdevcoding` при `GITHUB_PAGES=true`, иначе пусто для локальной разработки). **Next.js не префиксует basePath автоматически для `next/image` src при `images.unoptimized: true`** (баг/особенность статического экспорта) — поэтому каждый `<Image src=...>` для локальной картинки вручную оборачивается в `withBasePath()` (см. `ProjectCard.tsx`, `work/[slug]/page.tsx`). То же самое коснулось favicon — файловая конвенция `icon.tsx` генерирует `<link rel="icon" href="/icon?hash">` БЕЗ basePath и не работает в статическом экспорте с basePath; заменено на статический `public/favicon.png` (сгенерирован через `scripts/favicon-source.html` + Playwright-скриншот) и явный `metadata.icons` с `withBasePath()`.
- `serve-static-check.mjs` — локальный сервер, эмулирующий GitHub Pages (раздаёт `out/` под префиксом `/alexanderdevcoding/`). Гонять `GITHUB_PAGES=true npm run build && node serve-static-check.mjs`, открывать `http://localhost:4650/alexanderdevcoding/` **до** каждого пуша — так нашлись обе basePath-проблемы выше, обычный `next dev` их не показывает (там basePath пустой).
- Кастомный домен `alexanderdevcoding` пока не подключен (нет доступа к DNS пользователя) — сайт живёт на `https://<github-username>.github.io/alexanderdevcoding/`. Подключение домена: добавить файл `public/CNAME` с доменом + настроить A/CNAME записи у регистратора — тогда `basePath` тоже нужно будет убрать (сайт с кастомным доменом обычно на корне).

## Структура

- `src/lib/projects.ts` — единственный источник данных о проектах портфолио (карточки на главной + детальные страницы `/work/[slug]`). Добавление нового кейса — это добавление одного объекта в массив `projects`, без правки шаблона страницы.
- `src/app/work/[slug]/page.tsx` — общий шаблон детальной страницы кейса (generateStaticParams из `projects.ts`). Не создавать бесповоротно отдельные страницы под каждый проект — шаблон уже данными-управляемый.
- `src/lib/site-config.ts` — контакты (email/telegram). **email и telegram — плейсхолдеры, требуют проверки/замены пользователем перед публикацией** (email взят из аккаунта Claude, telegram не указан).
- `src/components/Starfield.tsx` — фон со звёздами и туманностями, детерминированный seeded RNG (не `Math.random()` — иначе гидратация разъедется между сервером и клиентом).

## Реальные скриншоты проектов

`public/images/work/*.png` — реальные скриншоты (Playwright, продакшен-сборка каждого проекта, без dev-оверлея Next.js):
- `topsvaya.png`, `vantage-crm.png`, `pulse-analytics.png` — сняты напрямую с `npm run build && npm run start` соответствующих проектов.
- `listing-monitor-bot.png`, `catalog-to-excel.png`, `landing-demo.png` — переиспользованы из `../portfolio-demos/*/output/*.png` (уже существовавшие реальные скриншоты).
- `api-integration-demo.png` — т.к. у этого демо нет визуального UI (Node-скрипт, шлёт текст в Telegram), собран HTML-мокап в стиле Telegram-чата (`../portfolio-demos/api-integration-demo/output/mockup.html`) с **реальными** данными, полученными live-запросом к Open-Meteo и exchangerate-api.com в момент сборки (не выдуманные числа).

Если пересобирать скриншоты заново — предпочитать прод-сборку (`next build && next start`), не dev-сервер: dev-режим рисует плавающую кнопку "Next.js Dev Tools" поверх интерфейса, которая попадает в скриншот.

## Конвенции

- Разделы главной — отдельные компоненты в `src/components/`, собираются в `src/app/page.tsx` (см. корневой `CLAUDE.md` воркспейса — тот же паттерн, что в `topsvaya`).
- Мобильное меню (`Header.tsx`) — сплошной непрозрачный фон (`bg-bg-elevated/95` + `backdrop-blur-xl`), НЕ класс `.glass` — на мобильном дропдаун перекрывает hero-текст, и полупрозрачный `.glass` (задуманный для карточек поверх однотонного тёмного фона) даёт нечитаемую кашу из текста заголовка сквозь меню. Это уже находили и чинили один раз (2026-07-11).
- Контакты (email/telegram в `site-config.ts`) — **не публиковать без проверки пользователем**, см. TODO в файле.

## Статус

Реализовано: главная (Hero, Возможности, Работы, Процесс, Контакты), детальные страницы кейсов, все 7 карточек портфолио с реальными скриншотами, статический favicon, деплой на GitHub Pages через Actions. Не сделано: кастомный домен (нужны доступы пользователя к DNS — не в скоупе этой сессии), реальные контакты в `site-config.ts` (email/telegram всё ещё плейсхолдеры).
