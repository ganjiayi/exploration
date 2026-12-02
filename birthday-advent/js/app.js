/* ------------------------------------------------------------------
 * Birthday Advent — app
 * Builds the doors from js/messages.js, works out which ones are
 * unlocked from the birthday in js/config.js, and runs the gift card.
 *
 * Testing helpers (URL parameters):
 *   ?preview            unlock every door
 *   ?today=2026-12-13   pretend today is this date
 * ------------------------------------------------------------------ */
(function () {
  "use strict";

  const CFG = window.ADVENT_CONFIG;
  const MESSAGES = [...window.ADVENT_MESSAGES].sort((a, b) => a.day - b.day);
  const ICONS = window.ADVENT_ICONS;
  const DECOR = window.ADVENT_DECOR;
  const SCENE = window.ADVENT_SCENE;
  const { startSnow, createConfetti, reduceMotion } = window.ADVENT_EFFECTS;

  const TOTAL = MESSAGES.length;
  const DAY_MS = 864e5;
  const params = new URLSearchParams(window.location.search);
  const PREVIEW = Boolean(CFG.previewAllDoors) || params.has("preview") || window.location.hash === "#preview";

  /* ---------- Dates ---------- */
  const loadedAt = Date.now();
  const fakeToday = (() => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(params.get("today") || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 9, 0, 0) : null;
  })();
  const now = () => (fakeToday ? new Date(fakeToday.getTime() + (Date.now() - loadedAt)) : new Date());
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  function resolveBirthday() {
    const { month, day, year } = CFG.birthday;
    if (year) return new Date(year, month - 1, day);
    const today = startOfDay(now());
    let bday = new Date(today.getFullYear(), month - 1, day);
    if (today - bday > (CFG.celebrateForDays ?? 30) * DAY_MS) bday = new Date(today.getFullYear() + 1, month - 1, day);
    return bday;
  }

  let birthday = resolveBirthday();
  const unlockDate = (day) => new Date(birthday.getFullYear(), birthday.getMonth(), birthday.getDate() - (TOTAL - day));
  const isUnlocked = (day) => PREVIEW || now() >= unlockDate(day);
  const isBirthdayToday = () => startOfDay(now()).getTime() === birthday.getTime();
  const birthdayPassed = () => now() >= birthday;

  const fmtLong = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" });
  const fmtShort = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "long" });

  /* ---------- Text helpers ---------- */
  const fill = (text = "") =>
    String(text).replaceAll("{name}", CFG.partnerName).replaceAll("{from}", CFG.fromName);
  const capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function setParagraphs(el, paragraphs) {
    el.replaceChildren();
    (Array.isArray(paragraphs) ? paragraphs : String(paragraphs).split(/\n{2,}/)).forEach((para) => {
      const p = document.createElement("p");
      fill(para).split("\n").forEach((line, i) => {
        if (i) p.append(document.createElement("br"));
        p.append(line);
      });
      el.append(p);
    });
  }

  /* ---------- Opened-door memory ---------- */
  const storageKey = () => `${CFG.storageKey}-${birthday.getFullYear()}`;
  function loadOpened() {
    try { return new Set(JSON.parse(localStorage.getItem(storageKey())) || []); }
    catch { return new Set(); }
  }
  function saveOpened() {
    try { localStorage.setItem(storageKey(), JSON.stringify([...opened])); } catch { /* private mode: fine */ }
  }
  let opened = loadOpened();

  /* ---------- DOM ---------- */
  const $ = (id) => document.getElementById(id);
  const doorsEl = $("doors");
  const dialog = $("gift");
  const card = $("gift-card");
  const toastEl = $("toast");
  const confetti = createConfetti($("confetti"));
  const doorButtons = new Map();
  let currentDay = null;
  let lastTrigger = null;

  /* ---------- Static copy & scenery ---------- */
  function paintStatic() {
    document.title = fill(CFG.houseTitle);
    $("eyebrow").textContent = fill(CFG.eyebrow);
    $("page-title").textContent = fill(CFG.pageTitle);
    $("lede").textContent = fill(CFG.lede);
    $("house-title").textContent = fill(CFG.houseTitle);
    $("house-subtitle").textContent = fill(CFG.houseSubtitle);
    $("hanging-sign").textContent = fill(CFG.hangingSign);
    $("sign-bow").innerHTML = DECOR.bow;
    $("gift-bow").innerHTML = DECOR.bow;
    document.querySelectorAll(".gift__garland").forEach((el) => (el.innerHTML = DECOR.garland));
    document.querySelector(".gift__x").innerHTML = DECOR.close;
    document.querySelector(".gift__cane").innerHTML = DECOR.candyCane;
    document.querySelector(".gift__cookie").innerHTML = DECOR.gingerbread;
    document.querySelector(".gift__star-cookie").innerHTML = DECOR.cookieStar;
    document.querySelector(".gift__ornament--a").innerHTML = DECOR.ornament("#3f6b3a");
    document.querySelector(".gift__ornament--b").innerHTML = DECOR.ornament("#b8312f");
    document.querySelectorAll(".gift__heart").forEach((el, i) => (el.innerHTML = DECOR.heart(["#c3343a", "#e2777a", "#9e2a2f"][i])));
    $("song-icon").innerHTML = DECOR.note;
    $("decor-lantern").innerHTML = SCENE.lantern;
    $("decor-gifts").innerHTML = SCENE.gifts;
    $("decor-snowman").innerHTML = SCENE.snowman;

    window.ADVENT_SCENERY.buildVillage($("village"));
    window.ADVENT_SCENERY.buildRoof($("roof"));

    // twinkling fairy lights down both sides of the house
    document.querySelectorAll(".lights").forEach((strand) => {
      for (let i = 0; i < 16; i++) {
        const bulb = document.createElement("span");
        bulb.className = "bulb";
        bulb.style.setProperty("--delay", `${(Math.random() * 3).toFixed(2)}s`);
        bulb.style.setProperty("--dur", `${(2 + Math.random() * 2).toFixed(2)}s`);
        strand.append(bulb);
      }
    });
  }

  /* ---------- Doors ---------- */
  const COLOR_CYCLE = ["cream", "red", "cream", "green"];

  function buildDoors() {
    doorsEl.replaceChildren();
    MESSAGES.forEach((msg, i) => {
      const isFinal = msg.day === TOTAL;
      const li = document.createElement("li");
      li.className = isFinal ? "door-slot door-slot--final" : "door-slot";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `door door--${msg.color || COLOR_CYCLE[i % COLOR_CYCLE.length]}${isFinal ? " door--final" : ""}`;
      btn.dataset.day = msg.day;
      btn.setAttribute("aria-haspopup", "dialog");
      btn.innerHTML = `
        <span class="door__frame">
          <span class="door__inside">${DECOR.heartPlain}</span>
          <span class="door__leaf">
            <span class="door__num">${msg.day}</span>
            <span class="door__icon">${ICONS[msg.icon] || DECOR.heart()}</span>
            ${isFinal ? `<span class="door__label">Birthday</span>` : ""}
            <span class="door__hinge door__hinge--top"></span>
            <span class="door__hinge door__hinge--bottom"></span>
            <span class="door__knob"></span>
          </span>
        </span>
        <span class="door__snow">${DECOR.snowcap}</span>
        <span class="door__lock">${DECOR.lock}</span>
        <span class="door__tag">Open me</span>`;
      btn.addEventListener("click", () => onDoorClick(msg.day, btn));
      doorButtons.set(msg.day, btn);

      if (isFinal) {
        const win = (side) => `<span class="window window--${side}" aria-hidden="true"><span class="window__heart">${DECOR.heartPlain}</span></span>`;
        li.innerHTML = win("left");
        li.append(btn);
        li.insertAdjacentHTML("beforeend", win("right"));
      } else {
        li.append(btn);
      }
      doorsEl.append(li);
    });
    refreshDoors();
  }

  function refreshDoors() {
    let todayDoor = null;
    doorButtons.forEach((btn, day) => {
      const unlocked = isUnlocked(day);
      const wasOpened = opened.has(day);
      btn.classList.toggle("is-locked", !unlocked);
      btn.classList.toggle("is-open", wasOpened);
      btn.classList.remove("is-today");
      if (unlocked && !wasOpened) todayDoor = day; // latest unlocked, unopened door
      const when = fmtLong.format(unlockDate(day));
      const label = !unlocked
        ? `Day ${day}, still wrapped. Opens ${when}.`
        : wasOpened
          ? `Day ${day}, opened. Read the message again.`
          : `Day ${day}, ready to open.`;
      btn.setAttribute("aria-label", day === TOTAL ? label.replace(`Day ${day}`, `Day ${day}, the birthday door`) : label);
    });
    if (todayDoor) doorButtons.get(todayDoor).classList.add("is-today");

    const count = [...opened].filter((d) => d >= 1 && d <= TOTAL).length;
    $("progress").textContent = `${count} of ${TOTAL} little gifts opened`;
  }

  function onDoorClick(day, btn) {
    if (!isUnlocked(day)) {
      btn.classList.remove("is-shaking");
      void btn.offsetWidth; // restart animation
      btn.classList.add("is-shaking");
      const daysAway = Math.ceil((unlockDate(day) - now()) / DAY_MS);
      showToast(
        `Door ${day} is still wrapped up — it opens on ${fmtLong.format(unlockDate(day))}` +
        (daysAway > 1 ? ` (${daysAway} sleeps to go).` : " (tomorrow!).")
      );
      return;
    }
    lastTrigger = btn;
    if (!opened.has(day) && !reduceMotion.matches) {
      btn.classList.add("is-opening");
      setTimeout(() => { btn.classList.remove("is-opening"); openGift(day); }, 650);
    } else {
      openGift(day);
    }
  }

  /* ---------- Gift card ---------- */
  function renderGift(day) {
    const msg = MESSAGES.find((m) => m.day === day);
    const isFinal = day === TOTAL;
    currentDay = day;

    dialog.classList.toggle("gift--birthday", isFinal);
    $("gift-day").textContent = `Day ${day} · ${fmtShort.format(unlockDate(day))}`;
    $("gift-icon").innerHTML = ICONS[msg.icon] || DECOR.heart();
    $("gift-icon").classList.remove("is-blown");
    $("gift-banner").hidden = !isFinal;
    $("gift-title").textContent = fill(msg.title);
    setParagraphs($("gift-message"), msg.message);
    $("gift-signoff").textContent = fill(msg.signoff || CFG.defaultSignoff);

    // birthday wish
    $("gift-wish").hidden = !isFinal;
    $("wish-button").disabled = false;
    $("wish-button").textContent = "Blow out the candles";
    $("wish-note").hidden = true;

    // song
    const song = msg.song;
    const audio = $("song-audio");
    audio.pause();
    $("gift-song").hidden = !song;
    if (song) {
      $("song-title").textContent = fill(song.artist ? `${song.title} — ${song.artist}` : song.title);
      if (song.src) { audio.src = song.src; audio.hidden = false; }
      else { audio.removeAttribute("src"); audio.hidden = true; }
    }

    // previous / next
    const prev = day > 1 && isUnlocked(day - 1) ? day - 1 : null;
    const next = day < TOTAL && isUnlocked(day + 1) ? day + 1 : null;
    const nav = (btn, target, dir) => {
      btn.hidden = !target;
      btn.dataset.target = target || "";
      btn.innerHTML = dir === "prev"
        ? `${DECOR.arrowLeft}<span>Day ${target}</span>`
        : `<span>Day ${target}</span>${DECOR.arrowRight}`;
      btn.setAttribute("aria-label", `Open day ${target}`);
    };
    nav($("prev-day"), prev, "prev");
    nav($("next-day"), next, "next");

    if (!opened.has(day)) { opened.add(day); saveOpened(); }
    refreshDoors();
  }

  function openGift(day) {
    renderGift(day);
    dialog.classList.remove("is-closing");
    if (!dialog.open) dialog.showModal();
    card.scrollTop = 0;
    dialog.scrollTop = 0;
    card.focus({ preventScroll: true });
    if (day === TOTAL) setTimeout(() => confetti.celebrate(), 350);
  }

  function switchGift(day) {
    if (!day) return;
    lastTrigger = doorButtons.get(day);
    if (reduceMotion.matches) { renderGift(day); return; }
    card.classList.add("is-turning");
    setTimeout(() => {
      renderGift(day);
      card.classList.remove("is-turning");
      dialog.scrollTop = 0;
      if (day === TOTAL) confetti.celebrate();
    }, 220);
  }

  let closeTimer = null;
  function closeGift() {
    if (!dialog.open || dialog.classList.contains("is-closing")) return;
    $("song-audio").pause();
    const finish = () => {
      clearTimeout(closeTimer);
      dialog.classList.remove("is-closing");
      if (dialog.open) dialog.close();
    };
    if (reduceMotion.matches) return finish();
    dialog.classList.add("is-closing");
    card.addEventListener("animationend", finish, { once: true });
    closeTimer = setTimeout(finish, 500); // safety net
  }

  dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeGift(); });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) return closeGift();
    if (e.target.closest("[data-close]")) closeGift();
  });
  dialog.addEventListener("close", () => {
    confetti.stop();
    currentDay = null;
    lastTrigger?.focus({ preventScroll: false });
  });
  $("prev-day").addEventListener("click", (e) => switchGift(Number(e.currentTarget.dataset.target)));
  $("next-day").addEventListener("click", (e) => switchGift(Number(e.currentTarget.dataset.target)));
  dialog.addEventListener("keydown", (e) => {
    if (e.target.closest("audio")) return;
    if (e.key === "ArrowLeft" && !$("prev-day").hidden) switchGift(currentDay - 1);
    if (e.key === "ArrowRight" && !$("next-day").hidden) switchGift(currentDay + 1);
  });

  $("wish-button").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    $("gift-icon").classList.add("is-blown");
    btn.disabled = true;
    btn.textContent = "Wish made ✨";
    $("wish-note").hidden = false;
    confetti.celebrate();
  });

  /* ---------- Countdown ---------- */
  let lastDayKey = startOfDay(now()).getTime();
  function tickCountdown() {
    const el = $("countdown");
    const t = now();

    // roll over at midnight: new doors unlock
    const dayKey = startOfDay(t).getTime();
    if (dayKey !== lastDayKey) {
      lastDayKey = dayKey;
      const before = birthday.getTime();
      birthday = resolveBirthday();
      if (birthday.getTime() !== before) opened = loadOpened();
      refreshDoors();
      paintBirthdayState();
    }

    if (isBirthdayToday()) {
      el.innerHTML = `<p class="countdown__done">Happy birthday, ${escapeHTML(capitalise(fill("{name}")))}! The last door is open. ♥</p>`;
      return;
    }
    if (birthdayPassed()) {
      el.innerHTML = `<p class="countdown__done">Every door has been opened. See you next year, under the mistletoe.</p>`;
      return;
    }
    const diff = birthday - t;
    const parts = [
      [Math.floor(diff / DAY_MS), "days"],
      [Math.floor(diff / 36e5) % 24, "hours"],
      [Math.floor(diff / 6e4) % 60, "minutes"],
      [Math.floor(diff / 1e3) % 60, "seconds"],
    ];
    if (!el.querySelector(".countdown__grid")) {
      el.innerHTML = `
        <p class="countdown__label">until ${escapeHTML(fill("{name}"))}’s birthday on ${fmtLong.format(birthday)}</p>
        <div class="countdown__grid">${parts.map(([, unit]) => `<div class="countdown__cell"><span class="countdown__value" data-unit="${unit}">0</span><span class="countdown__unit">${unit}</span></div>`).join("")}</div>`;
    }
    parts.forEach(([value, unit]) => {
      const v = el.querySelector(`[data-unit="${unit}"]`);
      const text = unit === "days" ? String(value) : String(value).padStart(2, "0");
      if (v.textContent !== text) v.textContent = text;
    });
    el.setAttribute("aria-label", `${parts[0][0]} days and ${parts[1][0]} hours until the birthday`);
  }

  function paintBirthdayState() {
    document.body.classList.toggle("is-birthday", isBirthdayToday());
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3600);
  }

  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  /* ---------- Reset ---------- */
  // Two taps instead of window.confirm(), which some embedded viewers block.
  let resetArmed = null;
  $("reset").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (!resetArmed) {
      btn.dataset.label = btn.textContent;
      btn.textContent = "Tap again to re-wrap every door";
      resetArmed = setTimeout(() => { btn.textContent = btn.dataset.label; resetArmed = null; }, 4000);
      return;
    }
    clearTimeout(resetArmed); resetArmed = null;
    btn.textContent = btn.dataset.label;
    opened = new Set();
    saveOpened();
    refreshDoors();
    showToast("All doors re-wrapped with fresh ribbon.");
  });

  /* ---------- Start ---------- */
  function validate() {
    const days = MESSAGES.map((m) => m.day);
    const expected = Array.from({ length: TOTAL }, (_, i) => i + 1);
    if (days.join() !== expected.join()) console.warn("[advent] messages.js should contain days 1…" + TOTAL + " exactly once each.", days);
    MESSAGES.forEach((m) => { if (!ICONS[m.icon]) console.warn(`[advent] Unknown icon "${m.icon}" on day ${m.day}; using a heart.`); });
  }

  validate();
  paintStatic();
  buildDoors();
  paintBirthdayState();
  tickCountdown();
  setInterval(tickCountdown, 1000);
  startSnow($("snow"));

  if (isBirthdayToday() && !reduceMotion.matches) {
    const pageConfetti = document.createElement("canvas");
    pageConfetti.className = "page-confetti";
    pageConfetti.setAttribute("aria-hidden", "true");
    document.body.append(pageConfetti);
    setTimeout(() => createConfetti(pageConfetti).celebrate(), 600);
  }
})();
