# Handycor — handycor.com

Сайт компании Handycor. Кастомный декор для отелей, ресторанов и прибрежных объектов.

---

## Стек

- **Bun** — runtime
- **Vite + React** — фронтенд (SPA)
- **Hono** — бэкенд (API)
- **Runable** — хостинг (runable.site → handycor.com)
- **GitHub** — репо: `worldsurfheritage/handycor`

---

## Домен

- **Домен**: `handycor.com`
- **Реєстратор**: imena.ua
- **DNS**: Cloudflare
  - NS: `gabe.ns.cloudflare.com` + `maxine.ns.cloudflare.com`
  - A-записи: `104.18.6.116` + `104.18.7.116` (DNS only, без прокси)
- **Runable custom domain**: подключён через Dashboard → Website settings

---

## Структура страниц

```
/                          → index.tsx          — главная
/decorative-surfboards     → decorative-surfboards.tsx
/ocean-lighting            → ocean-lighting.tsx
/shower-panels             → shower-panels.tsx
/surf-life                 → surf-life.tsx       — Showers / Mirrors / Billiard Lights
/our-work                  → our-work.tsx
/design-guide              → design-guide.tsx
/design-guide/:slug        → design-guide-article.tsx
/journal                   → journal.tsx
/journal/:slug             → journal-article.tsx
/contact                   → contact.tsx
```

Роутинг: `packages/web/src/web/app.tsx`

---

## Компоненты

- `SEO.tsx` — мета-теги, canonical, JSON-LD (Organization + OfferCatalog + aggregateRating)
- `Navbar.tsx` — навигация
- `Footer.tsx` — подвал
- `provider.tsx` — обёртка

---

## Фото / медиа

Все статические файлы в `packages/web/public/`:

```
/products/          — фото продуктов (p1.jpg–p21.jpg + именованные)
/surf-life/         — mirror-1,2,3.jpg + billiard-1..5.jpg + shower-hero.jpg
/work/              — кейсы (Johnny Mangos, Midtown, Ten Prime, Vampire Penguin)
/journal/           — фото для статей журнала
/og-image.png       — OG-изображение
/handycor-logo.jpg  — логотип
/logo.jpg           — логотип (альтернативный)
/favicon.ico
```

---

## SEO

### Canonical URLs
Везде `https://handycor.com/...` (было `probing-salute424.runable.site` — заменено)

### JSON-LD
- **Главная / SEO.tsx**: Organization + OfferCatalog + aggregateRating
- **Страницы продуктов**: Product + Offer + hasMerchantReturnPolicy + shippingDetails + review + aggregateRating
- **Журнал**: Article + author (Igor Bilous) + mainEntityOfPage

### Sitemap
`packages/web/public/sitemap.xml` — все страницы включая journal и surf-life.
Отправлен в Google Search Console.

### robots.txt
`packages/web/public/robots.txt` — стандартный, Sitemap указан.

---

## Google Analytics GA4

Measurement ID: **G-3SN28P8ZJP**
Прописан в `packages/web/index.html` в `<head>`.

---

## Google Search Console

Подключён для `handycor.com`. Верификация через DNS TXT (автоматически через Cloudflare).

---

## Журнал (Journal)

Статьи в `journal-article.tsx`. Текущие слаги:
- `why-guests-photograph-hotel-interiors`
- `the-one-piece-philosophy`
- `surf-culture-and-hospitality-design`

Автор: **Igor Bilous**

---

## Surf Life страница (`/surf-life`)

Три секции:
1. **Indoor & Outdoor Showers** — фото: `shower-hero.jpg`
2. **Surfboard Mirrors** — фото: `mirror-1.jpg`, `mirror-2.jpg`, `mirror-3.jpg`
3. **Billiard Lights** — фото: `billiard-1.jpg` … `billiard-5.jpg`

---

## Деплой

Сайт деплоится автоматически через Runable при пуше в `main`.

### Git команды
```bash
# Настроить токен
source /home/user/.env.github
git remote set-url origin https://${GITHUB_TOKEN}@github.com/worldsurfheritage/handycor.git

# Пушить
git add .
git -c user.email="igor@handycor.com" -c user.name="Igor Bilous" commit -m "..."
git push origin main
```

### Бэкап репо
`worldsurfheritage/handycor-kopiya-110526`

```bash
git push backup main --force
git push backup refs/tags/KOPIYA-XXXXXX:refs/tags/KOPIYA-XXXXXX --force
```

Теги бэкапов: `KOPIYA-120526`, `KOPIYA-130526`

---

## Dev сервер (Runable sandbox)

```bash
# Запустить
cd /home/user/handycor
tmux new -s handycor
bun run dev

# Адрес
http://169.254.0.21:4200
```

---

## Что нужно доделать

- [ ] Заменить фото на сайте (несоответствия в продуктах)
- [ ] Дождаться индексации Google (journal страницы)
- [ ] Проверить GA4 Realtime

---

## Контакты проекта

- **Автор**: Igor Bilous
- **Email**: igor@handycor.com
- **GitHub org**: worldsurfheritage
