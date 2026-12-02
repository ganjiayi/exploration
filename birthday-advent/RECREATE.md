# Advent of Love: how to recreate it

A complete guide to rebuilding the **Advent of Love** birthday countdown from scratch: the concept, the design, every piece of text, the artwork, how each part works, and how to publish it.

It describes the project as it stands now in `birthday-advent/`. If you only want to change the names, dates or messages, see `README.md` instead.

---

## 1. Concept

A magical gingerbread Christmas village with **13 interactive doors** that counts down to a partner's birthday on **13 December**.

- Door 1 opens on 1 December and door 13 opens on the birthday itself. Each door unlocks at local midnight.
- Each door opens an illustrated gift card with a short love message.
- Door 13 is the birthday celebration, with a banner, confetti and a cake whose candles you can blow out.
- The finished experience should feel like opening a little Christmas gift every day.

### Design direction

| Aspect | Choice |
|---|---|
| Mood | Vintage European Christmas village, hand-painted watercolour illustration |
| Hero object | A gingerbread house with piped white icing, snow on the roof and glowing windows |
| Palette | Deep cranberry red, forest green, warm cream, antique gold, gingerbread brown, night blue |
| Atmosphere | Falling snow, glowing windows, twinkling fairy lights, a moonlit village behind |
| Typography | *Mountains of Christmas* for the main page title only. *Delius* for everything else. Avoid heavy cursive. |

---

## 2. Tech stack and file layout

Plain HTML, CSS and JavaScript, with no framework and no build step. The only external resources are two Google Fonts.

```
birthday-advent/
├── index.html            Page structure + the gift-card <dialog>
├── README.md             Quick customisation guide
├── RECREATE.md           This file
├── assets/
│   ├── stickers/         Door icons & card decorations (transparent .webp)
│   ├── modal/            Gift-card trimmings: bow, snow pile, two ribbons
│   └── scene/            House sign, snowman, lantern
├── css/styles.css        All styling, animation, responsive layout
└── js/
    ├── config.js         ✏️ Names, birthday, page copy
    ├── messages.js       ✏️ The 13 messages
    ├── icons.js          Image list + small SVG details (padlock, buttons)
    ├── scenery.js        Paints the village backdrop and gingerbread roof (SVG)
    ├── effects.js        Snowfall + confetti (canvas)
    └── app.js            Dates, doors, gift card, countdown, birthday mode
```

Scripts load in this order at the end of `<body>`: `config.js`, `messages.js`, `icons.js`, `scenery.js`, `effects.js`, `app.js`. They are classic scripts, not ES modules, so the page works when opened straight from disk (`file://`). Each file attaches one object to `window`:

