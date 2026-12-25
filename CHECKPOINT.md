# CHECKPOINT v6 — `site_video_lab` (АУДИТ + РЕДТИМ + ПРОД-ПОДГОТОВКА)

> Дата: `2026-12-26` | Порт: **`4324`** (`http://127.0.0.1:4324/`) | Статус: **ЗАФИКСИРОВАН**
> Репозиторий: **https://github.com/Sava1512/ratio-site** | Живой GitHub Pages: **https://sava1512.github.io/ratio-site/**
> Тег Git: **`checkpoint-v6`** (предыдущие: `checkpoint-v5`, `checkpoint-v4`, `checkpoint-v3`, `checkpoint-v2`, v1 в `site_main_ps3/` на `4323`)

## Что добавлено после Checkpoint v5
- **Воронка и цены:**
  - Старые share-ссылки Telegram → `https://t.me/ratio_lab` (`85/85` ссылок, кликабельный `@ratio_lab` на `/contacts/`).
  - Новая услуга **`sticks-hall-effect`** (`Замена стиков (в т.ч. Hall Effect)`, `+11` страниц), добавлен **`R36S`**.
  - Синхронизированы цены в `EXP-037` (`3 000 ₽`), `EXP-042` (`5 500 ₽`) и `#remote` (`SteamOS`: `от 3 500 ₽ · Dual-boot 5 500 ₽`).
  - Добавлены район/доставка (`Васильевский остров`, `Яндекс Доставка`, `СДЭК`, `Авито Доставка`), пояснения по гарантии, безопасности `AnyDesk/RustDesk` и лицензии Windows 11.
  - Создана страница **`/privacy/`** (условия работы, гарантия и конфиденциальность).
- **Визуал и мобильный UX:**
  - 8 ярких `poster`-кадров (`public/media/slots/posters/`) с плавным cross-fade в видео и `preload="metadata"` (AYANEO до ховера: `luma 4.5 → 9.7`), очищены теги `Google` из `.mp4`.
  - Затемнена шапка `.head-pill` (`rgba(6, 12, 20, 0.88)`) и сделано непрозрачным мобильное меню `.mob-panel` (`#070d15`, закрытие по клику мимо/`Escape`/ссылке).
  - В Hero убран дубль бейджа `RATIO`, разделены CTA (`Оформить заявку` / `Выбрать консоль ↓` / `Цены`), добавлены точки мобильной карусели, скрыто `навести →` на таче, расширен `#faq`, увеличены тач-зоны.
- **SEO, скорость и безопасность:**
  - `public/og-image.jpg` (`1200×630`, `0/90` страниц без `og:image`), динамический `src/pages/robots.txt.ts` (проверен под `ASTRO_BASE=/ratio-site`).
  - Убраны `прошивки`, `ревизия`/`ревизии`, строки «Шаблон публикации», `aria-live` с ротатора, локальные Windows-пути из `astro.config.mjs`.
  - Убрана загрузка `SlotCanvas` и сборка `ColorLab`, шрифты обрезаны до `cyrillic + latin` (`508.2 → 110.8 KB`, **`−78%`**; JS главной `54.1 → 24.1 KB`, **`−55%`**).
  - Безопасный DOM вместо `innerHTML` в пульте, экранирование `<` в JSON-LD, `referrer`, `theme-color`, `rel="noopener noreferrer"`.
- **Чистота:** `90 стр. за 1.17s`, `broken_links=0`, `broken_assets=0`, `tg_share_links=0`, `missing_og_image=0`, `прошив*=0`, `ревизи*=0`, `шаблон*=0`.

## Перед выкладкой на хостинг
1. Проверить реальный Telegram `@ratio_lab` (`src/data/catalog.ts:11–12`).
2. Синхронизировать цены в `listing_ready_to_paste.md` с сайтом.
3. Вернуть `avitoUrl`, боевой домен в `astro.config.mjs`, Метрику, заменить шаблонные `EXP-*`/Bento-фото (и при желании переснять `gpd.mp4`), собрать `npm run build:s3` и настроить `CSP`/`HSTS`/`X-Content-Type-Options` на CDN/Nginx.

## Быстрый откат
```powershell
cd c:\Projects\SEO_Avito\site_video_lab
git checkout checkpoint-v6
```
