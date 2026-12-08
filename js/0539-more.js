  /* =================== Fashion layouts ===================
     Ten editorial ways to show Categories and Collections (Menswear and Womenswear share them): Lookbook, Rails,
     Campaign, Line-up, Shop, Diptych, Covers, Swatch book, Index and Slideshow. Ten product homes are built from
     them, and People has ten portrait layouts in the same spirit. Garments stand free on a soft shadow; collections
     lead with close-ups and pair them with the garments they come from. */
  const fzN = (i) => String(i + 1).padStart(2, "0");
  const fzT = (n) => String(n).padStart(2, "0");
  const fzSet = (x) => x.h.split("/").pop();
  const fzGs = (x, n) => facesOf(x, n).filter((p) => p && p.src);
  /* close-ups: a collection's own; for a category, the first close-up of each of its garments */
  const fzDs = (x, n) => { if (x.det) return hxCD(x).slice(0, n); const out = [];
    for (const p of facesOf(x, 16)) { const d = stillsOf(p); if (d.length) out.push({ src: d[0].src }); if (out.length >= n) break; }
    const G = fzGs(x, n); for (let k = 0; out.length < n && k < G.length; k++) out.push({ src: G[k].src, z: 1 }); return out; };
  const fzG = (p) => p ? `<img class="fz-g" src="${p.src}" alt="" loading="lazy" decoding="async">` : "";
  const fzD = (f) => f ? `<img class="fz-d${f.z ? " fz-z" : ""}" src="${f.src}" alt="" loading="lazy" decoding="async">` : "";
  const fzLead = (x, k = 0) => x.det ? fzD(fzDs(x, k + 1)[k]) : fzG(fzGs(x, k + 1)[k]);
  const fzCap = (x, i) => `<span class="fz-cap">${i != null ? `<i>${fzN(i)}</i>` : ""}<b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>`;
  const fzI = (I, det) => I.map((x) => ({ ...x, det }));
  const chunk = (L, n) => { const C = []; for (let i = 0; i < L.length; i += n) C.push(L.slice(i, i + n)); return C; };

  const FZ = {};
  /* Lookbook: spreads of three, one large and two small, sides alternating */
  FZ.lookbook = (I, pic = fzLead) => `<div class="fz-lb">${chunk(I, 3).map((c, k) => `<div class="fz-lb-s${k % 2 ? " flip" : ""} n${c.length}">${c.map((x, j) =>
    `<button type="button" class="fz-lb-i fz-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${j}"><span class="fz-f">${pic(x)}</span>${x.cap || fzCap(x, k * 3 + j)}</button>`).join("")}</div>`).join("")}</div>`;
  /* Rails: each one's garments hung in a row, shoulders level */
  FZ.rails = (I) => I.map((x, i) => `<section class="fz-rl fz-r"><header><i>${fzN(i)}</i><button type="button" data-go="${x.h}"><b>${esc(x.t)}</b></button><small>${x.L.length} styles</small><button type="button" class="fz-va" data-go="${x.h}">View all ${ico("arrow")}</button></header>
      <div class="fz-rl-r">${x.L.filter((p) => p.src).slice(0, 16).map((p) => `<button type="button" class="fz-rl-g" data-go="#/product/${p.id}/${fzSet(x)}" aria-label="${esc(p.name)}"><span>${fzG(p)}</span><small>${esc(p.name)}</small></button>`).join("")}</div></section>`).join("");
  /* Campaign: one full screen, then two side by side, in turn */
  FZ.campaign = (I) => { const R = []; let i = 0, k = 0; while (i < I.length) { const two = k % 2 && I.length - i >= 2; R.push(I.slice(i, i + (two ? 2 : 1))); i += two ? 2 : 1; k++; }
    let n = 0; return `<div class="fz-cp">${R.map((r) => `<div class="fz-cp-r n${r.length}">${r.map((x) => { const j = n++;
      return `<button type="button" class="fz-cp-i fz-r${x.det ? " det" : ""}" data-go="${x.h}"><span class="fz-f">${fzLead(x)}</span><span class="fz-cp-c"><i>${fzN(j)} / ${fzT(I.length)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small><em>Discover ${ico("arrow")}</em></span></button>`; }).join("")}</div>`).join("")}</div>`; };
  /* Line-up: one garment each, standing in a line like the end of a show */
  FZ.lineup = (I) => `<div class="fz-lu${I.length > 8 ? " two" : ""}" style="--n:${I.length > 8 ? Math.ceil(I.length / 2) : I.length}">${I.map((x, i) => `<button type="button" class="fz-lu-i" data-go="${x.h}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="fz-f">${fzG(fzGs(x, 1)[0])}</span><i>${fzN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></button>`).join("")}</div>`;
  /* Shop: an even grid; pointing turns the picture to its close-up (collections: to the garment) */
  FZ.shop = (I) => `<div class="fz-sg">${I.map((x, i) => { const g = fzG(fzGs(x, 1)[0]), d = fzD(fzDs(x, 1)[0]);
    return `<button type="button" class="fz-sg-i fz-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 4}"><span class="fz-f"><span class="fz-a">${x.det ? d : g}</span><span class="fz-b">${x.det ? g : d}</span></span>${fzCap(x)}</button>`; }).join("")}</div>`;
  /* Diptych: the garment and its close-up side by side */
  FZ.diptych = (I) => `<div class="fz-dp">${I.map((x, i) => `<button type="button" class="fz-dp-i fz-r${i % 2 ? " flip" : ""}" data-go="${x.h}" style="--ri:${i % 2}"><span class="fz-dp-m"><span class="fz-dp-g">${fzG(fzGs(x, 1)[0])}</span><span class="fz-dp-d">${fzD(fzDs(x, 1)[0])}</span></span>${fzCap(x, i)}</button>`).join("")}</div>`;
  /* Covers: a magazine cover each, the garment standing over its name */
  FZ.covers = (I) => `<div class="fz-cv${I.length <= 2 ? " few" : ""}">${I.map((x, i) => `<button type="button" class="fz-cv-i fz-r${x.det ? " det" : ""}" data-go="${x.h}" style="--ri:${i % 3}"><span class="fz-f"><span class="fz-cv-t">${esc(x.t)}</span>${fzLead(x)}<span class="fz-cv-no">No. ${fzN(i)}</span><span class="fz-cv-n">${x.L.length} styles</span></span></button>`).join("")}</div>`;
  /* Swatch book: a large swatch, four small ones and the colours of its garments */
  FZ.swatch = (I) => `<div class="fz-sw">${I.map((x, i) => { const D = fzDs(x, 5), C = [...new Set(fzGs(x, 10).map((p) => p.color).filter(Boolean))].slice(0, 6);
    return `<button type="button" class="fz-sw-i fz-r" data-go="${x.h}" style="--ri:${i % 5}"><span class="fz-sw-m">${fzD(D[0])}</span><span class="fz-sw-t"><i>${fzN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>
      <span class="fz-sw-s">${D.slice(1, 5).map((f) => `<span>${fzD(f)}</span>`).join("")}</span>${C.length ? `<span class="fz-sw-c">${C.map((c) => `<i style="background:${c}"></i>`).join("")}</span>` : ""}</button>`; }).join("")}</div>`;
  /* Index: the names in small type; point at one to see four of its pictures */
  FZ.index = (I) => `<div class="fz-ix" data-fzx><ol>${I.map((x, i) => `<li><button type="button" data-go="${x.h}" data-fzs="${i}" class="${i ? "" : "on"}"><i>${fzN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length}</small></button></li>`).join("")}</ol>
      <div class="fz-ix-v">${I.map((x, i) => `<button type="button" class="fz-ix-p${x.det ? " det" : ""}${i ? "" : " on"}" data-fzp="${i}" data-go="${x.h}" tabindex="-1" aria-hidden="true"><span class="fz-ix-g">${(x.det ? fzDs(x, 4).map(fzD) : fzGs(x, 4).map(fzG)).map((m) => `<span>${m}</span>`).join("")}</span><span class="fz-ix-c"><b>${esc(x.t)}</b><small>${x.L.length} styles${x.sub ? " · " + esc(x.sub) : ""}</small></span></button>`).join("")}</div></div>`;
  /* Slideshow: one at a time, large, with a strip of the rest below */
  FZ.slides = (I) => `<div class="fz-ss" data-fzss><div class="fz-ss-st">${I.map((x, i) => `<button type="button" class="fz-ss-s${x.det ? " det" : ""}${i ? "" : " on"}" data-fzsl="${i}" data-go="${x.h}"><span class="fz-ss-m">${fzLead(x)}</span>
      <span class="fz-ss-a">${(x.det ? fzGs(x, 2).map(fzG) : fzDs(x, 2).map(fzD)).map((m) => `<span>${m}</span>`).join("")}</span>
      <span class="fz-ss-c"><i>${fzN(i)} / ${fzT(I.length)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles${x.sub ? " · " + esc(x.sub) : ""}</small><em>Discover ${ico("arrow")}</em></span></button>`).join("")}</div>
      <div class="fz-ss-n"><button type="button" class="ib" data-fzsp="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib" data-fzsp="1" aria-label="Next">${ico("r")}</button></div>
      <nav class="fz-ss-f">${I.map((x, i) => `<button type="button" data-fzst="${i}" class="${i ? "" : "on"}" aria-label="${esc(x.t)}"><span>${fzLead(x)}</span><small>${esc(x.t)}</small></button>`).join("")}</nav></div>`;

  /* ---------- Categories, Collections, Menswear and Womenswear ---------- */
  const MVH = [["fzlb", "lookbook", "Lookbook", "Spreads of three: one large, two small, sides alternating"],
    ["fzrl", "rails", "Rails", "Each one's garments hung in a row, shoulders level; drag sideways"],
    ["fzcp", "campaign", "Campaign", "One full screen, then two side by side, like a campaign"],
    ["fzlu", "lineup", "Line-up", "One garment each, standing in a line like the end of a show"],
    ["fzsg", "shop", "Shop", "An even grid; point at one to turn it to its close-up"],
    ["fzdp", "diptych", "Diptych", "The garment and its close-up side by side"],
    ["fzcv", "covers", "Covers", "A magazine cover each, the garment standing over its name"],
    ["fzsw", "swatch", "Swatch book", "A large swatch, four small ones and the colours of the garments"],
    ["fzix", "index", "Index", "The names in small type; point at one to see four of its pictures"],
    ["fzss", "slides", "Slideshow", "One at a time, large, with a strip of the rest below"]];
  const MVK = Object.fromEntries(MVH.map((x) => [x[0], x[1]]));
  MVH.forEach(([k, f]) => { HL5[k] = (I) => FZ[f](fzI(I, isCols(I))); });
  const MVHL = MVH.map(([k, , t, d]) => [k, t, d]);

  /* ---------- the product home: the opening film, then the departments, the categories and the collections ---------- */
  const fzSecs = () => { const C = hxCats(), K = hxCols();
    return [["gen", "The departments", "Menswear & Womenswear", "", groups().map((x) => ({ t: x.t, L: x.L, h: `#/hub/${x.g}`, sub: "", det: false })), "2 departments"],
      ["cats", "Categories", "Every category", "#/hub/categories", fzI(C, false), `${C.length} categories`],
      ["cols", "Collections", "Prints, textures and details", "#/hub/collections", fzI(K, true), `${K.length} collections`]]; };
  const fzHome = (lay) => () => fzSecs().map(([id, eb, t, h, I, n], s) => `<section class="fz-h fz-h-${id}" id="l1-${id}" data-sec="${id}"><header class="fz-hh fz-r"><span>${fzT(s + 1)} — ${eb}</span><h2>${h ? `<button type="button" data-go="${h}">${t}</button>` : t}</h2><small>${n}</small>${h ? `<button type="button" class="fz-va" data-go="${h}">View all ${ico("arrow")}</button>` : ""}</header>${FZ[lay[s]](I)}</section>`).join("");
  const MVHOME = [["l1fzlb", "09 · Lookbook", "The departments as a campaign, categories as lookbook spreads, collections as diptychs", ["campaign", "lookbook", "diptych"]],
    ["l1fzsg", "10 · Shop", "A calm shop: the departments large, then even grids that turn to close-ups", ["campaign", "shop", "shop"]],
    ["l1fzrl", "11 · Rails", "Every category's garments hung on a rail; collections as magazine covers", ["covers", "rails", "covers"]],
    ["l1fzlu", "12 · Line-up", "Categories and collections each standing in a line, like the end of a show", ["diptych", "lineup", "lineup"]],
    ["l1fzcv", "13 · Covers", "Everything as magazine covers", ["covers", "covers", "covers"]],
    ["l1fzsw", "14 · Swatch book", "Garments and close-ups for the departments; categories as a shop; collections as a swatch book", ["diptych", "shop", "swatch"]],
    ["l1fzix", "15 · Index", "The departments large, then an index for categories and one for collections", ["campaign", "index", "index"]],
    ["l1fzss", "16 · Slideshow", "Categories and collections one at a time, large, with a strip below", ["diptych", "slides", "slides"]],
    ["l1fzdp", "17 · Diptych", "Every garment beside its close-up", ["diptych", "diptych", "diptych"]],
    ["l1fzcp", "18 · Campaign", "Full screens and pairs all the way down", ["campaign", "campaign", "campaign"]]];

  /* ---------- People ---------- */
  const fpTo = (p) => `#/person/${p.id}`;
  const fpCap = (p, i) => `<span class="fz-cap">${i != null ? `<i>${fzN(i)}</i>` : ""}<b>${esc(p.name)}</b><small>${esc(p.role)}</small></span>`;
  const fpTeams = () => teamOf() ? [teamOf()] : TEAMS;
  const MVP = [["fzpg", "Editorial", "An even grid of portraits, names in small capitals"], ["fzcv", "Covers", "A magazine cover for each person"],
    ["fzmh", "Masthead", "Names and roles set like a magazine masthead; the portrait follows the pointer"], ["fzlb", "Lookbook", "Spreads of three portraits, one large, two small"],
    ["fzcs", "Casting", "Tall portraits in one row, drag sideways"], ["fzcc", "Comp cards", "A card for each person: portrait, role, where they work"],
    ["fztm", "Teams", "Each team with its own row of portraits"], ["fzix", "Index", "Names on the left; point at one to see the portrait"],
    ["fzwl", "Wall", "Portraits edge to edge; the rest dim while you point at one"], ["fzss", "Slideshow", "One person at a time, with a strip of faces below"]];
  LAYOUTS.people.push(...MVP.filter((x) => ["fzpg", "fzcs", "fztm", "fzwl"].includes(x[0])));
  PE.fzpg = (L) => `<div class="fp-pg">${L.map((p, i) => `<button type="button" class="fp-pg-i fz-r" style="--ri:${i % 4}" data-go="${fpTo(p)}">${face(p, "fp-ph")}${fpCap(p)}</button>`).join("")}</div>`;
  PE.fzcv = (L) => `<div class="fp-cv">${L.map((p, i) => `<button type="button" class="fp-cv-i fz-r" style="--ri:${i % 3}" data-go="${fpTo(p)}">${face(p, "fp-ph")}<span class="fp-cv-no">No. ${fzN(i)}</span><span class="fp-cv-t"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.fzmh = () => `<div class="fp-mh" data-fzpv><div class="fp-mh-c">${fpTeams().map((t) => `<section><h3>${esc(t.label)}</h3>${t.people.map((p) => `<button type="button" data-go="${fpTo(p)}" data-pv="${p.photo && M[p.photo] ? M[p.photo].src : ""}"><small>${esc(p.role)}</small><b>${esc(p.name)}</b></button>`).join("")}</section>`).join("")}</div><span class="fp-mh-pv" aria-hidden="true"><img alt=""></span></div>`;
  PE.fzlb = (L) => FZ.lookbook(L.map((p, i) => ({ t: p.name, h: fpTo(p), L: [], p, cap: fpCap(p, i) })), (x) => face(x.p, "fp-ph"));
  PE.fzcs = (L) => `<div class="fp-cs">${L.map((p, i) => `<button type="button" class="fp-cs-i" data-go="${fpTo(p)}">${face(p, "fp-ph")}${fpCap(p)}</button>`).join("")}</div>`;
  PE.fzcc = (L) => `<div class="fp-cc">${L.map((p, i) => `<button type="button" class="fp-cc-i fz-r" style="--ri:${i % 3}" data-go="${fpTo(p)}">${face(p, "fp-ph")}<span class="fp-cc-t"><i>No. ${fzN(i)}</i><b>${esc(p.name)}</b><dl><dt>Role</dt><dd>${esc(p.role)}</dd>${where(p) ? `<dt>Works in</dt><dd>${esc(where(p))}</dd>` : ""}</dl><em>Profile ${ico("arrow")}</em></span></button>`).join("")}</div>`;
  PE.fztm = () => fpTeams().map((t, k) => `<section class="fp-tm fz-r"><header><i>${fzN(k)}</i><h3>${esc(t.label)}</h3><small>${t.people.length} ${t.people.length > 1 ? "people" : "person"}</small></header><div class="fp-tm-g">${t.people.map((p) => `<button type="button" class="fp-pg-i" data-go="${fpTo(p)}">${face(p, "fp-ph")}${fpCap(p)}</button>`).join("")}</div></section>`).join("");
  PE.fzix = (L) => `<div class="fp-ix" data-fzx><ol>${L.map((p, i) => `<li><button type="button" data-go="${fpTo(p)}" data-fzs="${i}" class="${i ? "" : "on"}"><i>${fzN(i)}</i><b>${esc(p.name)}</b><small>${esc(p.role)}</small></button></li>`).join("")}</ol>
      <div class="fp-ix-v">${L.map((p, i) => `<span class="fp-ix-p${i ? "" : " on"}" data-fzp="${i}">${face(p, "fp-ph")}<span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.role)}${where(p) ? " · " + esc(where(p)) : ""}</small></span></span>`).join("")}</div></div>`;
  PE.fzwl = (L) => `<div class="fp-wl">${L.map((p) => `<button type="button" class="fp-wl-i" data-go="${fpTo(p)}">${face(p, "fp-ph")}<span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.fzss = (L) => `<div class="fz-ss fp-ss" data-fzss><div class="fz-ss-st">${L.map((p, i) => `<button type="button" class="fz-ss-s${i ? "" : " on"}" data-fzsl="${i}" data-go="${fpTo(p)}"><span class="fz-ss-m">${face(p, "fp-ph")}</span>
      <span class="fz-ss-c"><i>${fzN(i)} / ${fzT(L.length)}</i><b>${esc(p.name)}</b><small>${esc(p.role)}${where(p) ? " · " + esc(where(p)) : ""}</small><em>Profile ${ico("arrow")}</em></span></button>`).join("")}</div>
      <div class="fz-ss-n"><button type="button" class="ib" data-fzsp="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="ib" data-fzsp="1" aria-label="Next">${ico("r")}</button></div>
      <nav class="fz-ss-f">${L.map((p, i) => `<button type="button" data-fzst="${i}" class="${i ? "" : "on"}" aria-label="${esc(p.name)}"><span>${face(p, "fp-ph")}</span><small>${esc(p.name)}</small></button>`).join("")}</nav></div>`;

  /* ---------- the motion these share ---------- */
  function mvWire(pg) {
    /* tiles rise in as they come into view */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".fz-r", pg).forEach((x) => rio.observe(x));
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); rio.disconnect(); } }).observe($("#main"), { childList: true });
    /* rails and casting: drag sideways */
    $$(".fz-rl-r, .fp-cs", pg).forEach(shelfDrag);
    /* casting: the wheel moves it sideways until it reaches an end */
    $$(".fp-cs", pg).forEach((c) => c.addEventListener("wheel", (e) => { if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const max = c.scrollWidth - c.clientWidth;
      if ((e.deltaY > 0 && c.scrollLeft < max - 1) || (e.deltaY < 0 && c.scrollLeft > 0)) { e.preventDefault(); c.scrollLeft += e.deltaY; } }, { passive: false }));
    /* lists that show the one you point at */
    $$("[data-fzx]", pg).forEach((x) => { const S0 = $$("[data-fzs]", x), V = $$("[data-fzp]", x);
      const show = (i) => { S0.forEach((b) => b.classList.toggle("on", b.dataset.fzs === i)); V.forEach((v) => v.classList.toggle("on", v.dataset.fzp === i)); };
      S0.forEach((b) => { b.addEventListener("pointerenter", () => show(b.dataset.fzs)); b.addEventListener("focus", () => show(b.dataset.fzs)); }); });
    /* slideshows: arrows, the strip, and the arrow keys */
    $$("[data-fzss]", pg).forEach((ss, n) => { const S0 = $$("[data-fzsl]", ss), T = $$("[data-fzst]", ss), f = $(".fz-ss-f", ss); let k = 0;
      const to = (i) => { k = (i + S0.length) % S0.length; S0.forEach((s, j) => s.classList.toggle("on", j === k)); T.forEach((t, j) => t.classList.toggle("on", j === k));
        const t = T[k]; if (t) f.scrollTo({ left: t.offsetLeft - f.clientWidth / 2 + t.clientWidth / 2, behavior: SRM ? "auto" : "smooth" }); };
      ss.addEventListener("click", (e) => { const b = e.target.closest("[data-fzsp]"), t = e.target.closest("[data-fzst]"); if (b) to(k + +b.dataset.fzsp); else if (t) to(+t.dataset.fzst); });
      if (!n && !pg._keys) pg._keys = (e) => { if (e.key === "ArrowRight") to(k + 1); if (e.key === "ArrowLeft") to(k - 1); }; shelfDrag(f); });
    /* masthead: the portrait follows the pointer */
    $$("[data-fzpv]", pg).forEach((m) => { const pv = $(".fp-mh-pv", m), im = $("img", pv);
      m.addEventListener("pointermove", (e) => { const r = m.getBoundingClientRect(); pv.style.transform = `translate3d(${(e.clientX - r.left + 24).toFixed(0)}px, ${(e.clientY - r.top - 120).toFixed(0)}px, 0)`; });
      $$("[data-pv]", m).forEach((b) => { b.addEventListener("pointerenter", () => { if (!b.dataset.pv) return; im.src = b.dataset.pv; pv.classList.add("on"); m.classList.add("hov"); });
        b.addEventListener("pointerleave", () => { pv.classList.remove("on"); m.classList.remove("hov"); }); }); }); }