- `window.ADVENT_CONFIG`
- `window.ADVENT_MESSAGES`
- `window.ADVENT_ICONS` / `ADVENT_DECOR` / `ADVENT_SCENE`
- `window.ADVENT_SCENERY`
- `window.ADVENT_EFFECTS`

Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Delius&family=Mountains+of+Christmas:wght@700&display=swap">
```

Only weight 700 of Mountains of Christmas is loaded. Delius only comes in 400, so never set it bold (the browser would fake a bold).

---

## 3. All of the text

### 3.1 Settings (`js/config.js`)

```js
window.ADVENT_CONFIG = {
  partnerName: "my love",          // replaces {name}
  fromName: "Jiayi",               // replaces {from}
  birthday: { month: 12, day: 13, year: null },  // null = next upcoming birthday
  celebrateForDays: 30,            // keep all doors open this long after the birthday
  pageTitle: "Counting Down to Your Birthday",
  eyebrow: "A Christmas romance in thirteen doors",
  lede: "A little gingerbread village with one door to open every day until {name}’s birthday.",
  houseTitle: "Advent of Love",    // tab title + screen-reader heading (sign text is painted)
  hangingSign: "13 Days of Love",  // small hanging sign left of the house (desktop only)
  defaultSignoff: "With all my love, {from}",
  previewAllDoors: false,
  storageKey: "gingerbread-advent-opened",
};
```

### 3.2 Fixed text in the page

| Where | Text |
|---|---|
| Eyebrow above title | A Christmas romance in thirteen doors |
| Page title (Mountains of Christmas) | Counting Down to Your Birthday |
| Intro | A little gingerbread village with one door to open every day until my love’s birthday. |
| Countdown label | until my love’s birthday on Sunday, December 13 (the date format follows the browser's language) |
| Countdown cells | days · hours · minutes · seconds |
| On the birthday | Happy birthday, My love! The last door is open. ♥ |
| After the birthday | Every door has been opened. See you next year, under the mistletoe. |
| House sign | **Advent of Love** (painted into `assets/scene/sign.webp`) |
| Hanging sign (desktop) | 13 Days of Love |
| Today's door tag | Open me |
| Birthday door label | BIRTHDAY |
| Progress pill | *n* of 13 little gifts opened |
| Locked-door toast | Door 9 is still wrapped up — it opens on Wednesday, December 9 (7 sleeps to go). *(the last part says "(tomorrow!)." when the door opens the next day)* |
| Footer | Made with love, gingerbread and far too much icing. |
| Reset link | Close all the doors again → tap again shows "Tap again to re-wrap every door" → toast "All doors re-wrapped with fresh ribbon." |
| Gift card buttons | ‹ Day *n* · Close · Day *n* › |
| Close button label | Close message |
| Skip link | Skip to the advent doors |

### 3.3 The 13 messages (`js/messages.js`)

Each entry has `day`, `icon`, `color`, `title` and `message` (an array of paragraphs), plus an optional `signoff`. Days 1–12 end with the default sign-off **"With all my love, Jiayi"**. The card header shows "Day *n* · December *n*".

| Day | Picture | Door colour | Title | Message (¶ = new paragraph) |
|---|---|---|---|---|
| 1 | `tree` | cream | The First Little Door | Thirteen doors, thirteen small gifts! ¶ Every morning between now and your birthday there will be a love message waiting for you here. ¶ Here’s day 1: Thank you for asking me to be your girlfriend. |
| 2 | `holly` | red | Brighter Than Holly | Your love is as beautiful as the colour of holly in a sea of snow and lush greenery in a Winter Wonderland. |
| 3 | `gift` | cream | A Gift With No Wrapping | Your love is a gift that keeps on giving every day. Keeping me safe and warm. |
| 4 | `star` | green | My North Star | When everything gets loud and busy, you're the steady light I find my way home. |
| 5 | `candle` | cream | A Light in the Window | In old villages, people kept a candle burning in the window so anyone out in the cold knew they were welcome. Thank you for always keeping the candle burning in your day. I know there will always be a small corner in your day for me. |
| 6 | `snowflake` | green | Some Things Come in Pairs | Mittens. Two halves of a heart make a whole. Thank you for being my other half. |
| 7 | `stockings` | red | Hung by the Chimney With Care | I can’t wait for us to decorate a space that is just ours. |
| 8 | `wreath` | cream | Round and Round | A wreath has no beginning and no end. Just like my love for you, my sweetheart and best friend. |
| 9 | `cocoa` | red | Warm Hands, Warm Heart | I want to make you your morning coffee, for as many mornings as you'll let me. |
| 10 | `gingerbread` | cream | Sweet on You | You make every day a little sweeter, like fresh cookies from the oven. I can't wait for us to make them together. |
| 11 | `candyCanes` | red | The Quiet Moments | If I could keep just one moment from this year, it would be every evening we share after a long day doing our own thing or together. |
| 12 | `bell` | green | Ring the Bells | Tomorrow the whole village celebrates you. Sleep well, my love. I can't wait to celebrate you. |
| 13 | `cake` | green | Happy Birthday, {name}! | I love you more than words can describe. ¶ Thank you for another year of your kindness, humour and love. My world is better in every way because you're in it. ¶ Make a wish and let's work together to achieve it side by side. |

**The full Day 13 card:**

- Banner (red ribbon shape): **It’s your birthday!**
- Title: **Happy Birthday, my love!**
- The three paragraphs above
- Sign-off: **♥ Forever yours, Jiayi**
- Gold button: **Blow out the candles**
- After the button is pressed:
  - The button reads **Wish made ✨** and is disabled.
  - The line **Let's make it come true. Happy birthday. ♥** appears.
  - The cake swaps to the blown-out picture, smoke rises, and confetti bursts.

Here is the data file exactly as it is now:

```js
window.ADVENT_MESSAGES = [
  { day: 1, icon: "tree", color: "cream", title: "The First Little Door", message: [
      "Thirteen doors, thirteen small gifts!",
      "Every morning between now and your birthday there will be a love message waiting for you here.",
      "Here’s day 1: Thank you for asking me to be your girlfriend.",
  ] },
  { day: 2, icon: "holly", color: "red", title: "Brighter Than Holly", message: [
      "Your love is as beautiful as the colour of holly in a sea of snow and lush greenery in a Winter Wonderland.",
  ] },
  { day: 3, icon: "gift", color: "cream", title: "A Gift With No Wrapping", message: [
      "Your love is a gift that keeps on giving every day. Keeping me safe and warm.",
  ] },
  { day: 4, icon: "star", color: "green", title: "My North Star", message: [
      "When everything gets loud and busy, you're the steady light I find my way home.",
  ] },
  { day: 5, icon: "candle", color: "cream", title: "A Light in the Window", message: [
      "In old villages, people kept a candle burning in the window so anyone out in the cold knew they were welcome. Thank you for always keeping the candle burning in your day. I know there will always be a small corner in your day for me.",
  ] },
  { day: 6, icon: "snowflake", color: "green", title: "Some Things Come in Pairs", message: [
      "Mittens. Two halves of a heart make a whole. Thank you for being my other half.",
  ] },
  { day: 7, icon: "stockings", color: "red", title: "Hung by the Chimney With Care", message: [
      "I can’t wait for us to decorate a space that is just ours.",
  ] },
  { day: 8, icon: "wreath", color: "cream", title: "Round and Round", message: [
      "A wreath has no beginning and no end. Just like my love for you, my sweetheart and best friend.",
  ] },
  { day: 9, icon: "cocoa", color: "red", title: "Warm Hands, Warm Heart", message: [
      "I want to make you your morning coffee, for as many mornings as you'll let me.",
  ] },
  { day: 10, icon: "gingerbread", color: "cream", title: "Sweet on You", message: [
      "You make every day a little sweeter, like fresh cookies from the oven. I can't wait for us to make them together.",
  ] },
  { day: 11, icon: "candyCanes", color: "red", title: "The Quiet Moments", message: [
      "If I could keep just one moment from this year, it would be every evening we share after a long day doing our own thing or together.",
  ] },
  { day: 12, icon: "bell", color: "green", title: "Ring the Bells", message: [
      "Tomorrow the whole village celebrates you. Sleep well, my love. I can't wait to celebrate you.",
  ] },
  { day: 13, icon: "cake", color: "green", title: "Happy Birthday, {name}!", message: [
      "I love you more than words can describe.",
      "Thank you for another year of your kindness, humour and love. My world is better in every way because you're in it.",
      "Make a wish and let's work together to achieve it side by side.",
  ], signoff: "Forever yours, Jiayi" },
];
```

A `\n` inside a paragraph becomes a line break, which is useful for lists and poems. `{name}` and `{from}` are replaced from the config.

---

## 4. Artwork

All artwork is watercolour illustration supplied as image sheets, cut out into transparent `.webp` files. Only the night village backdrop, the gingerbread roof and the small UI details are drawn in code.

### 4.1 Source sheets and what came from each

| Sheet | Pieces cut | Saved as |
|---|---|---|
| **Christmas items grid** (cream paper, dashed cells, 23 items) | tree, holly, gifts, stars, candle, snowflakes ×3, stockings (first two of three), wreath, cocoa, gingerbread man, candy canes, bell, cake, heart, berries, ornaments ×6 (red, blue, gold, purple, teal, pink) | `assets/stickers/*.webp` |
| **Bow, ribbons and snow** (cream paper) | big red-and-gold bow, left ribbon garland, right ribbon garland, snow pile with icicles | `assets/modal/bow.webp`, `ribbonLeft.webp`, `ribbonRight.webp`, `snow.webp` |
| **Snowman and lantern** (cream paper) | snowman in top hat and plaid scarf, glowing lantern with holly and pine cone | `assets/scene/snowman.webp`, `lantern.webp` |
| **"Advent of Love" sign** (already transparent PNG) | the whole sign: plaque, bow, greenery, flowers, pine cones | `assets/scene/sign.webp` |

The `stickers` sheet also gives `cakeOut.webp`, a copy of the cake with the flames erased (see 4.3).

### 4.2 Cutting a picture out of a paper background

The sheets are painted on textured cream paper. Each piece is cut by finding the pixels that differ from the paper:

1. Crop a box around one item, a few pixels inside any dashed cell lines.
2. Estimate the paper colour as the median of the box's border pixels.
3. Mark as **content** any pixel that is far from the paper colour (summed RGB difference over about 40), strongly coloured (max−min channel over about 40), or bluer than the paper (this catches snow shading).
4. Clean the mask:
   - opening ×1, then closing ×4–6;
   - keep connected pieces that are at least 3% of the biggest (or only the biggest, for items with neighbours nearby);
   - fill enclosed holes. Fill only small holes for items with real gaps: the wreath centre and the lantern's hanging ring.
5. For door icons only, grow the mask by 4px and paint that ring warm white (`#fffbf4`). This gives a soft die-cut edge that reads on red and green doors.
6. Blur the alpha slightly (about 1.3px), crop to the content, and scale down to about 320px for stickers. Use about 700px for the bow and snow, about 900px tall for the ribbons, about 520px tall for the snowman and lantern, and 1200px wide for the sign.
7. Save as WebP at quality 86–88.

Reference script (Python 3, Pillow, NumPy, SciPy):

```python
from PIL import Image, ImageFilter
import numpy as np
from scipy import ndimage as ndi

def cut(sheet_path, box, out_path, halo=0, largest_only=False,
        keep_holes_over=None, max_size=(320, 320)):
    A = np.asarray(Image.open(sheet_path).convert("RGB")).astype(int)
    x0, y0, x1, y1 = box
    a = A[y0:y1, x0:x1]
    mx, mn = a.max(2), a.min(2)
    edge = np.concatenate([a[:4].reshape(-1, 3), a[-4:].reshape(-1, 3),
                           a[:, :4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)])
    d = a - np.median(edge, 0)
    c = (np.abs(d).sum(2) > 40) | ((mx - mn) > 40) | ((d[..., 2] > 8) & (d[..., 0] < 4))
    c = ndi.binary_closing(ndi.binary_opening(c, iterations=1), iterations=4)
    lab, n = ndi.label(ndi.binary_dilation(c, iterations=4))
    sizes = ndi.sum(np.ones_like(lab), lab, range(1, n + 1))
    keep = [int(np.argmax(sizes)) + 1] if largest_only else \
           [i + 1 for i, v in enumerate(sizes) if v >= 0.03 * sizes.max()]
    c = ndi.binary_closing(c & np.isin(lab, keep), iterations=5)
    holes = ndi.binary_fill_holes(c) & ~c
    hl, hn = ndi.label(holes)
    hs = ndi.sum(holes, hl, range(1, hn + 1))
    limit = keep_holes_over if keep_holes_over else 1.0   # fraction of the box
    c |= np.isin(hl, [i + 1 for i, v in enumerate(hs) if v < limit * c.size])
    rgb = a.astype(np.uint8)
    if halo:
        ring = ndi.binary_fill_holes(ndi.binary_dilation(c, iterations=halo))
        rgb[ring & ~c] = (255, 251, 244)
        c = ring
    alpha = Image.fromarray((c * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.3))
    im = Image.fromarray(rgb).convert("RGBA"); im.putalpha(alpha)
    im = im.crop(im.getbbox()); im.thumbnail(max_size, Image.LANCZOS)
    im.save(out_path, "WEBP", quality=88, method=6)

# e.g. a door icon with a white sticker edge:
# cut("items.png", (28, 690, 270, 940), "assets/stickers/tree.webp", halo=4)
# the wreath keeps its open centre:
# cut("items.png", (304, 946, 606, 1272), "assets/stickers/wreath.webp", halo=4, keep_holes_over=0.02)
# the lantern keeps its open ring:
# cut("scene.png", (770, 15, 1500, 960), "assets/scene/lantern.webp", keep_holes_over=0.003, max_size=(420, 520))
```

Boxes used on the 1199×1312 items sheet, as (x0, y0, x1, y1):

| Item | Box | Item | Box |
|---|---|---|---|
| candyCanes | 28,18,330,235 | ornamentRed | 28,478,224,684 |
| snowflake | 340,18,552,235 | ornamentBlue | 230,478,414,684 |
| snowflakeB | 558,18,766,235 | ornamentGold | 420,478,604,684 |
| snowflakeC | 774,18,984,235 | ornamentPurple | 610,478,794,684 |
| star | 992,18,1182,235 | ornamentTeal | 800,478,980,684 |
| gingerbread | 28,242,300,470 | ornamentPink | 986,478,1182,684 |
| stockings | 308,242,668,470 | tree | 28,690,270,940 |
| holly | 852,242,1182,470 | gift | 276,690,556,940 |
| heart | 560,690,736,940 | bell | 740,690,958,940 |
| berries | 962,690,1182,940 | cake | 28,946,300,1272 |
| wreath | 304,946,606,1272 | candle | 610,946,890,1272 |
| cocoa | 894,946,1182,1272 | | |

Boxes on the 1536×1024 bow sheet: ribbonLeft 15,20,400,1010 (largest piece only); ribbonRight 1140,20,1525,1010 (largest only); bow 310,75,1225,580; snow 275,560,1240,905.

Boxes on the 1536×1024 snowman sheet: snowman 40,20,790,960; lantern 770,15,1500,960.

### 4.3 The blown-out cake (`cakeOut.webp`)

Starting from `cake.webp` (254×304):

- Make every row above y = 31 fully transparent.
- In rows 31–37, make the yellow and orange flame pixels (R > 170, G > 100, R−B > 40) and the near-white glow transparent.

The candles and wicks remain, with no flames. In the page, both pictures are stacked. Blowing out the candles fades the lit one away, and four grey radial "smoke" puffs rise from 33%, 45%, 56% and 67% across, 4% from the top.

---

## 5. Layout and visual build

### 5.1 Colour tokens (`:root`)

```css
--cranberry:#9e2a2f; --cranberry-bright:#c3343a; --cranberry-deep:#74191f;
--forest:#3f6b3a;    --forest-deep:#2c4a29;
--cream:#f8eedb;     --cream-deep:#ecdcbd;     --icing:#fffaf2;
--gold:#c99a3e;      --gold-light:#e8c77a;     --gold-deep:#8a6424;
--ginger:#c27d43;    --ginger-dark:#8f5226;
--ink:#4a2a1d;       --ink-soft:#6e4a38;       --night:#1b2a50;
--font-display:"Mountains of Christmas","Delius",Georgia,serif;
--font-body:"Delius","Trebuchet MS",system-ui,sans-serif;
--ease-out:cubic-bezier(.22,1,.36,1);
--ease-bounce:cubic-bezier(.34,1.56,.64,1);
```

`--paper-noise` is an inline SVG `feTurbulence` texture (fractal noise, base frequency 0.85, about 13% opacity, brown-tinted). It is layered over the cream surfaces, the doors and the gingerbread for a paper grain.

A hidden `<svg>` at the top of the body defines:

- `#wc`, a watercolour filter: `feTurbulence` at frequency 0.05 plus `feDisplacementMap` at scale 1.8, which makes edges wobble slightly.
- `#gold`, a linear gradient from `#f6dc8f` to `#d9a945` to `#a97a2a`.

### 5.2 Page stack (front to back)

1. **Village backdrop**: fixed, full screen, SVG built by `scenery.js`. Details in 5.3.
2. **Snow canvas**: fixed, full screen, with pointer events off.
3. **Header**: eyebrow, title, intro and countdown, centred in cream text with a soft dark shadow.
4. **The house**: the roof SVG with the sign on top, the gingerbread body holding the door grid, a snowbank at the base, and decorations around it.
5. **Footer**: two small cream pills.
6. **Gift card**: a native `<dialog>` in the browser's top layer.
7. **Toast**: fixed at the bottom.

### 5.3 Village backdrop (`scenery.js` → `buildVillage`)

The scene is drawn in a 1600×900 viewBox with `preserveAspectRatio="xMidYMax slice"`, so it always fills the screen from the bottom. A seeded random generator (seed 1213) means the village looks the same on every visit. Layers, back to front:

- Night-sky gradient (`#1b2a50` → `#3a5384` → `#7f96c0` → `#c3cfe3`) with blurred painterly cloud washes and a soft moon at (1310, 150).
- 70 twinkling stars across the top third.
- Two ranges of blue mountains with snowy peaks.
- A row of small far-away houses across the whole width, in muted blues, with snowy roofs and some lit windows.
- A church with a gold cross and lit windows on the right.
- A line of dark pine trees.
- A snowy middle ground.
- Bigger near houses on the left (x up to 470) and right (x from 1140), in cream, pink and sage, some half-timbered, with chimneys, lit windows, window-sill snow and doors.
- A lit Christmas tree in the square with twinkling baubles and a gold star.
- Two street lamps with glowing halos.
- Foreground snow drifts.
- A displacement filter (`v-wash`) wobbling every edge so it all looks hand-painted, plus a paper-grain vignette on top.

### 5.4 Gingerbread house

- **Width:** up to 820px, or up to 1040px on screens 1000px and wider.
- **Roof:** an 800×250 SVG built by `buildRoof`. It has:
  - two chimney towers with glowing arched windows and snowy tops;
  - a speckled gingerbread gable;
  - a white piped-icing line plus a dotted pearl line following the roof;
  - a thick snow band with icing drips along the top edge;
  - green garland beads with red berries along the eaves. There are no beads within 120 units of the peak, which the sign covers.
- **Sign:** `assets/scene/sign.webp`, centred, 13% from the top of the roof, width `clamp(250px, 70%, 640px)`, with a soft drop shadow. A visually hidden `<h2>` carries "Advent of Love" for screen readers.
- **Body:**
  - Background: speckled gingerbread (two dot patterns over a brown gradient).
  - Icing: a solid inner border plus a dotted border, both as piped white icing.
  - Corners: the bottom corners are rounded.
- **Fairy lights:** 16 warm bulbs on each side. Each twinkles on its own random delay and duration.
- **Snowbank:** a row of overlapping white ellipses across the base.
- **Decorations around the base:**
  - **Lantern:** bottom left, with a gently pulsing golden glow.
  - **Snowman:** bottom right, with a drop shadow.
  - **Gift pile:** next to the lantern on phones and next to the snowman on desktop. It is hidden below 380px wide so it never covers the progress label.
  - **Hanging sign:** a red "13 Days of Love" sign that swings gently, only on screens 1080px and wider.

### 5.5 Door grid

- **Columns:** 3 on phones, 4 from 640px, 6 from 1000px. Doors 1–12 fill the grid.
- **Door 13:** gets a full-width row of its own, as the house's front door. It is centred between two glowing arched windows with crossbars, a faint heart and snowy sills.
- **Door shape:**
  - Arched top: `border-radius: 46% 46% 12px 12px / 34% 34% 12px 12px`.
  - Proportions: aspect ratio 5:6.2, or 5:6.6 for door 13.
  - Frame: a white icing outline around a dark recess.
- **Door leaf** (the panel that swings): cream, cranberry or green, with watercolour light and shade made from radial gradients. On top of that sit:
  - a fine inner panel line and the paper grain;
  - two gold hinges on the left and a gold knob on the right;
  - the number at the top, in Delius;
  - the picture filling the rest of the panel;
  - on door 13, the small gold label "BIRTHDAY".
- **Snow piles:** the painted snow pile sits on some arches only, varied so it looks natural:

  | Door | Width | Shift | Tilt | Mirrored |
  |---|---|---|---|---|
  | 1 | 92% | −3% | −3° | no |
  | 3 | 78% | +8% | +4° | yes |
  | 6 | 100% | 0 | −1° | no |
  | 8 | 84% | −6% | +2° | yes |
  | 13 | 104% | 0 | 0 | no |

  Each pile sits on the arch, raised by half its own height.
- **Behind the leaf:** a warm golden glow with a beating red heart, revealed when the door opens.

### 5.6 Gift card (modal)

- **Dialog:** a native `<dialog>` opened with `showModal()`.
  - Size: full screen and transparent, with `overflow-x: hidden`.
  - Padding: 72px at the top on phones and 92px from 640px, leaving room for the bow.
  - Backdrop: a dark blurred vignette.
- **Card:**
  - Width: up to 460px.
  - Background: cream paper, with grain and a light top glow.
  - Corners: radius 30px.
  - Borders: a layered gold, cream and gold outline with a deep shadow.
- **Trimmings** (all decorative images, hidden from screen readers):
  - **Snow pile** along the top edge: 106% wide, `clamp(52px, 14vw, 74px)` tall, stretched to fit.
  - **Bow** centred on top: `clamp(150px, 42vw, 200px)` wide, raised by 60% of its height.
  - **Ribbon garlands** hanging down each side: `clamp(54px, 15vw, 92px)` wide, starting `clamp(14px, 4vw, 26px)` from the top and sticking out `clamp(12px, 4vw, 46px)` past the edge.
  - **Close button:** a round cranberry button with an ×, at the top right, above everything else.
- **Card content, top to bottom:**
  1. Date pill: "★ Day *n* · December *n* ★".
  2. Illustrated scene:
     - the day's picture in a round cream medallion with a gold ring;
     - candy canes at the bottom left with a star cookie beside them;
     - the gingerbread man at the bottom right;
     - red and gold ornaments swinging at the top;
     - three hearts floating;
     - a snowy mound behind everything.
  3. Birthday banner (day 13 only).
  4. Title in cranberry (Delius, normal weight).
  5. Message paragraphs.
  6. Sign-off in forest green, with a red ♥ in front.
  7. Wish button and wish line (day 13 only).
  8. Navigation: "‹ Day *n−1*" · **Close** · "Day *n+1* ›". The previous and next buttons only appear when that day is unlocked.
- **Birthday card:** a larger scene and medallion, a bigger title, and an extra golden glow around the card.

### 5.7 Animation

| Moment | Effect |
|---|---|
| Opening a door the first time | The leaf swings open (rotates −108° over 0.65s), then the card opens |
| Opened doors | Stay ajar at −34°, showing the glow and heart, and swing to −44° on hover |
| Hover on a closed door | Swings slightly (−12°), or only −4° if locked |
| Today's door | Golden glow pulse plus the "Open me" tag |
| Locked door click | Wiggles and shows the toast |
| Card opening | Rises and scales up from 70% with a slight tilt and a bounce (0.62s); the backdrop fades in |
| Card closing | Shrinks down with a slight opposite tilt (0.32s) |
| Switching days | Quick turn-out, then the bounce back in |
| Scene pieces | The medallion, cane, cookie and banner pop in one after another |
| Ambient | Snowfall, twinkling stars and bulbs, glowing windows, the swaying hanging sign, swinging ornaments, floating hearts, the lantern glow |
| Birthday | Confetti of hearts, stars, ribbons and dots in the palette: a centre burst plus two side cannons |
| Blow out the candles | The cake fades to the blown-out version, smoke puffs rise and loop, and confetti bursts |

Everything respects `prefers-reduced-motion`. With it on, animations are cut to almost nothing, snow is drawn once without moving, confetti is skipped, and doors open without the swing.

---

## 6. Behaviour (`js/app.js`)

### Dates

- **Birthday:** `new Date(year, month-1, day)`. With `year: null`, it uses this year's date, or next year's if this year's is more than `celebrateForDays` days in the past.
- **Unlocking:** door *n* unlocks at local midnight on birthday − (13 − *n*) days, so door 1 opens 12 days before. If a birthday falls early in a month, the earlier doors open in the previous month.
- **Midnight:** a timer runs every second. It updates the countdown, and when the day changes it unlocks the new door without a page reload.

### Doors

- Every door is a real `<button>` with `aria-haspopup="dialog"` and a spoken label: "Day 5, ready to open.", "Day 9, still wrapped. Opens Wednesday, December 9." or "Day 2, opened. Read the message again." Door 13 says "the birthday door".
- Opened doors are saved in `localStorage` under `gingerbread-advent-opened-<year>`, inside try/catch so private browsing still works.
- "Today's" door is the latest unlocked door that hasn't been opened.

### Gift card

- **Opening and closing:** opens with `showModal()`, so focus is trapped inside the card. Esc, the ×, Close and a click on the backdrop all close it with the animation. Focus then returns to the door that opened it.
- **Keyboard:** ← and → move to the neighbouring unlocked days.
- **Day 13:** confetti about 0.35s after opening. The wish button triggers the cake swap, the smoke, the wish line and more confetti.
- **On the birthday itself:** the header switches to the celebration line, and page-level confetti falls once on load.

### Other

- **Reset:** two taps (no browser pop-up) clear the opened doors.
- **Testing helpers:**
  - `?preview` or `#preview` unlocks every door.
  - `?today=2026-12-13` pretends today is that date.
- **Checks on load:** a warning appears in the console if a day is missing or duplicated, or if an icon name is unknown (unknown icons fall back to the heart).

---

## 7. Step-by-step rebuild

1. **Folders:** create the layout in section 2.
2. **Artwork:** cut the pieces as in section 4 into `assets/stickers`, `assets/modal` and `assets/scene`, and make `cakeOut.webp`.
3. **`index.html`:**
   - Head: the font links and the stylesheet.
   - Body, in order: hidden SVG defs (`#wc`, `#gold`), village `<svg>`, snow `<canvas>`, skip link, header, house (roof SVG + sign `<img>` + hidden `<h2>`, body with two light strands, door `<ol>`, progress pill, snowbank, decorations), footer, gift `<dialog>`, toast, then the six scripts.
4. **`config.js` and `messages.js`:** copy the text exactly from section 3.
5. **`icons.js`:**
   - List the sticker names.
   - Build `<img>` tags for them. The cake is a stack of the lit and blown-out pictures plus four smoke puffs.
   - Map the decorations: heart, candy canes, gingerbread, star, red and gold ornaments, berries, snowman, lantern, gifts.
   - Keep inline SVGs for the padlock, the × and the arrows.
6. **`scenery.js`:** build the village and roof as in sections 5.3–5.4.
7. **`effects.js`:**
   - Snow: a canvas of up to 170 drifting flakes, scaled to the screen area.
   - Confetti: a canvas with burst and celebrate helpers.
8. **`app.js`:** the behaviour in section 6.
9. **`styles.css`:** the tokens and layout in section 5, phone layout first. Add the 640px, 1000px and 1080px breakpoints, the under-380px rule and the reduced-motion block.
10. **Test:**
    - Open `index.html?preview`.
    - Click all 13 doors, and close each with Esc, ×, Close and a backdrop click.
    - Open `?today=2026-12-13` and blow out the candles.
    - Check at 360px, 390px, 768px and 1440px wide: no sideways scrolling, and the decorations stay clear of the progress label.
    - Check the console for errors.

---

## 8. Publishing as a single page

The live version is a private Claude artifact: https://claude.ai/artifact/868eGcRhSLXT5pDadNuFWT

**To build it:**

1. Take everything inside `<body>` of `index.html`.
2. Replace each `<script src>` with the file's contents in an inline `<script>`.
3. Put this before it: a `<title>Advent of Love</title>`, the font links, and the whole of `styles.css` in a `<style>` tag.
4. Publish the resulting HTML file with every image under `assets/` attached as supporting files at the same relative paths (`assets/stickers/…`, `assets/modal/…`, `assets/scene/…`).

**The viewer has some limits, which the code already handles:**

- Browser pop-ups like `confirm()` don't work, hence the two-tap reset.
- Query strings don't reach the page, hence `#preview`.

**Sharing:**

- Share the page from its Share menu.
- Send your partner the plain link, **without** `#preview`, so the doors open one day at a time.

**Alternatively**, host the `birthday-advent` folder as it is on any static host, such as GitHub Pages, Netlify or Cloudflare Pages.
