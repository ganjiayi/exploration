# Advent of Love 🎄♥

A gingerbread Christmas village with **13 little doors**, one for each day of the countdown to a birthday on the 13th. Each door opens a hand-painted gift card with a romantic message. Door 13 is the birthday itself, with confetti and candles to blow out.

It is plain HTML, CSS and JavaScript, with no build step and no dependencies apart from two Google Fonts.

To rebuild the whole project from scratch, including all the text and how the artwork was made, see [RECREATE.md](RECREATE.md).

**Versions:** this folder is **v1.0**. A v2.0 with a fully painted gingerbread house lives in [`../birthday-advent-v2/`](../birthday-advent-v2/VERSION.md).

## Run it

**Quickest:** double-click `index.html` to open it in a browser.

**With a local server:**

```bash
cd birthday-advent
python3 -m http.server 8000
# then visit http://localhost:8000
```

**Share it with your partner:** upload the `birthday-advent` folder to any static host (GitHub Pages, Netlify, Vercel or Cloudflare Pages) and send them the link.

## Customise it

Edit only two files for everyday changes. Save, then refresh the browser.

### 1. `js/config.js`: names, birthday and page copy

| Setting | What it does |
| --- | --- |
| `partnerName` | Replaces `{name}` in messages and page copy |
| `fromName` | Replaces `{from}` (your name, used in sign-offs) |
| `birthday` | `{ month: 12, day: 13, year: null }`. Door 13 opens on this date and door 1 opens 12 days earlier. With `year: null` it always counts down to the next upcoming birthday. Set a year to pin it. |
| `celebrateForDays` | How long all doors stay open after the birthday before the calendar rolls over to next year |
| `pageTitle`, `eyebrow`, `lede` | Header text |
| `houseTitle` | Browser tab title and the house heading read out by screen readers. The words on the house sign are painted into `assets/scene/sign.webp`. |
| `hangingSign` | Text on the small hanging sign beside the house (desktop) |
| `defaultSignoff` | Sign-off used when a message has none |
| `previewAllDoors` | `true` unlocks every door (useful while writing) |

The birthday doesn't have to be in December. Any month works, and door 1 can fall in the previous month.

### 2. `js/messages.js`: the 13 messages

Each door is one object:

```js
{
  day: 3,
  icon: "gift",            // see list below
  color: "cream",          // "cream" | "red" | "green"
  title: "A Gift With No Wrapping",
  message: [
    "First paragraph.",
    "A poem or list:\nline two\nline three",   // \n = line break
  ],
  signoff: "Yours, {from}",                     // optional
}
```

- **Icons:** any picture in `assets/stickers/`, named without `.webp`: `tree`, `holly`, `gift`, `star`, `candle`, `snowflake`, `snowflakeB`, `snowflakeC`, `stockings`, `wreath`, `cocoa`, `gingerbread`, `candyCanes`, `bell`, `cake`, `heart`, `berries`, `ornamentRed`, `ornamentBlue`, `ornamentGold`, `ornamentPurple`, `ornamentTeal`, `ornamentPink`. An unknown icon falls back to the heart, and a warning appears in the console.
- Keep exactly one entry per day from 1 to 13. The app warns in the browser console if one is missing or duplicated.

### Look and feel

- **Colours:** CSS variables at the top of `css/styles.css` (`--cranberry`, `--forest`, `--cream`, `--gold`, `--ginger` and others).
- **Fonts:** *Mountains of Christmas* (`--font-display`) is used only for the page title and the house title. Everything else uses *Delius* (`--font-body`).
- **Illustrations:** the door and gift-card pictures are watercolour cutouts in `assets/stickers/` (transparent `.webp`, about 300px). To add your own, save a transparent image there (for example `snowman.webp`), add its name to the `STICKERS` list in `js/icons.js`, and use it in `messages.js`. `cake.webp` has a partner `cakeOut.webp` with the candles blown out, which is used when the wish button is pressed. Small frame details (bows, garland, padlock, the snowman and lantern) are inline SVGs in the same file.
- **Village backdrop:** the painting `assets/scene/background.webp`. Replace that file to change the scene. The gingerbread roof is drawn in `js/scenery.js`.

## Testing tricks

Add these to the URL:

| URL | Effect |
| --- | --- |
| `index.html?preview` or `index.html#preview` | Unlocks all 13 doors |
| `index.html?today=2026-12-13` | Pretends today is that date (try the birthday itself) |
| `index.html?today=2026-12-05&preview` | Both at once |

Opened doors are remembered in the browser's `localStorage`. To re-wrap them, use **"Close all the doors again"** in the footer (tap it twice to confirm).

## How it works

```
birthday-advent/
├── index.html        Page structure and the gift-card <dialog>
├── assets/stickers/  Watercolour cutouts used on doors and gift cards
├── css/styles.css    All styling, animation and responsive layout
└── js/
    ├── config.js     ✏️  Names, birthday date, page copy
    ├── messages.js   ✏️  The 13 messages
    ├── icons.js      Picture list and small SVG decorations
    ├── scenery.js    Paints the gingerbread roof
    ├── effects.js    Snowfall and confetti (canvas)
    └── app.js        Door locking, gift card, countdown, birthday mode
```

- **Unlocking:** door *n* unlocks at local midnight, `13 − n` days before the birthday. Clicking a locked door makes it wiggle and shows the date it opens.
- **Responsive:** 3 doors per row on phones, 4 on tablets and 6 on desktops. The birthday door always sits centred between two glowing windows.
- **Accessibility:** every door is a real `<button>` with a descriptive label ("Day 5, ready to open"). The gift card is a native modal `<dialog>`, so focus stays inside it, <kbd>Esc</kbd> closes it, and focus returns to the door afterwards. <kbd>←</kbd> and <kbd>→</kbd> move between unlocked days. Animations, snowfall and confetti respect *prefers-reduced-motion*.
- **Birthday mode:** on the birthday the header switches to a celebration, confetti falls when the page loads, and door 13 has candles to blow out.
