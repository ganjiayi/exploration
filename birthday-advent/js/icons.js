/* ------------------------------------------------------------------
 * Birthday Advent — illustrations
 * Small inline SVGs painted in a soft watercolour style. Each door
 * icon uses a 64×64 viewBox. Shared gradients and the watercolour
 * filter (#wc) live in the hidden <svg> at the top of index.html.
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  const svg = (body, viewBox = "0 0 64 64", extra = "") =>
    `<svg viewBox="${viewBox}" ${extra} aria-hidden="true" focusable="false"><g filter="url(#wc)">${body}</g></svg>`;

  const heartPath =
    "M32 54C11 41 6 27 14 18.5c6-6.2 14.5-4.5 18 3.5 3.5-8 12-9.7 18-3.5C58 27 53 41 32 54z";

  const bowShape = (cx, cy, s = 1, color = "#b8272f") => `
    <g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M-2 2 -9 14 -5 13 -3 17 1 4z" fill="${color}"/>
      <path d="M2 2 9 14 5 13 3 17 -1 4z" fill="${color}"/>
      <path d="M0 0C-6-8-15-8-15-2S-6 4 0 0z" fill="${color}"/>
      <path d="M0 0C6-8 15-8 15-2S6 4 0 0z" fill="${color}"/>
      <path d="M-3-3C-7-6-11-5-12-3" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle r="3.2" fill="#8e1b22"/>
    </g>`;

  const candyCane = (stroke = 7) => `
    <path d="M40 58V22a9 9 0 0 0-18 0" fill="none" stroke="#d9c3b4" stroke-width="${stroke + 2}" stroke-linecap="round"/>
    <path d="M40 58V22a9 9 0 0 0-18 0" fill="none" stroke="#fff8ef" stroke-width="${stroke}" stroke-linecap="round"/>
    <path d="M40 58V22a9 9 0 0 0-18 0" fill="none" stroke="#c3272f" stroke-width="${stroke}" stroke-dasharray="4 5"/>`;

  const ICONS = {
    snowman: svg(`
      <circle cx="32" cy="45" r="14" fill="#fffdf8" stroke="#c6d1e0" stroke-width="1.5"/>
      <circle cx="32" cy="25" r="10" fill="#fffdf8" stroke="#c6d1e0" stroke-width="1.5"/>
      <path d="M20 44q12 6 24 0" stroke="#dfe6f0" stroke-width="3" fill="none"/>
      <rect x="24" y="7" width="16" height="10" rx="1.5" fill="#2d2a33"/>
      <rect x="20" y="15.5" width="24" height="3" rx="1.5" fill="#2d2a33"/>
      <rect x="24" y="12.5" width="16" height="2.6" fill="#b3312f"/>
      <circle cx="28.5" cy="24" r="1.3" fill="#2d2a33"/><circle cx="35.5" cy="24" r="1.3" fill="#2d2a33"/>
      <path d="M32 26.5l7.5 2-7.5 1.2z" fill="#e2762b"/>
      <path d="M22 32q10 5 20 0l1 4q-11 5-22 0z" fill="#b8312f"/>
      <path d="M36 34l2 11 4.5-1-2.2-10z" fill="#b8312f"/>
      <circle cx="32" cy="41" r="1.4" fill="#2d2a33"/><circle cx="32" cy="47" r="1.4" fill="#2d2a33"/>
      <path d="M18 38l-9-6M46 38l9-6" stroke="#7a4a2a" stroke-width="1.8" stroke-linecap="round"/>`),

    holly: svg(`
      <path d="M31 33C26 21 15 18 6 22c4 1.5 3 6 7 6.5-2.5 3 .5 6.5 4 5.5-.5 4 5 6 8 3 2.5 1.5 5-1 6-4z" fill="#3f6b3a"/>
      <path d="M33 33c5-12 16-15 25-11-4 1.5-3 6-7 6.5 2.5 3-.5 6.5-4 5.5.5 4-5 6-8 3-2.5 1.5-5-1-6-4z" fill="#4d7d45"/>
      <path d="M30 32C24 26 16 24 9 24M34 32c6-6 14-8 21-8" stroke="#2c4a29" stroke-width="1" fill="none"/>
      <circle cx="28" cy="35" r="5" fill="#b8282f"/><circle cx="36.5" cy="34" r="5" fill="#c9343a"/><circle cx="32" cy="41" r="5" fill="#a8222a"/>
      <circle cx="26.5" cy="33.5" r="1.4" fill="#fff" opacity=".7"/><circle cx="35" cy="32.5" r="1.4" fill="#fff" opacity=".7"/><circle cx="30.5" cy="39.5" r="1.4" fill="#fff" opacity=".7"/>`),

    gift: svg(`
      <rect x="12" y="28" width="40" height="28" rx="2" fill="#c3343a"/>
      <rect x="10" y="21" width="44" height="9" rx="2" fill="#d4474b"/>
      <rect x="28.5" y="21" width="7" height="35" fill="#f3e3c7"/>
      <rect x="12" y="30" width="40" height="3" fill="#8e1f25" opacity=".25"/>
      <path d="M32 21c-6-10-16-10-15-4s9 5 15 4zM32 21c6-10 16-10 15-4s-9 5-15 4z" fill="#e9c97d" stroke="#b98d3a" stroke-width="1"/>
      <circle cx="32" cy="20.5" r="3" fill="#c99a3e"/>`),

    star: svg(`
      <polygon points="32,9 37.6,25.2 54.6,25.6 41,35.9 45.9,52.2 32,42.5 18.1,52.2 23,35.9 9.4,25.6 26.4,25.2" fill="url(#gold)" stroke="#b5852e" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M32 15l3.6 11 11.6.3" stroke="#fff6d6" stroke-width="1.6" fill="none" opacity=".8" stroke-linecap="round"/>
      <circle cx="12" cy="13" r="1.4" fill="#f5dc96"/><circle cx="53" cy="48" r="1.2" fill="#f5dc96"/><circle cx="52" cy="12" r="1" fill="#f5dc96"/>`),

    lantern: svg(`
      <circle cx="32" cy="38" r="20" fill="#ffd77e" opacity=".35"/>
      <path d="M27 9a5 5 0 0 1 10 0" stroke="#3b2a22" stroke-width="2" fill="none"/>
      <path d="M22 18h20l-3-6H25z" fill="#3b2a22"/>
      <rect x="22" y="18" width="20" height="30" rx="2" fill="#ffe7a8" stroke="#3b2a22" stroke-width="2.4"/>
      <path d="M32 18v30" stroke="#3b2a22" stroke-width="1.2" opacity=".5"/>
      <rect x="29" y="34" width="6" height="11" rx="1" fill="#fffaf0"/>
      <path class="flame" d="M32 25c3 4 3 7 0 8.5-3-1.5-3-4.5 0-8.5z" fill="#f39a2b"/>
      <path d="M20 48h24l-2 5H22z" fill="#3b2a22"/>`),

    mittens: svg(`
      <path d="M14 14q18-8 36 0" stroke="#7a4a2a" stroke-width="1.4" fill="none"/>
      <g transform="rotate(-8 22 34)">
        <path d="M14 46V27c0-7 4-11 9-11s9 4 9 11v4l3-2c3-2 6 1 4 4l-7 8v5z" fill="#c3343a"/>
        <rect x="12.5" y="44" width="21" height="8" rx="2" fill="#fbf4e8"/>
        <path d="M17 26h10M17 31h10" stroke="#f3d9c4" stroke-width="1.6" stroke-dasharray="2 2"/>
      </g>
      <g transform="rotate(8 42 34) translate(64 0) scale(-1 1)">
        <path d="M14 46V27c0-7 4-11 9-11s9 4 9 11v4l3-2c3-2 6 1 4 4l-7 8v5z" fill="#3f6b3a" transform="translate(-2 0)"/>
        <rect x="10.5" y="44" width="21" height="8" rx="2" fill="#fbf4e8"/>
        <path d="M15 26h10M15 31h10" stroke="#e6efd8" stroke-width="1.6" stroke-dasharray="2 2"/>
      </g>`),

    stockings: svg(`
      <path d="M8 10h48" stroke="#7a4a2a" stroke-width="1.6"/>
      <g>
        <path d="M12 14h13v22l8 6c4 3 1 10-5 9l-12-3c-5-1-6-5-5-9z" fill="#c3343a"/>
        <rect x="10.5" y="11" width="16" height="7" rx="2" fill="#fbf4e8"/>
        <path d="M14 28h9M14 33h9" stroke="#f6c9c6" stroke-width="1.6" stroke-dasharray="2 2"/>
      </g>
      <g transform="translate(22 4)">
        <path d="M12 14h13v22l8 6c4 3 1 10-5 9l-12-3c-5-1-6-5-5-9z" fill="#c3343a"/>
        <rect x="10.5" y="11" width="16" height="7" rx="2" fill="#fbf4e8"/>
        <circle cx="18.5" cy="30" r="3" fill="#fbf4e8"/>
      </g>`),

    wreath: svg(`
      <circle cx="32" cy="31" r="17" fill="none" stroke="#3f6b3a" stroke-width="10"/>
      <circle cx="32" cy="31" r="17" fill="none" stroke="#5a8a4f" stroke-width="4" stroke-dasharray="3 5"/>
      <circle cx="32" cy="31" r="21" fill="none" stroke="#2f5230" stroke-width="2" stroke-dasharray="2 6"/>
      <circle cx="19" cy="22" r="2.4" fill="#c3272f"/><circle cx="45" cy="22" r="2.4" fill="#c3272f"/>
      <circle cx="16" cy="36" r="2.4" fill="#c3272f"/><circle cx="48" cy="36" r="2.4" fill="#c3272f"/>
      <circle cx="32" cy="13" r="2.4" fill="#c3272f"/><circle cx="25" cy="15" r="1.8" fill="#e2b44d"/><circle cx="39" cy="15" r="1.8" fill="#e2b44d"/>
      ${bowShape(32, 48, 0.95)}`),

    cocoa: svg(`
      <path class="steam" d="M26 14c-3-4 3-6 0-10M38 14c-3-4 3-6 0-10" stroke="#e6d7c6" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M32 21c-2.5-3.5-7-1-4 2l4 3 4-3c3-3-1.5-5.5-4-2z" fill="#e2777a"/>
      <path d="M14 28h32v16c0 7-5 12-12 12h-8c-7 0-12-5-12-12z" fill="#b8312f"/>
      <path d="M46 32h3a6 6 0 0 1 0 12h-3" stroke="#b8312f" stroke-width="4" fill="none"/>
      <ellipse cx="30" cy="28.5" rx="16" ry="3.6" fill="#6b3b22"/>
      <rect x="20" y="25" width="6" height="5" rx="1.5" fill="#fffaf0"/><rect x="31" y="24.5" width="6" height="5" rx="1.5" fill="#fffaf0" transform="rotate(12 34 27)"/>
      <path d="M19 38h22M19 44h22" stroke="#fbf4e8" stroke-width="1.8" stroke-dasharray="3 3"/>`),

    gingerbread: svg(`
      <path d="M32 6a8 8 0 0 1 6.5 12.7H46a5 5 0 0 1 0 10h-6v6l6.5 11a5 5 0 0 1-8.6 5L32 42l-5.9 8.7a5 5 0 0 1-8.6-5L24 35v-6h-6a5 5 0 0 1 0-10h7.5A8 8 0 0 1 32 6z" fill="#c47a3d" stroke="#9a5427" stroke-width="1.2"/>
      <circle cx="29" cy="12.5" r="1.3" fill="#4a2a1d"/><circle cx="35" cy="12.5" r="1.3" fill="#4a2a1d"/>
      <path d="M28.5 16q3.5 2.6 7 0" stroke="#fffaf2" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <circle cx="32" cy="25" r="1.6" fill="#c3272f"/><circle cx="32" cy="31" r="1.6" fill="#3f6b3a"/>
      <path d="M44 20.5v6.5M20 20.5v6.5M38.5 45l-2.5 3.5M25.5 45l2.5 3.5" stroke="#fffaf2" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="1.5 1.6"/>`),

    candyCanes: svg(`
      <g transform="rotate(-16 32 40) translate(-6 0)">${candyCane(6)}</g>
      <g transform="rotate(16 32 40) translate(6 0) translate(64 0) scale(-1 1)">${candyCane(6)}</g>
      ${bowShape(32, 40, 0.9)}`),

    bell: svg(`
      <path d="M32 12c-9 0-14 8-14 18v8l-5 7h38l-5-7v-8c0-10-5-18-14-18z" fill="url(#gold)" stroke="#a67a2a" stroke-width="1.3"/>
      <path d="M24 22c1-4 3-6 6-7" stroke="#fff4cf" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
      <rect x="13" y="44" width="38" height="3" rx="1.5" fill="#a67a2a"/>
      <circle cx="32" cy="51" r="4" fill="#c99a3e" stroke="#a67a2a"/>
      ${bowShape(32, 12, 0.85)}`),

    cake: svg(`
      <ellipse cx="32" cy="56" rx="26" ry="4" fill="#e9dcc6"/>
      <rect x="10" y="38" width="44" height="17" rx="3" fill="#f6d7d0"/>
      <path d="M10 41q4 6 8 0t8 0 8 0 8 0 8 0 4 0v-3H10z" fill="#fffaf2"/>
      <rect x="10" y="49" width="44" height="3" fill="#c3343a" opacity=".85"/>
      <rect x="17" y="26" width="30" height="13" rx="3" fill="#fbe9df"/>
      <path d="M17 29q3.75 5 7.5 0t7.5 0 7.5 0 7.5 0v-3H17z" fill="#fffaf2"/>
      <path d="M32 47c-3-4-8-1-5 2l5 4 5-4c3-3-2-6-5-2z" fill="#c3343a"/>
      <g class="candles">
        <rect x="23" y="15" width="3" height="11" rx="1" fill="#7aa36e"/>
        <rect x="30.5" y="13" width="3" height="13" rx="1" fill="#e2777a"/>
        <rect x="38" y="15" width="3" height="11" rx="1" fill="#e2b44d"/>
        <path class="flame" d="M24.5 7c2.5 3 2.5 6 0 7.5-2.5-1.5-2.5-4.5 0-7.5z" fill="#f39a2b"/>
        <path class="flame" d="M32 5c2.5 3 2.5 6 0 7.5-2.5-1.5-2.5-4.5 0-7.5z" fill="#f39a2b"/>
        <path class="flame" d="M39.5 7c2.5 3 2.5 6 0 7.5-2.5-1.5-2.5-4.5 0-7.5z" fill="#f39a2b"/>
      </g>`),
  };

  /* Decorations used around the gift card and the house */
  const DECOR = {
    heart: (fill = "#c3343a") =>
      svg(`<path d="${heartPath}" fill="${fill}"/><path d="M19 23c1.5-3 4-4 6-3.5" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" fill="none" stroke-linecap="round"/>`),
    heartPlain: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="${heartPath}" fill="currentColor"/></svg>`,
    candyCane: svg(candyCane(7)),
    gingerbread: ICONS.gingerbread,
    ornament: (fill = "#3f6b3a") =>
      svg(`<path d="M32 2v14" stroke="#c99a3e" stroke-width="1.2"/>
        <rect x="27" y="14" width="10" height="6" rx="1.5" fill="url(#gold)"/>
        <circle cx="32" cy="36" r="16" fill="${fill}"/>
        <path d="M17 34q15 7 30 0" stroke="#e8c77a" stroke-width="2" fill="none"/>
        <path d="M17 39q15 7 30 0" stroke="#e8c77a" stroke-width="1" fill="none" stroke-dasharray="2 3"/>
        <ellipse cx="25" cy="29" rx="4" ry="6" fill="#fff" opacity=".28" transform="rotate(30 25 29)"/>`),
    cookieStar: svg(`
      <polygon points="32,9 37.6,25.2 54.6,25.6 41,35.9 45.9,52.2 32,42.5 18.1,52.2 23,35.9 9.4,25.6 26.4,25.2" fill="#d79a55" stroke="#a8652f" stroke-width="1.4" stroke-linejoin="round"/>
      <polygon points="32,15 36,27 49,27.5 38.6,35.2 42.4,47.6 32,40.3 21.6,47.6 25.4,35.2 15,27.5 28,27" fill="none" stroke="#fffaf2" stroke-width="1.6" stroke-dasharray="2 2"/>`),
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

  /* Larger scene pieces placed around the gingerbread house */
  const SCENE = {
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
    gifts: svg(`
      <rect x="6" y="40" width="56" height="44" rx="3" fill="#f3e6cf"/><rect x="30" y="40" width="8" height="44" fill="#c3343a"/><rect x="6" y="56" width="56" height="8" fill="#c3343a"/>
      <rect x="2" y="32" width="64" height="10" rx="2" fill="#fbf2df"/><rect x="30" y="32" width="8" height="10" fill="#a8222a"/>
      ${bowShape(34, 30, 1.2)}
      <rect x="64" y="56" width="40" height="28" rx="3" fill="#3f6b3a"/><rect x="80" y="56" width="7" height="28" fill="#e2b44d"/><rect x="62" y="52" width="44" height="7" rx="2" fill="#4d7d45"/>
      ${bowShape(84, 51, 0.8, "#c99a3e")}
      <path d="M0 84q55-10 110 0v6H0z" fill="#fffdf8"/>`,
      "0 0 110 90"),
  };

  window.ADVENT_ICONS = ICONS;
  window.ADVENT_DECOR = DECOR;
  window.ADVENT_SCENE = SCENE;
})();
