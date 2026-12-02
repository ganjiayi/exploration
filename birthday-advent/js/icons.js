/* ------------------------------------------------------------------
 * Birthday Advent — illustrations
 *
 * Door icons and gift-card decorations are watercolour cutouts in
 * assets/stickers/ (transparent .webp). To use one on a door, put its
 * file name (without .webp) in the `icon` field in messages.js.
 *
 * The small frame details (bows, garland, padlock, buttons) and the
 * snowman and lantern beside the house are inline SVGs. They use the
 * watercolour filter (#wc) and gold gradient defined in index.html.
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

  const svg = (body, viewBox = "0 0 64 64") =>
    `<svg viewBox="${viewBox}" aria-hidden="true" focusable="false"><g filter="url(#wc)">${body}</g></svg>`;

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
    garland: `<svg viewBox="0 0 160 46" aria-hidden="true" focusable="false"><g filter="url(#wc)">
        <path d="M4 10c30 16 60 20 92 14" stroke="#2f5230" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 5"/>
        <path d="M6 8l10 6M20 14l8-2M30 18l6 6M44 20l8-4M56 24l6 6M68 24l8-6M82 24l6 6" stroke="#4d7d45" stroke-width="5" stroke-linecap="round"/>
        <path d="M100 22C92 10 80 8 72 12c4 1 3 5 6.5 5.5-2 3 .5 5.5 3.5 4.5 0 3.5 4.5 5 7 2.5 2 1 4.5-1 5-3.5z" fill="#3f6b3a"/>
        <path d="M102 22c8-12 20-14 28-10-4 1-3 5-6.5 5.5 2 3-.5 5.5-3.5 4.5 0 3.5-4.5 5-7 2.5-2 1-4.5-1-5-3.5z" fill="#4d7d45"/>
        <circle cx="98" cy="25" r="4.4" fill="#b8282f"/><circle cx="105" cy="24" r="4.4" fill="#c9343a"/><circle cx="101.5" cy="30" r="4.4" fill="#a8222a"/>
        <circle cx="38" cy="22" r="2.6" fill="#c3272f"/><circle cx="64" cy="27" r="2.6" fill="#c99a3e"/><circle cx="18" cy="15" r="2.6" fill="#c99a3e"/>
      </g></svg>`,
    lock: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="url(#gold)" stroke="#8a6424" stroke-width="1.2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="#8a6424" stroke-width="2"/><circle cx="12" cy="15" r="1.6" fill="#6b4a18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14.5 6 8.5 12l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    note: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 18V6l10-2v12" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.6" fill="currentColor"/><circle cx="16.5" cy="16" r="2.6" fill="currentColor"/></svg>`,
    snowcap: `<svg viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 12C4 4 14 1 26 3c8-3 20-4 30-1 10-2 26-1 34 3 7 2 9 6 8 9-2 3-6 2-8 1 0 4-4 6-7 3-3 2-7 1-8-2-4 1-6 0-8-2-5 2-10 2-14 0-2 5-7 6-9 1-5 2-11 2-14-1-3 3-8 2-9-1-4 2-9 2-11-2-4 1-7 0-9-2C3 15 2 14 2 12z" fill="#fffdf8"/><path d="M8 7c10-3 24-3 34-1" stroke="#dfe7f2" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`,
  };

  /* Larger pieces placed around the gingerbread house */
  const SCENE = {
    gifts: sticker("gift"),
    snowman: svg(`
      <ellipse cx="60" cy="150" rx="46" ry="8" fill="#dbe4f0"/>
      <circle cx="60" cy="118" r="34" fill="#fffdf8" stroke="#cdd7e6" stroke-width="2"/>
      <circle cx="60" cy="66" r="25" fill="#fffdf8" stroke="#cdd7e6" stroke-width="2"/>
      <rect x="40" y="16" width="40" height="26" rx="3" fill="#2d2a33"/><rect x="30" y="38" width="60" height="7" rx="3.5" fill="#2d2a33"/>
      <rect x="40" y="31" width="40" height="6" fill="#b3312f"/>
      <path d="M71 31l6-6 3 4z" fill="#3f6b3a"/><circle cx="77" cy="31" r="2.6" fill="#c3272f"/>
      <circle cx="51" cy="62" r="3" fill="#2d2a33"/><circle cx="69" cy="62" r="3" fill="#2d2a33"/>
      <path d="M60 68l20 5-20 3z" fill="#e2762b"/>
      <path d="M49 79q11 6 22 0" stroke="#2d2a33" stroke-width="2.4" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>
      <path d="M34 86q26 14 52 0l2 10q-28 14-56 0z" fill="#b8312f"/>
      <path d="M70 92l4 30 11-2-5-28z" fill="#b8312f"/>
      <path d="M72 100h10M73 108h10M74 116h10" stroke="#f3d9c4" stroke-width="2" stroke-dasharray="2 2"/>
      <circle cx="60" cy="110" r="3.4" fill="#2d2a33"/><circle cx="60" cy="124" r="3.4" fill="#2d2a33"/>
      <path d="M28 104 4 86M8 90l-4-10M92 104l24-18M112 90l6-8" stroke="#7a4a2a" stroke-width="3.4" stroke-linecap="round"/>`,
      "0 0 120 160"),
    lantern: svg(`
      <path d="M42 8a8 8 0 0 1 16 0" stroke="#33261f" stroke-width="3" fill="none"/>
      <path d="M26 30h48l-8-16H34z" fill="#33261f"/>
      <path d="M22 30h56v4H22z" fill="#4a3a30"/>
      <path d="M30 26q20-8 40 0" stroke="#fffdf8" stroke-width="6" stroke-linecap="round" fill="none"/>
      <rect x="28" y="34" width="44" height="66" rx="3" fill="#ffe3a0" stroke="#33261f" stroke-width="4"/>
      <path d="M50 34v66M28 67h44" stroke="#33261f" stroke-width="2" opacity=".55"/>
      <rect x="42" y="70" width="16" height="24" rx="2" fill="#fffaf0"/>
      <path class="flame" d="M50 50c6 8 6 14 0 17-6-3-6-9 0-17z" fill="#f39a2b"/>
      <path d="M50 56c3 4 3 7 0 9-3-2-3-5 0-9z" fill="#ffe7a0"/>
      <path d="M22 100h56l-6 10H28z" fill="#33261f"/>`,
      "0 0 100 112"),
  };

  window.ADVENT_ICONS = ICONS;
  window.ADVENT_DECOR = DECOR;
  window.ADVENT_SCENE = SCENE;
})();
