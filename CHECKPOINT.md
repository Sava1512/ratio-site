# CHECKPOINT v5 — `site_video_lab` (8 ВИДЕО + ВСЕ СТРАНИЦЫ В СТЕКЛЕ)

> Дата: `2026-12-26` | Порт: **`4324`** (`http://127.0.0.1:4324/`) | Статус: **ЗАФИКСИРОВАН**
> Репозиторий: **https://github.com/Sava1512/ratio-site** | Живой GitHub Pages: **https://sava1512.github.io/ratio-site/**
> Тег Git: **`checkpoint-v5`** (предыдущие: `checkpoint-v4`, `checkpoint-v3`, `checkpoint-v2`, v1 в `site_main_ps3/` на `4323`)

## Что добавлено после Checkpoint v4
- **2 новых отдельных студийных видео по официальным референсам (итого `8` шт., `1.55 MB`):**
  - `gpd.mp4` (`232.7 KB`, открытый GPD Win 4 + физическая QWERTY-клавиатура, `Windows | Gamepad`).
  - `ayaneo.mp4` (`106.2 KB`, точный AYANEO 2S Starry Black + 2.5D стекло + кольца стиков, `Windows | Android`).
- **Единые бесшовные рамки для всех 8 видео:** `inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); object-fit: cover; opacity: 1;` + чистая `1px` обводка через `::after` поверх видео (проверено на `1.0×` и `1.25×` DPR, 0 щелей и полос).
- **Все внутренние страницы в `Aurora Emerald × Liquid Glass` (78 страниц):**
  - `/devices/`, `/devices/[slug]/` (`gpd` и `ayaneo` разделены), `/remote/`, `/journal/`, `/journal/[slug]/`, `/services/`, `/services/[device]/[service]/`, `/contacts/`, `/about/`, `/reviews/`, `/knowledge/`, `/knowledge/[slug]/`.
  - Убраны выделения «Основное направление» / `Приоритет` / `Главный фокус` и все упоминания «ревизий».
  - На главной добавлены `#faq` (аккордеон на 5 вопросов) и финальный CTA.
- **Dev-фикс:** добавлен `server.fs.allow` в `astro.config.mjs` (шрифты без 403 в локалке).
- **Чистота:** `AVITO_LEAKS=0`, `OLD_PRICE_LEAKS=0`, `PAGE_ERRORS=0`, билд `78 стр.` за `2.07s`.

## Быстрый откат
```powershell
cd c:\Projects\SEO_Avito\site_video_lab
git checkout checkpoint-v5
```
