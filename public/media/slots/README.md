# Слоты для лёгких видео-анимаций (Yandex Object Storage)

Положи сюда файлы — сайт **автоматически** подхватит их в соответствующие стеклянные окна (без единого лишнего запроса, пока папка пустая).

## Имена файлов (поддерживаются `.webm` и `.mp4`)
| Окно на главной | Имя файла |
| :--- | :--- |
| 01 · SteamOS / Win (`Deck · Ally · Legion · GPD · AYANEO Win / AYN Loki`) | `x86-handheld.mp4` или `x86-handheld.webm` |
| 02 · Android-консоли (`AYN Odin · AYANEO Pocket · Retroid · Anbernic RG`) | `android.mp4` или `android.webm` |
| 03 · Linux-консоли (`Anbernic XX · TrimUI · Miyoo`) | `linux.mp4` или `linux.webm` |
| 04 · Nintendo Switch (`OLED · Lite · v1 / v2`) | `switch.mp4` или `switch.webm` |
| 05 · PS Vita / PSP (`Vita 1000/2000 · PSP 1–3k`) | `vita.mp4` или `vita.webm` |
| 06 · Nintendo 3DS (`3DS · New 3DS XL · 2DS`) | `n3ds.mp4` или `n3ds.webm` |
| Блок «Удалённо» (справа) | `remote.mp4` или `remote.webm` |

> Пока файл для слота не добавлен, карточка автоматически показывает лёгкую процедурную анимацию (`SlotCanvas.astro`), подстраивающуюся под цвета темы и `ColorLab`.

## Оптимальные параметры (чтобы летало и почти не весило)
- Формат: **`WebM (VP9)`** (приоритет) + **`MP4 (H.264)`** как fallback для Safari/iOS.
- Разрешение: **`720×1200`** (пропорция 9:15) или **`540×900`**.
- Длительность: бесшовный цикл **`4–8 секунд`**.
- Звук: **удалить (`-an`)**.
- Целевой вес одного ролика: **`0.5–1.5 МБ`** (6 роликов = ~5–9 МБ всего).

## Команда сжатия через ffmpeg (пример)
```powershell
# Лёгкий MP4 H.264 без звука, faststart для мгновенного старта в Yandex S3
ffmpeg -i input.mov -an -vf "scale=720:-2" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart steam-deck.mp4

# Ещё легче — WebM VP9
ffmpeg -i input.mov -an -vf "scale=720:-2" -c:v libvpx-vp9 -crf 36 -b:v 0 steam-deck.webm
```
