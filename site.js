{
const main = document.getElementById("main");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const img = (p, extra = "") => `<img src="${esc(p.src)}" alt="${esc(p.alt)}"${p.w ? ` width="${+p.w}" height="${+p.h}"` : ""} ${extra}>`;
// Phones get the smaller copy in photos/phone (same file name); computers and tablets always get the full photo.
const PHONE = "(hover:none) and (max-width:699px),(hover:none) and (max-height:499px)";
const phone = (src, tag) => `<picture><source media="${PHONE}" srcset="${esc(src.replace(/^photos\//, "photos/phone/"))}">${tag}</picture>`;
const photo = (p, extra) => phone(p.src, img(p, extra));
// no phone copy for this photo: use the full one
document.addEventListener("error", e => { if (e.target.tagName === "IMG") e.target.parentNode.querySelector("source")?.remove(); }, true);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
// one item in the viewer: a photo, or a video behind a big play button (its own controls appear once it plays)
const slide = p => p.video
  ? `<div class="player"><video src="${esc(p.video)}" poster="${esc(p.src)}" aria-label="${esc(p.alt)}" width="${+p.w}" height="${+p.h}" playsinline preload="metadata"></video><button type="button" class="play" aria-label="Play ${esc(p.alt)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l12-7z"/></svg></button></div>`
  : photo(p);
// Films only start when someone clicks the play button; the button comes back at the end.
main.addEventListener("click", e => {
  const play = e.target.closest(".play");
  if (!play) return;
  const v = play.previousElementSibling;
  play.hidden = true;
  v.controls = true;
  v.play().catch(() => {}); // the controls are there if the browser refuses
  v.focus({ preventScroll: true });
  v.onended = () => { v.controls = false; play.hidden = false; v.load(); }; // load() brings the still back
});
const slug = s => s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const YEARS = [...ARCHIVE].sort((a, b) => b.year - a.year);
const all = YEARS.flatMap(y => y.photos);
YEARS.forEach((y, i) => { y.first = i ? YEARS[i - 1].first + YEARS[i - 1].photos.length : 0; });
let go = null; // moves the open viewer, for the arrow keys

// [desktop columns, how it lines up with its row, phone columns], repeated down the archive; the rhythm changes row by row
const SLOTS = [
  // big, with a small one low beside it
  ["1 / span 8", "start", "1 / span 6"], ["10 / span 3", "end", "3 / span 4"],
  // one on its own, to the right
  ["5 / span 8", "start", "1 / span 6"],
  // three in a row
  ["1 / span 4", "start", "1 / span 3"], ["5 / span 4", "start", "4 / span 3"], ["9 / span 4", "start", "1 / span 6"],
  // two that fill the width
  ["1 / span 5", "end", "1 / span 4"], ["6 / span 7", "start", "1 / span 6"],
  // one in the middle
  ["4 / span 6", "start", "2 / span 4"],
  // small, then large
  ["2 / span 3", "center", "3 / span 4"], ["6 / span 7", "start", "1 / span 6"],
  // large, then small
  ["1 / span 7", "start", "1 / span 3"], ["9 / span 4", "end", "4 / span 3"],
  // edge to edge
  ["1 / span 12", "start", "1 / span 6"]
];
// tall photos take fewer columns, so they don't run past the screen
const fit = (slot, p) => p.h > p.w ? slot.replace(/\d+$/, n => Math.max(3, Math.ceil(n / 2))) : slot;

const seriesList = () => SERIES.map(s => {
  const c = s.cover, dates = s.dates ? `<span class="dates">${esc(s.dates)}</span>` : "";
  return s.redacted
    ? `<span class="redacted"><span class="pic">${esc(s.sign || "")}</span><span><span class="sr">Redacted</span>${s.redacted.map(w => `<i style="width:${w}em"></i>`).join("")}</span>${dates}</span>`
    : `<a href="#series-${slug(s)}"><span class="pic"${c?.whole ? ` style="background:${esc(c.whole)}"` : ""}>${c
      ? `${phone(c.src, `<img src="${esc(c.src)}" alt="" style="${c.whole ? "object-fit:contain;object-position:top" : `object-position:${esc(c.at || "50%")} 50%`}">`)}${c.mark ? `<svg viewBox="0 0 200 205.6" aria-hidden="true" style="--logo:${esc(c.mark)}"><use href="#b"/></svg>` : ""}` : ""}</span><span>${esc(s.title)}</span>${dates}</a>`;
}).join("");

const contact = () => `<section aria-label="Contact"><a class="plain" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>${
  SITE.instagram ? `<br><a class="plain" href="https://instagram.com/${esc(SITE.instagram)}">@${esc(SITE.instagram)}</a>` : ""}${SITE.places ? `<br>${esc(SITE.places)}` : ""}</section>`;

const viewer = photos => `<div class="strip" tabindex="0" aria-label="Photos">${photos.map(slide).join("")}</div>
  <div class="controls">${photos.length > 1 ? `<button type="button" data-step="-1">Prev</button>` : ""}<span class="caption muted" aria-live="polite"></span>${photos.length > 1 ? `<button type="button" data-step="1">Next</button>` : ""}</div>`;

function startViewer(photos, start = 0, onShow = () => {}) {
  const strip = main.querySelector(".strip"), caption = main.querySelector(".caption");
  let now = -1;
  const show = i => { if (i !== now && photos[i]) { now = i; const n = `${i + 1} of ${photos.length}`; caption.textContent = (label => label ? `${label}, ${n}` : n)(photos === all ? YEARS.findLast(y => y.first <= i).year : photos[i].shoot);
    [...strip.children].forEach((el, k) => { if (k !== i) el.querySelector?.("video")?.pause(); });
    onShow(i); } };
  strip.scrollLeft = start * strip.clientWidth;
  show(start);
  strip.classList.add("smooth");
  strip.addEventListener("scroll", () => show(Math.round(strip.scrollLeft / strip.clientWidth)));
  go = step => { strip.scrollLeft = ((now + step + photos.length) % photos.length) * strip.clientWidth; };
  main.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => go(+b.dataset.step)));
}

