# Пайплайн единого масштаба (`site_video_lab`, `1280×720`, `16:9`, `4 сек`, `360p`)

> **Золотой принцип:** никогда не просим нейронку «уменьшить» или «выровнять» консоль текстом.
> Сначала **жёстко фиксируем размер и центр пикселями** в `prepare_frames.ps1` → потом делаем одинаковый **`Relight`** → потом **`4-сек` Veo `Frames-to-Video`**.

---

## Пошаговый процесс (6 одинаковых видео)

### Шаг 1 — Положи 6 прямых картинок в `raw_refs\`
Любого размера, любого цвета и на любом ровном фоне (прозрачный/белый/чёрный):
- `x86-handheld.png` *(Steam Deck OLED — эталон уже готов в `raw_videos\ref_steam_deck_style.png`!)*
- `android.png` *(Retroid Pocket 6)*
- `linux.png` *(Anbernic RG40XX H или TrimUI Smart Pro)*
- `switch.png` *(Nintendo Switch OLED)*
- `vita.png` *(PS Vita 2000)*
- `n3ds.png` *(New Nintendo 3DS XL)*

### Шаг 2 — Выровнять все 6 по одной линейке (0 кредитов, 1 секунда)
```powershell
cd c:\Projects\SEO_Avito\site_video_lab
powershell -ExecutionPolicy Bypass -File .\prepare_frames.ps1
```
Скрипт обрежет пустые поля и посадит каждую консоль строго по центру на чистый `#000000` холст **`1280×720`** (горизонтальные — ровно **`58%` ширины = `742px`**, вертикальная `3DS` — **`72%` высоты = `518px`**) → папка **`ready_frames\`**.

### Шаг 3 — Единый `Relight` (`First frame` в Nano Banana)
Загружаешь:
- **Изображение 1:** готовый файл из `ready_frames\<slot>.png` *(фиксирует масштаб и геометрию!)*
- **Изображение 2:** `raw_videos\ref_steam_deck_style.png` *(фиксирует свет, темноту и настроение!)*

**Промпт (один и тот же для всех консолей):**
```text
Keep the exact pixel position, exact scale, exact bounding box, and exact hardware geometry (buttons, D-pad, thumbsticks, screen borders) of image 1 strictly locked—DO NOT zoom in, zoom out, crop, or move the console. Only relight and recolor it to match image 2 (Steam Deck studio shot): deep matte obsidian-black shell (#0D1014), very dark moody front face with NO bright silver or white studio fill light, soft emerald-cyan (#42C9B0) rim light strictly tracing the left edge, cool ice-blue (#7EB6FF) rim light strictly tracing the right edge. Pure solid pitch-black #000000 background with zero wall, zero floor shadow, zero gradient, zero fog. Screen pitch-black and asleep with one delicate dark diagonal glass reflection. No text, no hands, no cables.
```

### Шаг 4 — `Last frame` (пробуждение только экрана)
Редактируешь готовый `First frame` из Шага 3:
```text
Keep the exact same console, scale, position, dark matte shell, emerald/ice-blue rim lighting, and pure solid #000000 background 100% unchanged. Gently wake up the pitch-black OLED screen only: display two clean minimal flat white-and-emerald silhouette icons centered horizontally—on the left [LEFT_ICON], on the right [RIGHT_ICON]—separated dead-center by one thin, short, strictly vertical static dividing line (fixed thickness, fixed height). No other UI, no text, no bright wash, no white flash.
```

### Шаг 5 — Google Flow (`Veo 3.1 Lite` · `Frames-to-Video` · `16:9` · **`4 сек`** · `360p`)
```text
4-second video. Keep the console body, bumpers, D-pad, buttons, and thumbsticks 100% locked, rigid, and unchanged against a pure solid pitch-black #000000 void background. Total timing:
- 0.0s to 0.4s: immediate subtle wake-up response—soft emerald (#42C9B0) left rim and ice-blue (#7EB6FF) right rim gently brighten.
- 0.4s to 1.8s: pitch-black OLED screen wakes up smoothly and gradually—strictly no white flash, no flicker, no brightness spike—fading in the exact end frame: [LEFT_ICON] on the left, [RIGHT_ICON] on the right, and a strictly vertical static thin dividing line between them (fixed orientation, fixed height, never rotating or resizing). One soft glass sheen glides gently across the display.
- 1.8s to 4.0s: calm steady hold on the lit screen—icons crisp, ultra-subtle 1–2 degree camera float, sparse faint dust motes.
No morphing, no warping buttons, no spinning, no extra objects, no text, no hands.
```

### Шаг 6 — Таблица подстановок
| Слот | `[LEFT_ICON]` | `[RIGHT_ICON]` |
| :--- | :--- | :--- |
| **`x86-handheld`** | Steam logo | Windows logo |
| **`android`** | minimal Android robot head icon | minimal classic gamepad icon |
| **`linux`** | minimal Linux penguin icon | minimal retro D-pad icon |
| **`switch`** | minimal Joy-Con icon | minimal wrench/gear icon |
| **`vita`** | minimal silky double wave line | minimal PlayStation geometric icon |
| **`n3ds`** | minimal dual-screen icon | minimal 3D star/sparkle icon |

---

> Готовые `.mp4` складывай в `raw_videos\` (под именами `x86-handheld.mp4`, `android.mp4`, `linux.mp4`, `switch.mp4`, `vita.mp4`, `n3ds.mp4`, `remote.mp4`) — перенесём в `public\media\slots\`, и с **одинаковым масштабом** из `prepare_frames.ps1` все 6 карточек встанут идеально ровно без подгонок в CSS.
