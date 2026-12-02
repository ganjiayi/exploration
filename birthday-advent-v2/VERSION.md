# Advent of Love — v2.0

This folder is **v2.0**: the same calendar as v1.0 (`../birthday-advent/`), with a new look for the house.

| | v1.0 (`birthday-advent/`) | v2.0 (`birthday-advent-v2/`) |
|---|---|---|
| Gingerbread house | Built in code: SVG roof, icing borders, fairy lights, painted sign, door grid | One watercolour painting, `assets/scene/house.webp` (1024×1536) |
| Doors | Drawn panels with sticker icons and scattered snow piles | The painted doors themselves |
| Sign | Painted "Advent of Love" sign on the gable | The same painted sign, hung over the painting's bow (`assets/scene/sign.webp`) |
| Around the house | Lantern, gift pile, snowman, hanging sign | Snowman and hanging sign on desktop (lanterns and gifts are in the painting) |
| Day 1 / Day 5 card picture | Tree / candle | Snowman / lantern (to match the painted doors) |
| Everything else | — | Identical: messages, countdown, locks, gift card, birthday celebration |

## How the painted doors open

Each door is still a real `<button>` placed exactly over its painted door. The positions are in `DOOR_BOXES` in `js/app.js`, given as `[left, top, right, bottom]` in pixels of the painting:

```js
1: [130, 250, 373, 442],  2: [390, 250, 633, 442],  3: [651, 250, 894, 442],
4: [130, 442, 373, 643],  5: [390, 442, 633, 643],  6: [651, 442, 894, 643],
7: [130, 645, 373, 846],  8: [390, 645, 633, 846],  9: [651, 645, 894, 846],
10: [130, 848, 373, 1052], 11: [390, 848, 633, 1052], 12: [651, 848, 894, 1052],
13: [340, 1058, 686, 1394],
```

`placeDoor()` turns each box into percentages, so the doors stay aligned at every screen size. It also gives the door's swinging panel exactly its own patch of the painting as a background. When the panel swings open, the warm glow and beating heart behind it show, just as in v1.0. Locks, "Open me", the opened-door memory, keyboard support and the gift card all use the same code as v1.0.

If you swap in a different house painting, update `ART` (the file and its size) and `DOOR_BOXES` to match its doors.