// year: section to start at. one: single-photo view, opening on photo number start.
function archive({ year, one = false, start = 0 } = {}) {
  go = null;
  main.innerHTML = `<h1 hidden>Archive</h1><div class="bar">
    <div class="switch" role="group" aria-label="Year">${YEARS.map(y => `<button type="button" data-year="${esc(y.year)}">${esc(y.year)}</button>`).join("")}</div>
    <div class="switch"><button type="button" data-one aria-pressed="${one}">One by one</button></div>
    <a class="back" href="${esc(archiveFrom)}"><span aria-hidden="true">←</span> Back</a></div>` +
    (one ? `<div class="single">${viewer(all)}</div>` : YEARS.map((y, k) =>
      `<section class="year" id="year-${esc(y.year)}"><h2>${esc(y.year)}</h2><div class="scatter">${y.photos.map((p, i) => {
        const [slot, a, cm] = SLOTS[(i + [0, 2, 8][k % 3]) % SLOTS.length], c = p.columns || slot;
        return `<button type="button" data-i="${y.first + i}" style="--c:${fit(c, p)};--a:${a};--cm:${fit(cm, p)}">${photo(p, 'loading="lazy"')}</button>`;
      }).join("")}</div></section>`).join(""));
  const jump = (y, behavior) => document.getElementById("year-" + y).scrollIntoView({ behavior });
  main.querySelectorAll("[data-year]").forEach(b => b.addEventListener("click", () => {
    if (one) archive({ year: b.dataset.year });
    else jump(b.dataset.year, calm.matches ? "instant" : "smooth");
  }));
  // One by one switches on and off; a year also goes back to the full archive
  main.querySelector("[data-one]").addEventListener("click", () => {
    const now = main.querySelector("[data-year][aria-current]")?.dataset.year;
    const y = YEARS.find(x => x.year === now) || YEARS[0];
    if (one) archive({ year: y.year });
    else { archive({ one: true, start: y.first }); scrollTo(0, 0); }
  });
  main.querySelectorAll("[data-i]").forEach(el => el.addEventListener("click", () => { archive({ one: true, start: +el.dataset.i }); scrollTo(0, 0); }));
  if (one) startViewer(all, start, i => markYear(YEARS.findLast(y => y.first <= i).year));
  else { if (year) jump(year, "instant"); trackYear(); }
}

