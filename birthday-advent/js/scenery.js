/* ------------------------------------------------------------------
 * Birthday Advent — scenery
 * Paints the gingerbread roof as SVG. Uses a seeded random so the
 * icing drips and garland look the same on every visit. (The village
 * backdrop is the painted image assets/scene/background.webp.)
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  let seed = 1213;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const between = (a, b) => a + rand() * (b - a);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const f = (n) => Math.round(n * 10) / 10;

  /* ---------- Gingerbread roof ---------- */
  function buildRoof(svgEl) {
    const W = 800, H = 250;
    const eaveY = 190;
    const peak = { x: 400, y: 26 };
    const leftEave = { x: 18, y: eaveY - 28 };
    const rightEave = { x: 782, y: eaveY - 28 };
    const out = [];

    out.push(`<defs>
      <pattern id="ginger-speckle" width="26" height="22" patternUnits="userSpaceOnUse">
        <rect width="26" height="22" fill="#c27d43"/>
        <circle cx="5" cy="6" r="1.4" fill="#8f5226" opacity=".55"/><circle cx="17" cy="15" r="1.1" fill="#8f5226" opacity=".5"/>
        <circle cx="21" cy="4" r="1" fill="#f1c48c" opacity=".55"/><circle cx="9" cy="17" r=".9" fill="#f1c48c" opacity=".5"/>
      </pattern>
      <radialGradient id="ginger-light" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#f0b06c" stop-opacity=".55"/><stop offset="1" stop-color="#7a4220" stop-opacity=".25"/></radialGradient>
      <radialGradient id="win-light"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#ffcf6a"/><stop offset="1" stop-color="#e08a2c"/></radialGradient>
    </defs>`);

    // towers (behind the gable)
    [[64, 160], [636, 160]].forEach(([tx], i) => {
      const tw = 100;
      out.push(`<g filter="url(#wc)">
        <rect x="${tx}" y="56" width="${tw}" height="160" rx="6" fill="url(#ginger-speckle)"/>
        <rect x="${tx}" y="56" width="${tw}" height="160" rx="6" fill="url(#ginger-light)"/>
        <rect x="${tx + 6}" y="62" width="${tw - 12}" height="150" rx="4" fill="none" stroke="#fffaf2" stroke-width="3" stroke-dasharray="0.1 9" stroke-linecap="round"/>
        <path d="M${tx + 30} 132v-34a20 20 0 0 1 40 0v34z" fill="url(#win-light)" stroke="#fffaf2" stroke-width="5" class="roof-window"/>
        <path d="M${tx + 50} 80v52M${tx + 30} 108h40" stroke="#9a5427" stroke-width="3"/>
        <path d="M${tx - 8} 60c0-14 12-22 30-20 12-10 44-10 58 0 18-2 30 6 28 20-2 6-8 6-10 4-2 10-10 12-14 4-4 8-12 8-14 0-6 6-14 6-16-2-6 6-12 4-14-2-4 4-10 4-12 0-4 6-10 6-12-2-6 4-14 2-14-4z" fill="#fffdf8"/>
      </g>`);
      void i;
    });

    // gable body
    const gable = `M0 ${H}V${eaveY}Q0 ${leftEave.y} ${leftEave.x + 20} ${leftEave.y - 8}L${peak.x - 30} ${peak.y + 10}Q${peak.x} ${peak.y - 4} ${peak.x + 30} ${peak.y + 10}L${rightEave.x - 20} ${rightEave.y - 8}Q${W} ${rightEave.y} ${W} ${eaveY}V${H}Z`;
    out.push(`<g filter="url(#wc)"><path d="${gable}" fill="url(#ginger-speckle)"/><path d="${gable}" fill="url(#ginger-light)"/></g>`);

    // piped icing trim following the roof line
    const trim = `M14 ${eaveY + 6}Q14 ${leftEave.y + 18} ${leftEave.x + 34} ${leftEave.y + 8}L${peak.x - 26} ${peak.y + 34}Q${peak.x} ${peak.y + 22} ${peak.x + 26} ${peak.y + 34}L${rightEave.x - 34} ${rightEave.y + 8}Q${W - 14} ${rightEave.y + 18} ${W - 14} ${eaveY + 6}`;
    out.push(`<path d="${trim}" fill="none" stroke="#fffaf2" stroke-width="3" stroke-linecap="round" opacity=".9"/>`);
    out.push(`<path d="${trim}" fill="none" stroke="#fffaf2" stroke-width="7" stroke-dasharray="0.1 14" stroke-linecap="round" transform="translate(0 12)"/>`);

    // thick snow along the top with icing drips
    const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    const L = { x: leftEave.x + 10, y: leftEave.y - 4 }, R = { x: rightEave.x - 10, y: rightEave.y - 4 };
    let drips = "";
    [[L, peak], [peak, R]].forEach(([a, b]) => {
      for (let i = 1; i < 12; i++) {
        const p = lerp(a, b, i / 12);
        const len = between(10, 26);
        drips += `<path d="M${f(p.x - 6)} ${f(p.y + 8)}q0 ${f(len)} 6 ${f(len)}q6 0 6-${f(len)}z"/>`;
      }
    });
    out.push(`<g filter="url(#wc)" fill="#fffdf8">
      <path d="M${L.x - 16} ${L.y + 16}L${peak.x} ${peak.y - 14}L${R.x + 16} ${R.y + 16}" stroke="#fffdf8" stroke-width="34" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
      ${drips}
    </g>`);
    out.push(`<path d="M${L.x} ${L.y - 6}L${peak.x} ${peak.y - 24}L${R.x} ${R.y - 6}" stroke="#dfe7f2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`);

    // garland of greenery with berries along the eaves
    let garland = "";
    [[L, peak], [peak, R]].forEach(([a, b]) => {
      for (let i = 0; i <= 14; i++) {
        const p = lerp(a, b, i / 14);
        if (Math.abs(p.x - peak.x) < 120) continue; // hidden behind the sign
        garland += `<circle cx="${f(p.x)}" cy="${f(p.y + 26)}" r="${f(between(6, 9))}" fill="${pick(["#2f5230", "#3f6b3a", "#4d7d45"])}"/>`;
        if (i % 3 === 1) garland += `<circle cx="${f(p.x + 3)}" cy="${f(p.y + 30)}" r="3.4" fill="#c3272f"/>`;
      }
    });
    out.push(`<g filter="url(#wc)">${garland}</g>`);

    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svgEl.innerHTML = out.join("");
  }

  window.ADVENT_SCENERY = { buildRoof };
})();
