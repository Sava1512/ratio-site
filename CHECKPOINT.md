# CHECKPOINT v2 — `site_video_lab` (СТАБИЛЬНЫЙ ВИДЕО-РЕЛИЗ)

> Дата: `2026-12-24` | Порт: **`4324`** (`http://127.0.0.1:4324/`) | Статус: **ЗАФИКСИРОВАН**
> Репозиторий: **https://github.com/Sava1512/ratio-site** | Живой GitHub Pages: **https://sava1512.github.io/ratio-site/**
> Тег Git: **`checkpoint-v2`** (базовый код: `c26b16f`, деплой `51421844846` — `success`)

Предыдущий чекпоинт v1 (`site_main_ps3/`, порт `4323`, canvas-версия с реальной ссылкой Авито `7445543062`) сохранён отдельно и не тронут.

## Что зафиксировано в Checkpoint v2
- **Тема и стекло:** `Aurora Emerald` зафиксирована по умолчанию (`SHOW_DESIGN_LABS = false`, отладочные кнопки и переключатель тем скрыты, `color-scheme: dark`). Матовое жидкое стекло `backdrop-filter: blur(14px) saturate(135%)` с одной чистой 1px рамкой (`border: 1px solid rgba(255,255,255,0.22)` + `clip-path: inset(0 round 26px)` — без двойных линий и квадратных углов на Android/iOS).
- **Hero-ротатор:** непрерывный односторонний бесшовный градиент (`90°`, `200% 100%`, `linear`, `#b8fff3 → #2ce8df → #78beff → #b8fff3`, без отката назад). На мобиле (`≤ 720px`) бренды идут полным размером, сжимается только длинная фраза `«ПОРТАТИВНЫХ КОНСОЛЕЙ»` (`data-long="1"`).
- **XMB-волны (`PlasmaBg.astro`):**
  - `1.0×` WebGL (чёткие линии, `30 fps`), `powerPreference: 'default'`, яркость `intensity: 0.78–1.12`, `halo: 0.12–0.30`, `sheet: 0.08–0.22`, `offsetY: 0.46`, `parallax: 0.05`, `veil: 0.00`.
  - Авто-фоллбэк на **5 мягких шёлковых лент Canvas 2D** (4 аддитивных прохода) при `SwiftShader / software WebGL`.
  - Работают на **всех** страницах с плавной вертикальной протяжкой сверху вниз при скролле (`uScroll * 0.34`, инерция `0.09`); пауза только при скрытой вкладке (`visibilitychange`).
- **Сетка и поведение карточек:**
  - `≥ 741px` — жёсткая сетка **`3×2`** (`16 / 10.4`), `521–740px` — `2×3`, `≤ 520px` — full-bleed карусель `100vw` с мягким фейдом по краям (`mask-image: 7%`).
  - ПК (`hover: hover`): запуск строго по наведению мыши. Телефон/планшет (`hover: none`): автовоспроизведение активной карточки при пролистывании (`IntersectionObserver`).
- **6 единых студийных видео (`public/media/slots/`, итого `1.21 MB`, `960×540`, `24fps`, без аудио, цветокоррекция запечена — без CSS `filter`, `inset: -4%` без верхнего шва):**
  - `x86-handheld.mp4` (`Steam Deck OLED`) — `304.3 KB` (`crf 22`, ускорено до `4.4s`)
  - `android.mp4` (`Retroid Pocket 6`) — `251.2 KB` (`crf 17`)
  - `vita.mp4` (`PS Vita Slim PCH-2000`) — `250.9 KB` (`crf 17`)
  - `switch.mp4` (`Nintendo Switch OLED`) — `155.6 KB` (`crf 17`)
  - `n3ds.mp4` (`New Nintendo 3DS XL`) — `143.0 KB` (`crf 17`, `inset: -10%`, `scale: 0.91`, `origin: center 78%`)
  - `linux.mp4` (`Anbernic RG40XX H`) — `137.0 KB` (`crf 17`)
- **Приватность / демо-режим:** `avitoUrl: ''` (личная ссылка Авито временно убрана, `0` вхождений в репо и билде). Секретов, ключей и `.env` нет.

## Быстрый откат к чекпоинту
```powershell
cd c:\Projects\SEO_Avito\site_video_lab
git checkout checkpoint-v2
```

## Что осталось перед боевым релизом
- [ ] Вернуть реальный `avitoUrl` (и `telegramUrl`, домен в `astro.config.mjs`, счётчик Яндекс Метрики) в `src/data/catalog.ts`.
- [ ] При желании сгенерировать `remote.mp4` для блока «Удалённо» (`~4 кр.` в Flow).
- [ ] Заменить шаблонные кейсы `EXP-*` на реальные заказы.
- [ ] Собрать чистый бандл под Yandex Object Storage (`npm run build:s3`, без `ASTRO_BASE`).