// a series of photos: title top centre, One by one under it, Back under the logo; the photos fill the width below
// Rows are built from the photos' shapes: a landscape counts double, and each row fills all 12 columns.
const wide = p => p.w > p.h;
function rows(photos) {
  const out = [], rest = [...photos];
  while (rest.length) {
    const row = [], size = () => row.reduce((n, p) => n + 1 + wide(p), 0);
    if (rest[0].full) { out.push([[rest.shift()], 2]); continue; }
    while (rest.length && !rest[0].full && size() < 3) row.push(rest.shift());
    if (rest.length === 1 && size() === 3 && !wide(rest[0])) row.push(rest.shift()); // no portrait left on its own
    out.push([row, size()]);
  }
  let n = 0, r = -1;
  return out.flatMap(([row, size]) => {
    if (row[0].full) return [[row[0], "--c:1 / span 12;--cm:1 / span 6"]]; // not counted, so the rows around it keep their sizes
    r++;
    const pair = row.length === 2 && row.every(wide); // two landscapes: one larger, one smaller, swapping sides
    let col = 1;
    return row.map((p, i) => {
      const big = pair && i === r % 2;
      const span = pair ? (big ? 7 : 5) : row.length === 1 ? 12 : 12 * (1 + wide(p)) / size;
      const phone = pair ? (big ? 6 : 5) : wide(p) ? 6 : 4;
      const style = `--c:${col} / span ${span};--cm:${n++ % 2 ? 7 - phone : 1} / span ${phone}`;
      col += span;
      return [p, style];
    });
  });
}
// the open pages, filling the window: drag or scroll to look around; click, pinch, + and - to change the size
function zoom(pages) {
  const box = document.createElement("dialog");
  box.className = "zoom";
  box.setAttribute("aria-label", "Zoom");
  box.innerHTML = `<div class="view" tabindex="0"><div class="sheet" style="--n:${pages.length}">${pages.join("")}</div></div>
    <div class="tools"><button type="button" data-by="-1" aria-label="Zoom out">−</button><button type="button" data-by="1" aria-label="Zoom in">+</button><button type="button" data-close>Close</button></div>`;
  document.body.append(box);
  const view = box.querySelector(".view"), sheet = box.querySelector(".sheet"), max = 5;
  let z = 1;
  // change the size while keeping the point at x, y (in the window) where it is
  const size = (to, x = innerWidth / 2, y = innerHeight / 2) => {
    const was = sheet.getBoundingClientRect(), fx = (x - was.left) / was.width, fy = (y - was.top) / was.height;
    z = Math.max(1, Math.min(max, to));
    sheet.style.setProperty("--z", z);
    const is = sheet.getBoundingClientRect();
    view.scrollLeft += is.left + fx * is.width - x;
    view.scrollTop += is.top + fy * is.height - y;
    view.classList.toggle("fit", z === 1);
    box.querySelectorAll("[data-by]").forEach(b => {
      const off = z === (b.dataset.by > 0 ? max : 1);
      if (off && b === document.activeElement) view.focus(); // keep the keyboard working here
      b.disabled = off;
    });
  };
  box.addEventListener("close", () => { box.remove(); document.documentElement.classList.remove("zoomed"); });
  box.querySelector("[data-close]").addEventListener("click", () => box.close());
  box.querySelectorAll("[data-by]").forEach(b => b.addEventListener("click", () => size(z * (b.dataset.by > 0 ? 1.5 : 1 / 1.5))));
  box.addEventListener("keydown", e => {
    e.stopPropagation(); // the arrow keys look around here instead of turning pages
    if (e.key === "+" || e.key === "=") size(z * 1.5);
    else if (e.key === "-") size(z / 1.5);
    else if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      view.scrollBy(by[0] * 120, by[1] * 120);
    }
  });
  // mouse: drag to look around, click to zoom in or back out
  let drag = null, moved = false;
  view.addEventListener("pointerdown", e => {
    moved = false;
    if (e.pointerType !== "mouse" || e.button) return;
    drag = [e.clientX, e.clientY, view.scrollLeft, view.scrollTop];
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener("pointermove", e => {
    if (!drag) return;
    const x = e.clientX - drag[0], y = e.clientY - drag[1];
    if (Math.hypot(x, y) > 4) { moved = true; view.classList.add("dragging"); }
    if (moved) view.scrollTo(drag[2] - x, drag[3] - y);
  });
  const drop = () => { drag = null; view.classList.remove("dragging"); };
  view.addEventListener("pointerup", drop);
  view.addEventListener("pointercancel", drop);
  view.addEventListener("click", e => { if (!moved) size(z > 1 ? 1 : 2.5, e.clientX, e.clientY); moved = false; });
  view.addEventListener("wheel", e => { // trackpad pinch, or ctrl and the wheel
    if (!e.ctrlKey) return;
    e.preventDefault();
    size(z * Math.exp(-e.deltaY * .01), e.clientX, e.clientY);
  }, { passive: false });
  // two fingers
  let pinch = null;
  const gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  view.addEventListener("touchstart", e => { if (e.touches.length === 2) { e.preventDefault(); pinch = [gap(e.touches), z]; } }, { passive: false });
  view.addEventListener("touchmove", e => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const t = e.touches;
    size(pinch[1] * gap(t) / pinch[0], (t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2);
  }, { passive: false });
  view.addEventListener("touchend", e => { if (e.touches.length < 2) pinch = null; });
  document.documentElement.classList.add("zoomed");
  box.showModal();
  view.focus();
  // on a tall screen start with one page across the width, skipping a blank inside cover
  size(pages.length === 2 && innerHeight > innerWidth ? 2 : 1);
  if (z > 1) view.scrollLeft = pages[0].includes("page ink") ? view.scrollWidth : 0;
}

function gallery(s, { one = false, start = 0 } = {}) {
  go = null;
  let now = start;
  main.innerHTML = `<div class="gallery${s.logo ? " with-logo" : ""}"><div class="top"><h1 class="big">${s.logo ? `<img src="${esc(s.logo.src)}" alt="${esc(s.title)}" width="${+s.logo.w}" height="${+s.logo.h}">` : esc(s.title)}</h1>
    <div class="switch">${s.magazine ? `<button type="button" data-mag>Magazine</button>` : ""}<button type="button" data-one aria-pressed="${one}">One by one</button></div>
    <a class="back" href="${esc(cameFrom)}"><span aria-hidden="true">←</span> Back</a></div>` +
    (one ? `<div class="centred" style="--r:${Math.max(...s.photos.map(p => p.w / p.h))};--tall:${Math.min(...s.photos.map(p => p.w / p.h))}">${viewer(s.photos)}</div>`
      : [...new Set(s.photos.map(p => p.shoot))].map(shoot => `<section class="shoot">${shoot ? `<h2>${esc(shoot)}</h2>` : ""}<div class="scatter">${
        rows(s.photos.filter(p => p.shoot === shoot)).map(([p, style]) =>
          p.video ? `<div class="clip" data-i="${s.photos.indexOf(p)}" style="${style};--r:${p.w / p.h}">${slide(p)}</div>`
          : `<button type="button" data-i="${s.photos.indexOf(p)}" style="${style}">${photo(p, 'loading="lazy"')}</button>`).join("")}</div></section>`).join("")) + "</div>";
  // a film pauses when it is scrolled away
  const seen = new IntersectionObserver(es => es.forEach(({ isIntersecting, target }) => { if (!isIntersecting) target.pause(); }), { threshold: .1 });
  main.querySelectorAll(".clip video").forEach(v => seen.observe(v));
  const open = i => { gallery(s, { one: true, start: i }); scrollTo(0, 0); };
  main.querySelectorAll("button[data-i]").forEach(el => el.addEventListener("click", () => open(+el.dataset.i)));
  main.querySelector("[data-one]").addEventListener("click", () => {
    if (one) { // back to scrolling, at the photo that was showing
      gallery(s);
      if (now) main.querySelector(`[data-i="${now}"]`).scrollIntoView({ block: "center", behavior: "instant" });
    } else open(Math.max(0, [...main.querySelectorAll("[data-i]")].findIndex(el => el.getBoundingClientRect().bottom > innerHeight * .3)));
    main.querySelector("[data-one]").focus({ preventScroll: true });
  });
  main.querySelector("[data-mag]")?.addEventListener("click", () => { magazine(s); scrollTo(0, 0); });
  if (one) startViewer(s.photos, start, i => { now = i; });
}

// a series as a magazine: front cover, then double pages that turn; click a page, swipe or use the arrow keys
function magazine(s) {
  const m = s.magazine, find = x => x.src ? x : s.photos.find(p => p.src === x);
  // page numbers in the bottom outer corners; the editor's note is page 1
  let count = 0;
  const number = p => `<span class="number${p.side === "right" ? " dark" : ""}" aria-hidden="true">${++count}</span>`;
  const inner = `<div class="page ink"></div>`, half = (p, side) => `<div class="page wide ${side}"><img src="${esc(p.src)}" alt="${side === "l" ? esc(p.alt) : ""}">${number(p)}</div>`;
  // each opening is [left page, right page]
  const openings = [["", `<div class="page"><img class="cover-art" src="${esc(m.cover)}" alt="The front cover of ${esc(s.title)}"></div>`],
    ...m.pages.map(x => x[0].side === "right" ? [inner, `<div class="page tall">${img(x[0])}${number(x[0])}</div>`]
      : x.length === 1 ? [half(find(x[0]), "l"), half(find(x[0]), "r")]
      : x.map(src => `<div class="page tall">${img(find(src), src.at ? `style="object-position:${esc(src.at)} 50%"` : "")}${number(find(src))}</div>`)),
    [inner.replace("ink", "ink back-cover"), ""]];
  const last = openings.length - 1;
  main.innerHTML = `<div class="gallery${s.logo ? " with-logo" : ""}"><div class="top"><h1 class="big">${s.logo ? `<img src="${esc(s.logo.src)}" alt="${esc(s.title)}" width="${+s.logo.w}" height="${+s.logo.h}">` : esc(s.title)}</h1>
    <div class="switch"><button type="button" data-zoom>Zoom</button><button type="button" data-all>All photos</button></div>
    <a class="back" href="${esc(cameFrom)}"><span aria-hidden="true">←</span> Back</a></div>
    <div class="magazine" style="--paper-ink:${esc(m.colour)}"><div class="stage" role="group" aria-label="Magazine. Use the left and right arrow keys to turn the pages."><div class="book">${openings.slice(0, -1).map((o, i) =>
      `<div class="leaf"><div class="face front">${o[1]}</div><div class="face rear">${openings[i + 1][0]}</div></div>`).join("")}</div></div>
    <span class="caption sr" aria-live="polite"></span></div></div>`;
  const book = main.querySelector(".book"), leaves = [...book.children], caption = main.querySelector(".caption");
  let now = 0;
  const show = () => {
    book.className = "book" + (now === 0 ? " front-shut" : now === last ? " back-shut" : "");
    leaves.forEach((leaf, i) => {
      const turned = i < now;
      leaf.style.transform = `translateZ(${(turned ? i + 1 : last - i) * .1}px) rotateY(${turned ? -180 : 0}deg)`;
      leaf.children[0].setAttribute("aria-hidden", i !== now);
      leaf.children[1].setAttribute("aria-hidden", i !== now - 1);
    });
    caption.textContent = now === 0 ? "Front cover" : now === last ? "Back cover" : `Opening ${now} of ${last - 1}`;
  };
  go = step => { const to = Math.max(0, Math.min(last, now + step)); if (to !== now) { now = to; show(); } };
  const stage = main.querySelector(".stage");
  let from = null, swiped = false;
  stage.addEventListener("touchstart", e => { from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; swiped = false; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (!from) return;
    const x = e.changedTouches[0].clientX - from[0], y = e.changedTouches[0].clientY - from[1];
    if (Math.abs(x) > 30 && Math.abs(x) > Math.abs(y)) { swiped = true; go(x < 0 ? 1 : -1); }
  });
  stage.addEventListener("click", e => {
    if (swiped) { swiped = false; return; }
    const box = stage.getBoundingClientRect();
    go(now === 0 ? 1 : now === last ? -1 : e.clientX < box.left + box.width / 2 ? -1 : 1);
  });
  main.querySelector("[data-zoom]").addEventListener("click", () => zoom(openings[now].filter(Boolean)));
  main.querySelector("[data-all]").addEventListener("click", () => { gallery(s); scrollTo(0, 0); });
  show();
}

function markYear(year) {
  main.querySelectorAll("[data-year]").forEach(b =>
    b.dataset.year === year ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
}

// underline the year you are looking at while scrolling
function trackYear() {
  const sections = [...main.querySelectorAll(".year")];
  if (sections.length) markYear((sections.findLast(s => s.getBoundingClientRect().top < innerHeight * .3) || sections[0]).id.slice(5));
}

let archiveFrom = "#index"; // the last page that was not the archive, for its Back link
let shown, cameFrom = "#series"; // cameFrom: the same for a series; it skips the archive too, so the two Back links never loop
function route() {
  shown = location.hash;
  const hash = location.hash.slice(1) || "index";
  const s = SERIES.find(x => !x.redacted && hash === "series-" + slug(x));
  const year = YEARS.find(y => hash === "archive-" + y.year)?.year;
  const page = s ? "series" : year ? "archive" : ["series", "archive", "about"].includes(hash) ? hash : "index";
  document.body.classList.toggle("home", page === "index");
  document.body.classList.toggle("work", page === "series" && !s);
  if (!s && page !== "archive") cameFrom = location.hash || "#index";
  if (page !== "archive") archiveFrom = location.hash || "#index";
  go = null;
  document.querySelector(".zoom")?.close();
  document.querySelectorAll("nav a").forEach(a =>
    a.hash === "#" + page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (s) {
    const film = s.photos.length === 1 && s.photos[0].video && s.photos[0]; // a lone video sits in the middle of the page, with no text
    if (s.photos.length && !film && !s.text) { (s.magazine ? magazine : gallery)(s); return scrollTo(0, 0); }
    main.innerHTML = !s.photos.length ? `<h1 hidden>${esc(s.title)}</h1>` : film
      ? `<h1 hidden>${esc(s.title)}</h1><div class="film" style="--r:${film.w / film.h}">${viewer(s.photos)}</div>`
      : `<div class="cols series"><div>${viewer(s.photos)}</div><div class="text">
      <h1>${esc(s.title)}</h1>${s.text ? `<p>${esc(s.text)}</p>` : ""}</div></div>`;
    main.insertAdjacentHTML("afterbegin", `<a class="back" href="${esc(cameFrom)}"><span aria-hidden="true">←</span> Back</a>`);
    if (s.photos.length) startViewer(s.photos);
  } else if (page === "archive") { scrollTo(0, 0); return archive({ year }); }
  else if (page === "series") main.innerHTML = `<h1 hidden>Work</h1><div class="titles">${seriesList()}</div>`;
  else if (page === "about") main.innerHTML = `<div class="about">${contact()}<div class="cover">${photo(SITE.aboutPhoto || all[0])}</div><div class="text"><p>${esc(SITE.about)}</p>${SITE.aboutSmall ? `<p class="aside">${esc(SITE.aboutSmall)}</p>` : ""}</div></div>`;
  else main.innerHTML = `<h1><svg viewBox="0 0 1156 487" role="img" aria-label="Benjamin"><use href="#logo"/></svg></h1><div class="under"><div class="years">${
    [...YEARS].reverse().map(x => `<a href="#archive-${esc(x.year)}">${esc(x.year)}</a>`).join("")}</div></div>`;
  scrollTo(0, 0);
}

document.getElementById("copy").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;
addEventListener("hashchange", () => { if (location.hash !== shown) route(); });
// open a series inside the click itself: Safari only allows sound to start there
main.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#series-"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  location.hash = a.hash;
  route();
});
addEventListener("scroll", trackYear, { passive: true });
addEventListener("keydown", e => {
  if (go && !document.querySelector(".zoom[open]") && e.target.tagName !== "VIDEO" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); go(e.key === "ArrowLeft" ? -1 : 1); }
});

