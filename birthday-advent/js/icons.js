/* ------------------------------------------------------------------
 * Birthday Advent — illustrations
 *
 * Door icons and gift-card decorations are watercolour cutouts in
 * assets/stickers/ (transparent .webp). To use one on a door, put its
 * file name (without .webp) in the `icon` field in messages.js.
 *
 * The snowman and lantern beside the house are cutouts in
 * assets/scene/. The small frame details (bow, padlock, buttons) are
 * inline SVGs that use the watercolour filter (#wc) and gold gradient
 * defined in index.html.
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  const STICKER_DIR = "assets/stickers/";

  /** Every cutout in assets/stickers/, usable as a door icon. */
  const STICKERS = [
    "tree", "holly", "gift", "star", "candle", "snowflake", "snowflakeB", "snowflakeC",
    "stockings", "wreath", "cocoa", "gingerbread", "candyCanes", "bell", "cake",
    "heart", "berries", "ornamentRed", "ornamentBlue", "ornamentGold",
    "ornamentPurple", "ornamentTeal", "ornamentPink",
  ];

  const sticker = (name, cls = "") =>
    `<img class="sticker ${cls}" src="${STICKER_DIR}${name}.webp" alt="" draggable="false" decoding="async">`;

  const ICONS = Object.fromEntries(STICKERS.map((name) => [name, sticker(name)]));

  /* The cake has a second picture with the candles blown out, plus smoke
     wisps above each candle (positions match the painted candles). */
  ICONS.cake = `<span class="cake-stack">
      ${sticker("cake", "cake-lit")}${sticker("cakeOut", "cake-out")}
      <span class="smoke" style="--x:33%"></span><span class="smoke" style="--x:45%"></span>
      <span class="smoke" style="--x:56%"></span><span class="smoke" style="--x:67%"></span>
    </span>`;


  const heartPath =
    "M32 54C11 41 6 27 14 18.5c6-6.2 14.5-4.5 18 3.5 3.5-8 12-9.7 18-3.5C58 27 53 41 32 54z";

  const DECOR = {
    /* cutouts used around the gift card */
    heart: sticker("heart"),
    candyCane: sticker("candyCanes"),
    gingerbread: sticker("gingerbread"),
    cookieStar: sticker("star"),
    ornamentA: sticker("ornamentRed"),
    ornamentB: sticker("ornamentGold"),
    berries: sticker("berries"),

    /* small SVG details */
    heartPlain: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="${heartPath}" fill="currentColor"/></svg>`,
    bow: `<svg viewBox="-34 -22 68 50" aria-hidden="true" focusable="false"><g filter="url(#wc)">
        <path d="M-3 2-14 24-7 22-4 28 2 4z" fill="#a8222a"/>
        <path d="M3 2 14 24 7 22 4 28-2 4z" fill="#a8222a"/>
        <path d="M0 0C-10-16-32-17-31-4S-10 6 0 0z" fill="#c3343a"/>
        <path d="M0 0C10-16 32-17 31-4S10 6 0 0z" fill="#c3343a"/>
        <path d="M-6-4C-12-10-22-11-26-6M6-4C12-10 22-11 26-6" stroke="#8e1b22" stroke-width="1.6" fill="none" opacity=".6"/>
        <path d="M-10-9C-16-12-22-11-25-8" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse rx="6" ry="5" fill="#9e2a2f"/><ellipse cx="-1.5" cy="-1.5" rx="2" ry="1.4" fill="#fff" opacity=".35"/>
      </g></svg>`,
    lock: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="url(#gold)" stroke="#8a6424" stroke-width="1.2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#8a6424" stroke-width="2"/><circle cx="12" cy="15" r="1.6" fill="#6b4a18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.5 6 8.5 12l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };

  /* Larger pieces placed around the gingerbread house */
  const SCENE = {
    gifts: sticker("gift"),
    snowman: `<img class="sticker" src="assets/scene/snowman.webp" alt="" draggable="false" decoding="async">`,
    lantern: `<img class="sticker" src="assets/scene/lantern.webp" alt="" draggable="false" decoding="async">`,
  };

  window.ADVENT_ICONS = ICONS;
  window.ADVENT_DECOR = DECOR;
  window.ADVENT_SCENE = SCENE;
})();
