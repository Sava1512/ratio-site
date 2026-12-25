# CHECKPOINT v4 — `site_video_lab` (ИНЖЕНЕРНЫЙ ПРАЙС + СИНХРОННЫЕ ЦЕНЫ)

> Дата: `2026-12-25` | Порт: **`4324`** (`http://127.0.0.1:4324/`) | Статус: **ЗАФИКСИРОВАН**
> Репозиторий: **https://github.com/Sava1512/ratio-site** | Живой GitHub Pages: **https://sava1512.github.io/ratio-site/**
> Тег Git: **`checkpoint-v4`** (предыдущие: `checkpoint-v3`, `checkpoint-v2`, v1 в `site_main_ps3/` на `4323`)

## Что добавлено после Checkpoint v3
- **Прайс `#pricing` (Вариант 2 — инженерная сервисная карта):**
  - Вместо SaaS-галочек — строки «услуга — цена справа» моноширинным шрифтом, подписи `за сессию` / `под ключ` / `по смете` рядом с ценой, все 3 CTA в ровный ряд снизу, чистая сноска `*`.
  - Ссылка **`6 500 ₽ →`** ведёт на кейс `/journal/exp-041-steam-deck-lcd-ssd-to/`, а **`Собрать заявку ниже ↓`** прокручивает к `#remote`.
- **Единые актуальные цены без демпинга** (`index.astro`, `catalog.ts`, `exp-041-steam-deck-lcd-ssd-to.md`, `OLD_PRICE_LEAKS=0`):
  - Linux (`Anbernic · TrimUI · Miyoo`): `от 2 500 ₽`
  - Android (`Retroid · Odin · RG`): `от 3 000 ₽`
  - SteamOS / Win (`Deck · Ally · GPD`): `от 3 500 ₽`
  - Dual-boot SteamOS + Win 11: `5 500 ₽`
  - Замена SSD 2230: `от 3 500 ₽*` (кейс SSD + ТО: `6 500 ₽`)
  - ТО охлаждения и чистка: `3 500 ₽`
  - Замена АКБ: `от 3 500 ₽*` (`3 500 – 5 500 ₽` в каталоге)
- **Уборка форков:** удалены 7 временных форков (`prototype-*`, `ratio-site-ps3`, `site_remote_lab`, `site_pricing_lab`), освобождены порты `4322`/`4325`.

## Быстрый откат
```powershell
cd c:\Projects\SEO_Avito\site_video_lab
git checkout checkpoint-v4
```