// The index fades through every pair. On the other pages the page stays plain and only the logo changes,
// with an outline where it would be too pale or too dark to see.
// Both share "pair", so the index always opens in the colour the logo had when it was clicked.
let pair = 0, timer;
const darkDevice = matchMedia("(prefers-color-scheme: dark)");
// The device decides. An app showing the site may also ask for dark (data-theme), until the device's setting changes.
let deviceSwitched = false;
const isDark = () => darkDevice.matches || (!deviceSwitched && document.documentElement.dataset.theme === "dark");
// dark mode swaps only the first, white pair
const look = n => n === 0 && isDark() ? DARK : COLOURS[n];
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const light = hex => rgb(hex).map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)
  .reduce((sum, x, i) => sum + x * [.2126, .7152, .0722][i], 0);
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
// The logo's edge. Where there is none it is the page's own colour, so it can't be seen and fades in and out smoothly.
const edge = (c, page) => {
  const v = rgb(c.text), blackOrWhite = Math.max(...v) - Math.min(...v) < 40, clear = contrast(c.text, page) > 2.7;
  if (isHome() || !(c.outline || isDark()) || (clear && !(c.outline && blackOrWhite))) return page;
  return clear || contrast(c.background, page) > 1.8 ? c.background : c.small || c.text;
};
const isHome = () => document.body.classList.contains("home");
// every pair in turn; only the opening black and white is left out on the other pages, so nobody comes back to a white index
const next = n => (n + 1) % COLOURS.length || (isHome() ? 0 : 1);
const paint = () => {
  const s = document.documentElement.style, page = look(isHome() ? pair : 0), logo = look(pair);
  const bg = isHome() || isDark() ? page.background : document.body.classList.contains("work") ? WORK_BACKGROUND : PAGE_BACKGROUND;
  s.setProperty("--bg", bg);
  s.setProperty("--ink", page.small || page.text);
  s.setProperty("--logo", logo.text);
  s.setProperty("--edge", edge(logo, bg));
  s.colorScheme = isDark() ? "dark" : "light";
};
let fromHome = false;
function colours() {
  const root = document.documentElement;
  clearInterval(timer);
  if (calm.matches) pair = 0;
  const opening = !isHome() && !pair && !calm.matches; // another page, still on the opening black and white
  if (opening && !fromHome) pair = 1;
  root.style.transition = "none"; // switch at once between pages, fade only while staying on one
  paint();
  getComputedStyle(root).getPropertyValue("--bg");
  root.style.transition = "";
  if (opening && fromHome) { pair = 1; paint(); } // arrive with the same logo, then fade on
  fromHome = isHome();
  if (!calm.matches) timer = setInterval(() => { pair = next(pair); paint(); }, COLOUR_SECONDS * 1000);
}
addEventListener("hashchange", colours);
calm.addEventListener("change", colours);
// on a switch the index goes straight to its black or white look, so the change shows at once
let wasDark = isDark();
const themed = () => {
  if (isDark() === wasDark) return;
  wasDark = isDark();
  if (isHome()) pair = 0;
  colours();
};
darkDevice.addEventListener("change", () => { deviceSwitched = true; themed(); });
new MutationObserver(() => { deviceSwitched = false; themed(); }).observe(document.documentElement, { attributeFilter: ["data-theme"] });

route();
colours();
}
