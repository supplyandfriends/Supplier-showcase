  /* =================== More variants ===================
     Ten new ways to show Categories and Collections (Menswear and Womenswear share them), ten more product homes
     built from the same ten ways, and ten for People. Garments stand free on a soft shadow, no frame behind them;
     collections show close-ups only. */
  const mvN = (i) => String(i + 1).padStart(2, "0");
  const mvT = (n) => String(n).padStart(2, "0");
  const mvPics = (x, n, det) => det ? hxCD(x).slice(0, n).map((f) => f.src) : facesOf(x, n).map((p) => p.src);
  const mvIm = (src, det) => `<img class="${det ? "mv-d" : "mv-g"}" src="${src}" alt="" loading="lazy" decoding="async">`;
  /* a stack of pictures that take turns while in view */
  const mvStack = (srcs, det) => `<span class="mv-m mv-cy">${srcs.map((s, i) => `<img class="${det ? "mv-d" : "mv-g"}${i ? "" : " on"}" ${i ? "data-src" : "src"}="${s}" alt="" decoding="async">`).join("")}</span>`;
  const mvCap = (x) => `<span class="mv-cap"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>`;
  const mvI = (I, det) => I.map((x) => ({ ...x, det }));

  const MVL = {};
  /* Mosaic: large and small tiles locked together */
  const MVSZ = ["b", "", "", "t", "w", "", "", "", "w", "", "t", "", "", "b", "", ""];
  const MVC = { "": 1, w: 2, t: 2, b: 4 };
  /* sizes that add up to whole rows of six, so the board ends without holes */
  const mvSizes = (I) => { const Z = I.map((x, i) => x.sz || MVSZ[i % MVSZ.length]); let n = Z.reduce((a, z) => a + MVC[z], 0);
    for (let i = Z.length - 1; i >= 0 && n % 6; i--) if (!Z[i] && !I[i].sz) { Z[i] = "w"; n++; }
    return Z; };
  MVL.mosaic = (I) => { const Z = mvSizes(I); return `<div class="mv-mo">${I.map((x, i) => { const sz = Z[i];
    return `<button type="button" class="mv-mo-i mv-r${sz ? " mv-" + sz : ""}${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 4}" aria-label="${esc(x.t)}, ${x.L.length} styles">${mvStack(mvPics(x, 3, x.det), x.det)}${mvCap(x)}</button>`; }).join("")}</div>`; };
  /* Accordion: panels across the screen; the one you point at opens */
  MVL.acc = (I) => `<div class="mv-ac${I.length <= 3 ? " few" : ""}">${I.map((x, i) => `<button type="button" class="mv-ac-i${x.det ? " det" : ""}${i ? "" : " on"}" data-go="${x.h}" aria-label="${esc(x.t)}, ${x.L.length} styles">${mvStack(mvPics(x, 3, x.det), x.det)}<span class="mv-ac-n">${mvN(i)}</span>${mvCap(x)}</button>`).join("")}</div>`;
  /* Ticker: each name runs across with its pictures; rows run in opposite directions */
  MVL.ticker = (I) => `<div class="mv-tk">${I.map((x, i) => { const P = mvPics(x, 3, x.det), one = P.map((s) => `<b>${esc(x.t)}<sup>${x.L.length}</sup></b>${mvIm(s, x.det)}`).join("");
    return `<button type="button" class="mv-tk-r${i % 2 ? " rev" : ""}${x.det ? " det" : ""}" data-go="${x.h}" style="--d:${70 + (i % 4) * 10}s" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="mv-tk-t">${one}${one}${one}${one}</span></button>`; }).join("")}</div>`;
  /* Split: names on the left; point at one to see it large on the right */
  MVL.split = (I) => `<div class="mv-sp" data-mvx><ol class="mv-sp-l">${I.map((x, i) => `<li><button type="button" data-go="${x.h}" data-mvs="${i}" class="${i ? "" : "on"}"><i>${mvN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length}</small></button></li>`).join("")}</ol>
      <div class="mv-sp-v">${I.map((x, i) => `<button type="button" class="mv-sp-p${x.det ? " det" : ""}${i ? "" : " on"}" data-mvp="${i}" data-go="${x.h}" tabindex="-1" aria-hidden="true">${mvPics(x, 3, x.det).map((s) => `<span class="mv-sp-f"><img class="${x.det ? "mv-d" : "mv-g"}" ${i ? "data-src" : "src"}="${s}" alt="" decoding="async"></span>`).join("")}</button>`).join("")}</div></div>`;
  /* Catalogue: numbered rows with a strip of pictures */
  MVL.catalog = (I) => `<div class="mv-ct">${I.map((x, i) => `<button type="button" class="mv-ct-r mv-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 6}"><i>${mvN(i)}</i><b>${esc(x.t)}</b><span class="mv-ct-s">${esc(x.sub || "")}</span><small>${x.L.length} styles</small><span class="mv-ct-p">${mvPics(x, 5, x.det).map((s) => `<span>${mvIm(s, x.det)}</span>`).join("")}</span>${ico("arrow")}</button>`).join("")}</div>`;
  /* Spotlight: one per screen, the name huge behind it */
  MVL.spot = (I) => `<div class="mv-so">${I.map((x, i) => `<section class="mv-so-s${x.det ? " det" : ""}"><button type="button" data-go="${x.h}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="mv-so-w" aria-hidden="true">${esc(x.t)}</span>${mvStack(mvPics(x, 4, x.det), x.det)}<span class="mv-so-c"><i>${mvN(i)} / ${mvT(I.length)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span></button></section>`).join("")}</div>`;
  /* Showroom: small groups standing on the floor (collections: three close-ups hung side by side) */
  MVL.showroom = (I) => `<div class="mv-sr">${I.map((x, i) => `<button type="button" class="mv-sr-i mv-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 3}"><span class="mv-sr-st">${mvPics(x, 3, x.det).map((s) => `<span>${mvIm(s, x.det)}</span>`).join("")}</span>${mvCap(x)}</button>`).join("")}</div>`;
  /* Drift: four columns that slide at different speeds as you scroll */
  MVL.drift = (I) => { const C = [[], [], [], []]; I.forEach((x, i) => C[i % 4].push([x, i]));
    return `<div class="mv-dr" data-mvdr>${C.map((c, j) => `<div class="mv-dr-c" data-dr="${[0, .16, .05, .24][j]}">${c.map(([x, i]) => `<button type="button" class="mv-dr-i${x.det ? " det" : ""}" data-go="${x.h}" style="--ar:${[.8, 1, .72, .9, 1.1, .78][i % 6]}">${mvStack(mvPics(x, 3, x.det), x.det)}${mvCap(x)}</button>`).join("")}</div>`).join("")}</div>`; };
  /* Quads: four pictures to a tile */
  MVL.quads = (I) => `<div class="mv-qd">${I.map((x, i) => `<button type="button" class="mv-qd-i mv-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 4}"><span class="mv-qd-g">${mvPics(x, 4, x.det).map((s) => `<span>${mvIm(s, x.det)}</span>`).join("")}</span>${mvCap(x)}</button>`).join("")}</div>`;
  /* Spreads: one large picture, the name and three more, sides alternating */
  MVL.spreads = (I) => `<div class="mv-sd">${I.map((x, i) => { const P = mvPics(x, 4, x.det);
    return `<button type="button" class="mv-sd-i mv-r${i % 2 ? " flip" : ""}${x.det ? " det" : ""}" data-go="${x.h}"><span class="mv-sd-m">${mvIm(P[0], x.det)}</span><span class="mv-sd-t"><i>${mvN(i)} / ${mvT(I.length)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles${x.sub ? " · " + esc(x.sub) : ""}</small>${P.length > 1 ? `<span class="mv-sd-s">${P.slice(1).map((s) => `<span>${mvIm(s, x.det)}</span>`).join("")}</span>` : ""}<span class="mv-sd-a">View ${ico("arrow")}</span></span></button>`; }).join("")}</div>`;

  /* ---------- Categories, Collections, Menswear and Womenswear ---------- */
  const MVH = [["mvmo", "mosaic", "Mosaic", "Large and small tiles locked together; the pictures take turns"],
    ["mvac", "acc", "Accordion", "Panels side by side across the screen; the one you point at opens"],
    ["mvtk", "ticker", "Ticker", "Each name runs across the screen with its pictures, rows in opposite directions"],
    ["mvsp", "split", "Split", "Names on the left; point at one to see it large on the right"],
    ["mvct", "catalog", "Catalogue", "Numbered rows with a strip of pictures, like a printed index"],
    ["mvso", "spot", "Spotlight", "One per screen, the name huge behind it"],
    ["mvsr", "showroom", "Showroom", "Small groups standing together, three to a row (collections: three close-ups hung side by side)"],
    ["mvdr", "drift", "Drift", "Four columns that slide at different speeds as you scroll"],
    ["mvqd", "quads", "Quads", "Four pictures to a tile, four tiles across"],
    ["mvsd", "spreads", "Spreads", "Magazine spreads: one large picture, the name and three more, sides alternating"]];
  const MVK = Object.fromEntries(MVH.map((x) => [x[0], x[1]]));
  MVH.forEach(([k, f]) => { HL5[k] = (I) => MVL[f](mvI(I, isCols(I))); });
  const MVHL = MVH.map(([k, , t, d]) => [k, t, d]);

  /* ---------- the product home: the same ten ways, with the opening film on top ---------- */
  const mvSecs = () => [["gen", "Menswear and Womenswear", "#/hub/men", groups().map((x) => ({ t: x.t, L: x.L, h: `#/hub/${x.g}`, sub: "", det: false, sz: "b" })), "2 departments"],
    ["cats", "Categories", "#/hub/categories", mvI(hxCats(), false), `${hxCats().length} categories across menswear and womenswear`],
    ["cols", "Collections", "#/hub/collections", mvI(hxCols(), true), `${hxCols().length} collections of prints, textures, washes and details`]];
  const mvSec = ([id, t, h, , n], body) => `<section class="mv-h mv-h-${id}" id="l1-${id}" data-sec="${id}"><header class="l1-st"><h2><button type="button" data-go="${h}">${t}</button></h2><p>${n}.</p></header>${body}</section>`;
  const mvEach = (f) => () => mvSecs().map((s) => mvSec(s, MVL[f](s[3]))).join("");
  /* one board for everything: the departments first and largest */
  const mvAll = (f) => () => { const S0 = mvSecs(), all = S0.flatMap((s) => s[3]);
    return `<section class="mv-h mv-h-all" id="l1-gen" data-sec="gen"><header class="l1-st"><h2>Everything we make</h2><p>2 departments, ${S0[1][3].length} categories and ${S0[2][3].length} collections.</p></header>${MVL[f](all)}</section>`; };
  const MVHOME = [["l1mvmo", "09 · Mosaic", "The departments, every category and every collection locked together in one mosaic", mvAll("mosaic")],
    ["l1mvac", "10 · Accordion", "Three rows of panels across the screen; the one you point at opens", mvEach("acc")],
    ["l1mvtk", "11 · Ticker", "Names run across the screen with their pictures, rows in opposite directions", mvEach("ticker")],
    ["l1mvsp", "12 · Split", "Names on the left, the pictures large on the right, for each part", mvEach("split")],
    ["l1mvct", "13 · Catalogue", "A printed index: numbered rows, each with a strip of pictures", mvEach("catalog")],
    ["l1mvso", "14 · Spotlight", "One thing per screen, its name huge behind it", mvEach("spot")],
    ["l1mvsr", "15 · Showroom", "Garments standing in small groups; collections as close-ups hung in threes", mvEach("showroom")],
    ["l1mvdr", "16 · Drift", "Everything in four columns that slide at different speeds as you scroll", mvAll("drift")],
    ["l1mvqd", "17 · Quads", "Four pictures to a tile, four tiles across", mvEach("quads")],
    ["l1mvsd", "18 · Spreads", "Magazine spreads, sides alternating", mvEach("spreads")]];
  MVHOME.forEach(([k, t, d, f]) => { LAYOUTS.prodHome.push([k, t, d]); L1MODE[k] = k; HXB[k] = f; HXW[k] = (pg) => mvWire(pg); });

  /* ---------- People ---------- */
  const mpTo = (p) => `#/person/${p.id}`;
  const mpCap = (p) => `<span class="mv-cap"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span>`;
  const MVP = [["mvpo", "Portraits", "An even grid of portraits, names below"], ["mvwl", "Wall", "Portraits edge to edge; the name shows when you point"],
    ["mvro", "Roster", "Quiet rows: portrait, name, role and where they work"], ["mvix", "Index", "Names in large type; point at one to see the portrait"],
    ["mvso", "Spotlight", "One person per screen, portrait and name large"], ["mvtm", "By team", "A row of portraits for each team"],
    ["mvst", "Strips", "Tall portraits side by side; the one you point at opens"], ["mvsp", "Split", "Names on the left, the person large on the right"],
    ["mvsd", "Spreads", "Magazine spreads, sides alternating"], ["mvbd", "Badges", "Small cards: portrait, name, role and where"]];
  LAYOUTS.people.push(...MVP);
  PE.mvpo = (L) => `<div class="mp-po">${L.map((p, i) => `<button type="button" class="mp-po-i mv-r" style="--ri:${i % 4}" data-go="${mpTo(p)}">${face(p, "mp-ph")}${mpCap(p)}</button>`).join("")}</div>`;
  PE.mvwl = (L) => `<div class="mp-wl">${L.map((p) => `<button type="button" class="mp-wl-i" data-go="${mpTo(p)}">${face(p, "mp-ph")}<span class="mp-ov"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.mvro = (L) => `<div class="mp-ro">${L.map((p, i) => `<button type="button" class="mp-ro-r mv-r" style="--ri:${i % 6}" data-go="${mpTo(p)}"><i>${mvN(i)}</i>${face(p, "mp-ph")}<b>${esc(p.name)}</b><span>${esc(p.role)}</span><small>${esc(where(p))}</small>${ico("arrow")}</button>`).join("")}</div>`;
  PE.mvix = (L) => `<div class="mp-ix" data-mvx><ol>${L.map((p, i) => `<li><button type="button" data-go="${mpTo(p)}" data-mvs="${i}" class="${i ? "" : "on"}"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></button></li>`).join("")}</ol>
      <div class="mp-ix-v">${L.map((p, i) => `<span class="mp-ix-p${i ? "" : " on"}" data-mvp="${i}">${face(p, "mp-ph")}</span>`).join("")}</div></div>`;
  PE.mvso = (L) => `<div class="mp-so">${L.map((p, i) => `<section class="mp-so-s"><button type="button" data-go="${mpTo(p)}">${face(p, "mp-ph")}<span class="mp-so-t"><i>${mvN(i)} / ${mvT(L.length)}</i><b>${esc(p.name)}</b><span>${esc(p.role)}</span><small>${esc(where(p))}</small></span></button></section>`).join("")}</div>`;
  PE.mvtm = () => (teamOf() ? [teamOf()] : TEAMS).map((t) => `<section class="mp-tm"><header><h3>${esc(t.label)}</h3><small>${t.people.length} ${t.people.length > 1 ? "people" : "person"}</small></header>
      <div class="mp-tm-r">${t.people.map((p, i) => `<button type="button" class="mp-po-i mv-r" style="--ri:${i % 5}" data-go="${mpTo(p)}">${face(p, "mp-ph")}${mpCap(p)}</button>`).join("")}</div></section>`).join("");
  PE.mvst = (L) => `<div class="mp-st">${L.map((p, i) => `<button type="button" class="mp-st-i${i ? "" : " on"}" data-go="${mpTo(p)}">${face(p, "mp-ph")}<span class="mp-ov"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.mvsp = (L) => `<div class="mp-sp" data-mvx><ol class="mv-sp-l">${L.map((p, i) => `<li><button type="button" data-go="${mpTo(p)}" data-mvs="${i}" class="${i ? "" : "on"}"><i>${mvN(i)}</i><b>${esc(p.name)}</b></button></li>`).join("")}</ol>
      <div class="mp-sp-v">${L.map((p, i) => `<button type="button" class="mp-sp-p${i ? "" : " on"}" data-mvp="${i}" data-go="${mpTo(p)}" tabindex="-1" aria-hidden="true">${face(p, "mp-ph")}<span class="mp-sp-t"><b>${esc(p.name)}</b><span>${esc(p.role)}</span><small>${esc(where(p))}</small></span></button>`).join("")}</div></div>`;
  PE.mvsd = (L) => `<div class="mv-sd mp-sd">${L.map((p, i) => `<button type="button" class="mv-sd-i mv-r${i % 2 ? " flip" : ""}" data-go="${mpTo(p)}"><span class="mv-sd-m">${face(p, "mp-ph")}</span><span class="mv-sd-t"><i>${mvN(i)} / ${mvT(L.length)}</i><b>${esc(p.name)}</b><small>${esc(p.role)}${where(p) ? " · " + esc(where(p)) : ""}</small><span class="mv-sd-a">Open profile ${ico("arrow")}</span></span></button>`).join("")}</div>`;
  PE.mvbd = (L) => `<div class="mp-bd">${L.map((p, i) => `<button type="button" class="mp-bd-i mv-r" style="--ri:${i % 3}" data-go="${mpTo(p)}">${face(p, "mp-ph")}<span><b>${esc(p.name)}</b><span>${esc(p.role)}</span><small>${esc(where(p))}</small></span></button>`).join("")}</div>`;

  /* ---------- the motion all of these share ---------- */
  function mvWire(pg) {
    const live = () => pg.isConnected;
    /* tiles rise in as they come into view */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".mv-r", pg).forEach((x) => rio.observe(x));
    /* picture stacks take turns while in view */
    const seen = new Set(), cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { seen.add(e.target); $$("img[data-src]", e.target).forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); } else seen.delete(e.target); }), { rootMargin: "120px" });
    $$(".mv-cy", pg).forEach((m) => cio.observe(m)); let rr = 0;
    const tk = SRM ? 0 : setInterval(() => { if (!live()) { clearInterval(tk); rio.disconnect(); cio.disconnect(); return; } const L = [...seen]; if (!L.length) return; const m = L[(rr += 3) % L.length], t = Date.now(); if (t - (m._t || 0) < 3200) return; m._t = t;
      const im = $$("img", m), at = im.findIndex((i) => i.classList.contains("on")), nx = im[(at + 1) % im.length]; if (nx === im[at] || !nx.complete || !nx.naturalWidth) return; im[at].classList.remove("on"); nx.classList.add("on"); }, 600);
    /* lists that show the one you point at */
    $$("[data-mvx]", pg).forEach((x) => { const S0 = $$("[data-mvs]", x), V = $$("[data-mvp]", x);
      const show = (i) => { S0.forEach((b) => b.classList.toggle("on", b.dataset.mvs === i)); V.forEach((v) => { const on = v.dataset.mvp === i; v.classList.toggle("on", on); if (on) $$("img[data-src]", v).forEach((m) => { m.src = m.dataset.src; m.removeAttribute("data-src"); }); }); };
      S0.forEach((b) => { b.addEventListener("pointerenter", () => show(b.dataset.mvs)); b.addEventListener("focus", () => show(b.dataset.mvs)); }); });
    /* Drift: the columns slide at their own speeds */
    $$("[data-mvdr]", pg).forEach((d) => { const C = $$(".mv-dr-c", d); let raf = 0;
      const run = () => { raf = 0; const r = d.getBoundingClientRect(), y = Math.max(0, pg.clientHeight - r.top); C.forEach((c) => { c.style.transform = `translate3d(0, ${(-y * +c.dataset.dr).toFixed(1)}px, 0)`; }); };
      if (!SRM) { pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true }); run(); } }); }
