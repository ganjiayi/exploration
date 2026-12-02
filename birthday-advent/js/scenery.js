/* ------------------------------------------------------------------
 * Birthday Advent — scenery
 * Paints the snowy European village backdrop and the gingerbread
 * roof as SVG. Uses a seeded random so the village looks the same on
 * every visit.
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  let seed = 1213;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const between = (a, b) => a + rand() * (b - a);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const f = (n) => Math.round(n * 10) / 10;

  /* ---------- Village backdrop ---------- */
  function house(x, base, w, h, o) {
    const top = base - h;
    const roofH = w * between(0.45, 0.65);
    const glow = [];
    let g = "";

    if (o.chimney) {
      const cx = x + w * between(0.62, 0.75);
      g += `<rect x="${f(cx)}" y="${f(top - roofH * 0.75)}" width="${f(w * 0.1)}" height="${f(roofH * 0.6)}" fill="${o.roof}"/>`;
      g += `<rect x="${f(cx - 2)}" y="${f(top - roofH * 0.78)}" width="${f(w * 0.1 + 4)}" height="5" rx="2" fill="#f6f8fc"/>`;
    }
    g += `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" fill="${o.wall}"/>`;
    if (o.shade) g += `<rect x="${f(x + w * 0.72)}" y="${f(top)}" width="${f(w * 0.28)}" height="${f(h)}" fill="#1b2140" opacity=".12"/>`;
    if (o.timber) {
      g += `<path d="M${f(x)} ${f(top + h * 0.42)}h${f(w)}M${f(x + w * 0.33)} ${f(top)}v${f(h)}M${f(x + w * 0.66)} ${f(top)}v${f(h)}" stroke="${o.timber}" stroke-width="${f(w * 0.03)}" opacity=".7"/>`;
    }
    // roof + snow cap
    const l = x - w * 0.08, r = x + w * 1.08, peak = top - roofH;
    g += `<path d="M${f(l)} ${f(top)}L${f(x + w / 2)} ${f(peak)}L${f(r)} ${f(top)}Z" fill="${o.roof}"/>`;
    const t = Math.max(4, w * 0.09);
    g += `<path d="M${f(l - 3)} ${f(top + 2)}L${f(x + w / 2)} ${f(peak - 4)}L${f(r + 3)} ${f(top + 2)}L${f(r - t * 0.4)} ${f(top + t * 0.6)}L${f(x + w / 2)} ${f(peak + t)}L${f(l + t * 0.4)} ${f(top + t * 0.6)}Z" fill="#f6f8fc"/>`;
    // windows
    const cols = Math.max(1, Math.round(w / (o.near ? 30 : 22)));
    const rows = Math.max(1, Math.floor((h - (o.near ? 26 : 14)) / (o.near ? 34 : 22)));
    const ww = o.near ? 12 : 7, wh = o.near ? 16 : 9;
    for (let c = 0; c < cols; c++) {
      for (let rI = 0; rI < rows; rI++) {
        const wx = x + ((c + 0.5) * w) / cols - ww / 2;
        const wy = top + 8 + rI * (o.near ? 34 : 22);
        const lit = rand() < (o.near ? 0.8 : 0.6);
        g += `<rect x="${f(wx)}" y="${f(wy)}" width="${ww}" height="${wh}" rx="${o.near ? 5 : 1.5}" fill="${lit ? "#ffd77e" : "#36456b"}"/>`;
        if (lit) {
          glow.push(`<circle cx="${f(wx + ww / 2)}" cy="${f(wy + wh / 2)}" r="${o.near ? 18 : 9}" />`);
          if (o.near) g += `<path d="M${f(wx + ww / 2)} ${f(wy)}v${wh}M${f(wx)} ${f(wy + wh * 0.55)}h${ww}" stroke="#7a4a35" stroke-width="1.4"/>`;
        }
        if (o.near) g += `<rect x="${f(wx - 2)}" y="${f(wy + wh)}" width="${ww + 4}" height="3" rx="1.5" fill="#f6f8fc"/>`;
      }
    }
    if (o.near) {
      const dx = x + w * between(0.2, 0.6);
      g += `<path d="M${f(dx)} ${base}v-18a7 7 0 0 1 14 0v18z" fill="#5b3324"/>`;
      glow.push(`<circle cx="${f(dx + 7)}" cy="${base - 10}" r="12" />`);
    }
    return { body: g, glow: glow.join("") };
  }

  function tree(x, base, s, color, snow = true) {
    let g = `<rect x="${f(x - s * 0.06)}" y="${f(base - s * 0.18)}" width="${f(s * 0.12)}" height="${f(s * 0.18)}" fill="#3a2a22"/>`;
    for (let i = 0; i < 3; i++) {
      const w = s * (0.55 - i * 0.12), y = base - s * 0.15 - i * s * 0.25, top = y - s * 0.42;
      g += `<path d="M${f(x - w)} ${f(y)}L${f(x)} ${f(top)}L${f(x + w)} ${f(y)}Z" fill="${color}"/>`;
      if (snow) g += `<path d="M${f(x - w * 0.55)} ${f(y - s * 0.16)}L${f(x)} ${f(top + 2)}L${f(x + w * 0.5)} ${f(y - s * 0.18)}Q${f(x)} ${f(y - s * 0.08)} ${f(x - w * 0.55)} ${f(y - s * 0.16)}Z" fill="#eef3fa" opacity=".9"/>`;
    }
    return g;
  }

  function buildVillage(svgEl) {
    const W = 1600, H = 900;
    const out = [];
    out.push(`<defs>
      <linearGradient id="v-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2a50"/><stop offset=".42" stop-color="#3a5384"/>
        <stop offset=".72" stop-color="#7f96c0"/><stop offset="1" stop-color="#c3cfe3"/>
      </linearGradient>
      <linearGradient id="v-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f9fd"/><stop offset="1" stop-color="#d6e0ee"/></linearGradient>
      <filter id="v-wash" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="v-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="v-soft"><feGaussianBlur stdDeviation="22"/></filter>
    </defs>`);
    out.push(`<rect width="${W}" height="${H}" fill="url(#v-sky)"/>`);

    // painterly sky washes
    out.push(`<g filter="url(#v-soft)" opacity=".5">
      <ellipse cx="300" cy="170" rx="380" ry="70" fill="#5d78aa"/>
      <ellipse cx="1250" cy="120" rx="420" ry="80" fill="#4f6a9c"/>
      <ellipse cx="820" cy="300" rx="520" ry="90" fill="#9fb3d4"/>
      <circle cx="1310" cy="150" r="90" fill="#fff4d6" opacity=".5"/>
    </g>`);
    out.push(`<circle cx="1310" cy="150" r="30" fill="#fff8e6" opacity=".9"/>`);

    // stars
    let stars = "";
    for (let i = 0; i < 70; i++) stars += `<circle cx="${f(between(0, W))}" cy="${f(between(0, 320))}" r="${f(between(0.6, 1.8))}" opacity="${f(between(0.3, 0.9))}"/>`;
    out.push(`<g fill="#fffbe9" class="v-stars">${stars}</g>`);

    // mountains
    out.push(`<g filter="url(#v-wash)">
      <path d="M0 560L130 430 240 500 380 360 520 480 640 410 760 500 900 380 1040 470 1180 350 1320 450 1440 390 1600 470V620H0Z" fill="#a9b9d6"/>
      <path d="M380 360 420 400 400 405 440 430 410 430 380 360M1180 350 1220 392 1196 396 1232 420 1200 420 1180 350M900 380 935 412 915 414 945 432 900 380" fill="#f2f5fb"/>
      <path d="M0 600L180 520 320 570 480 500 640 560 820 490 980 560 1150 500 1300 560 1460 510 1600 560V660H0Z" fill="#8397bd"/>
    </g>`);

    // far village row
    const far = [], farGlow = [];
    for (let x = -30; x < W + 30; ) {
      const w = between(36, 70), h = between(40, 85);
      const hs = house(x, 655, w, h, {
        wall: pick(["#55699a", "#5e6f9c", "#4f6290", "#6a7aa6"]),
        roof: pick(["#3b4a75", "#433f66", "#34426b"]),
        chimney: rand() < 0.3,
      });
      far.push(hs.body); farGlow.push(hs.glow);
      x += w + between(4, 22);
    }
    // church on the right
    far.push(`<rect x="1395" y="455" width="54" height="200" fill="#5a6a98"/>
      <path d="M1388 458 1422 330 1456 458Z" fill="#3b4a75"/><path d="M1386 460 1422 326 1458 460 1446 464 1422 360 1398 464Z" fill="#f6f8fc"/>
      <path d="M1422 300v32M1412 312h20" stroke="#e8c77a" stroke-width="4"/>
      <path d="M1410 560v-26a12 12 0 0 1 24 0v26z" fill="#ffd77e"/>
      <circle cx="1422" cy="490" r="11" fill="#ffd77e"/>`);
    farGlow.push(`<circle cx="1422" cy="546" r="26"/><circle cx="1422" cy="490" r="22"/>`);
    out.push(`<g fill="#ffcc66" filter="url(#v-glow)" opacity=".55">${farGlow.join("")}</g>`);
    out.push(`<g filter="url(#v-wash)">${far.join("")}</g>`);

    // tree line
    let trees = "";
    for (let x = -20; x < W + 20; x += between(26, 60)) trees += tree(x, between(680, 700), between(60, 110), pick(["#2c4a49", "#284340", "#33504b"]));
    out.push(`<g filter="url(#v-wash)">${trees}</g>`);

    // middle snow
    out.push(`<path d="M0 700Q200 670 420 690T840 690 1260 682 1600 690V900H0Z" fill="url(#v-snow)" filter="url(#v-wash)"/>`);

    // near houses: left and right clusters (center is behind the gingerbread house)
    const near = [], nearGlow = [];
    const nearHouse = (x, w, h) => {
      const hs = house(x, 770, w, h, {
        near: true, shade: true,
        wall: pick(["#efe2cc", "#e6cdb8", "#d9b3a4", "#cbd3bd", "#e9d9bd"]),
        roof: pick(["#6e3f31", "#7a4a35", "#5f3a33", "#4d5a45"]),
        timber: rand() < 0.5 ? "#7a4a35" : null,
        chimney: rand() < 0.6,
      });
      near.push(hs.body); nearGlow.push(hs.glow);
    };
    for (let x = -60; x < 470; ) { const w = between(90, 140); nearHouse(x, w, between(110, 190)); x += w + between(14, 30); }
    for (let x = 1140; x < W + 60; ) { const w = between(90, 140); nearHouse(x, w, between(110, 190)); x += w + between(14, 30); }
    out.push(`<g fill="#ffc35a" filter="url(#v-glow)" opacity=".7">${nearGlow.join("")}</g>`);
    out.push(`<g filter="url(#v-wash)">${near.join("")}</g>`);

    // near trees
    let nearTrees = "";
    [[500, 130], [560, 90], [1080, 120], [1120, 85], [60, 100], [1560, 120]].forEach(([x, s]) => { nearTrees += tree(x, 790, s, "#2f5230"); });
    // a lit Christmas tree in the square
    nearTrees += tree(1030, 800, 170, "#2c5a3a");
    out.push(`<g filter="url(#v-wash)">${nearTrees}</g>`);
    let baubles = "";
    for (let i = 0; i < 18; i++) baubles += `<circle cx="${f(1030 + between(-50, 50) * (i / 18))}" cy="${f(800 - 30 - (i / 18) * 120)}" r="2.6" fill="${pick(["#ffd77e", "#ff8f7a", "#fff2c4"])}"/>`;
    out.push(`<g class="v-twinkle">${baubles}</g><polygon points="1030,612 1034,624 1046,624 1036,631 1040,643 1030,636 1020,643 1024,631 1014,624 1026,624" fill="#ffd77e"/>`);

    // street lamps
    [[150, 790], [1460, 790]].forEach(([x, y]) => {
      out.push(`<circle cx="${x}" cy="${y - 128}" r="34" fill="#ffd27a" opacity=".35" filter="url(#v-glow)"/>
        <rect x="${x - 3}" y="${y - 120}" width="6" height="120" fill="#2b2b33"/>
        <path d="M${x - 12} ${y - 118}h24l-4-22h-16z" fill="#ffe6a6" stroke="#2b2b33" stroke-width="3"/>
        <path d="M${x - 14} ${y - 140}h28l-14-10z" fill="#2b2b33"/><path d="M${x - 14} ${y - 141}q14-12 28 0" stroke="#f6f8fc" stroke-width="4" fill="none"/>`);
    });

    // foreground snow drifts
    out.push(`<path d="M0 790Q260 760 520 790T1040 786 1600 780V900H0Z" fill="url(#v-snow)" filter="url(#v-wash)"/>
      <path d="M0 840Q300 810 700 840T1600 830V900H0Z" fill="#fbfcfe"/>`);

    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svgEl.innerHTML = out.join("");
  }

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

  window.ADVENT_SCENERY = { buildVillage, buildRoof };
})();
