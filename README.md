# 🎂 Christmas Birthday Website — 19/Dec/2009

A personal, Christmas-themed birthday website built with **Vite**, **React 19**, and **Framer Motion** to celebrate **19/Dec/2009**.

## Pages

1. **Landing** — Birthday greeting, live age counter, countdowns to 19/Dec and Christmas, flying Santa, and the interactive Mean & Yuth winter wonderland snowman simulator.
2. **Birthday** — Interactive birthday cake with candles to blow out and birthday wishes.
3. **Memories** — Spotlight showcase, 3D rotating memory cylinder carousel, category filters, and full-screen photo/video lightbox.
4. **Reasons** — Expandable cards celebrating the little things that make her special.
5. **Letter** — Interactive wax-sealed envelope revealing a personal birthday letter.
6. **Christmas** — Interactive decorated Christmas tree with clickable ornaments, star burst, and Santa wish reader.
7. **Surprise** — Final gift reveal delivered by Santa with confetti and birthday wishes.

## Customization

Edit **`src/data/config.js`** to change all text, dates, photos/videos, music, and Christmas settings:

- **Dates & messages**: `BIRTHDAY_DATE`, `BIRTHDAY_DISPLAY`, `LANDING_*`, `BIRTHDAY_COUNTDOWN`, `BIRTHDAY_SECTION`, `REASONS`, `LOVE_LETTER`, `SURPRISE`, `CHRISTMAS`
- **Photos & videos**: `MEMORIES` (files live in `public/images/` and `public/videos/`)
- **Music**: `BACKGROUND_MUSIC` (audio file lives in `public/music/`)

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
