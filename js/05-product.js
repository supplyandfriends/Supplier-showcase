  /* =================== Product =================== */
  const WAYS = () => [
    { h: "#/set/women", t: "Women's", s: PRODUCTS.filter((p) => p.group === "Womens").length + " styles", d: "Tops and dresses", ids: ["p04", "p09", "p05"], k: "g" },
    { h: "#/set/men", t: "Men's", s: PRODUCTS.filter((p) => p.group === "Mens").length + " styles", d: "Hoodies, polos and knit jackets", ids: ["p10", "p14", "p19"], k: "g" },
    ...CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c); return { h: "#/set/cat-" + slug(c), t: c, s: l.length + " styles", d: [...new Set(l.map(gname))].join(" & "), ids: l.slice(0, 3).map((p) => p.id), k: "c" }; }),
    ...EDITS.map((e) => ({ h: "#/set/edit-" + e.id, t: e.label, s: e.ids.length + " styles", d: e.note, ids: e.show, k: "e" })) ];
  const trio = (ids) => `<span class="trio">${ids.map((i) => `<img src="${PR[i].src}" alt="" loading="lazy">`).join("")}</span>`;
  const one = (id) => `<span class="one"><img src="${PR[id].src}" alt="" loading="lazy"></span>`;
  const tile = (w, body, cls = "") => `<button class="tile ${cls}" type="button" data-go="${w.h}">${body}<span class="tt"><b>${esc(w.t)}</b><small>${esc(w.s)}</small></span><span class="go">${ico("arrow")}</span></button>`;
  const PH = {};
  /* fan: every garment of a group overlapping, the middle one in front */
  const fan = (list, max = 11) => { const L = list.filter((p) => !p.rep).slice(0, max), n = L.length, w = n > 7 ? 30 : n > 4 ? 36 : n > 2 ? 44 : 50;
    return `<span class="fan">${L.map((p, i) => { const t = n > 1 ? i / (n - 1) : .5, d = t - .5;
      return `<img src="${p.src}" alt="" loading="lazy" style="--x:${(6 + t * (88 - w)).toFixed(2)}%;--w:${w}%;--r:${(d * 18).toFixed(1)}deg;--y:${(Math.abs(d) * 10).toFixed(1)}%;--z:${Math.round(20 - Math.abs(d) * 20)}">`; }).join("")}</span>`; };
  const trioEven = (ids) => `<span class="even">${ids.map((i) => `<img src="${PR[i].src}" alt="" loading="lazy">`).join("")}</span>`;
  PH.tiles = (W, { edits = true } = {}) => { const g = W.filter((w) => w.k === "g"), c = W.filter((w) => w.k === "c"), e = W.filter((w) => w.k === "e");
    return `<div class="c-hero">${g.map((w, i) => tile(w, fan(setOf(w.h.split("/").pop()).list), "t-g t-g" + i)).join("")}</div>
      <section class="sec"><header><h3>Categories</h3><button class="link" type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("r")}</button></header>
        <div class="cats">${c.map((w, i) => tile(w, fan(setOf(w.h.split("/").pop()).list), "t-c t-c" + i)).join("")}</div></section>
      ${edits ? "" : "<!--"}<section class="sec"><header><h3>Edits</h3><small>Picked for what stands out</small></header>
        <div class="edits">${e.map((w, i) => tile(w, trioEven(w.ids), "t-e t-e" + i)).join("")}</div></section>${edits ? "" : "-->"}`; };
  PH.editorial = (W) => `<div class="narrow">${W.filter((w) => w.k !== "c").map((w, i) => `<button class="ed${i % 2 ? " flip" : ""}" type="button" data-go="${w.h}"><span class="ed-m pr">${trio(w.ids)}</span>
      <span class="ed-t"><span class="eyebrow">${w.k === "g" ? "Shop by" : "Edit"} · ${esc(w.s)}</span><b>${esc(w.t)}</b><em>${esc(w.d)}</em><span class="link">Browse ${ico("arrow")}</span></span></button>`).join("")}
      <section class="sec"><header><h3>Categories</h3></header><div class="chips big">${W.filter((w) => w.k === "c").map((w) => `<button type="button" data-go="${w.h}">${esc(w.t)} <small>${esc(w.s)}</small></button>`).join("")}<button type="button" data-go="#/set/all">All styles <small>${PRODUCTS.length}</small></button></div></section></div>`;
  PH.bento = (W) => `<div class="bento">${W.filter((w) => w.k === "g").map((w) => tile(w, trio(w.ids), "b-g")).join("")}
      ${W.filter((w) => w.k === "c").map((w) => tile(w, one(w.ids[0]), "b-c")).join("")}${tile({ h: "#/set/all", t: "All styles", s: PRODUCTS.length + " styles" }, `<span class="b-all">${PRODUCTS.slice(0, 4).map((p) => `<img src="${p.thumb}" alt="" loading="lazy">`).join("")}</span>`, "b-c")}
      ${W.filter((w) => w.k === "e").map((w) => tile(w, trio(w.ids), "b-e")).join("")}</div>`;
  P.collection = () => { const v = curLayout("prodHome");
    return page(head({ crumb: [["Home", "#/home"], ["Product"]], title: "Product", meta: `${PRODUCTS.length} styles`, right: layoutBtn("prodHome") + `<button class="btn" type="button" data-go="#/set/all">All styles</button>` }) + PH[v](WAYS())); };
  const card = (p, set) => `<div class="card"><button type="button" class="heart${S.saved.includes(p.id) ? " on" : ""}" data-save="${p.id}" aria-label="${S.saved.includes(p.id) ? "Remove from saved" : "Save"}">${ico("heart")}</button>
    <button class="open" type="button" data-go="#/product/${p.id}/${set}"><span class="cp"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></span><span class="ct"><b>${esc(p.name)}</b><small>${gname(p)} · ${esc(p.cat)}</small></span></button></div>`;
  P.set = (r) => {
    const s = setOf(r.a), v = curLayout("prodList", s);
    const h = head({ crumb: [["Product", "#/collection"], [s.title]], title: s.title, meta: `${s.list.length} styles`, right: layoutBtn("prodList", s) });
    ctxOf.prodList = s;
    if (v.startsWith("c/")) { const el = page(h, "fp"); el.append(frameEl(v, s.id === "all" ? null : s.list)); return el; }
    if (v === "shelves") { const groups = CATS.map((c) => ({ c, l: s.list.filter((p) => p.cat === c) })).filter((g) => g.l.length);
      const pg = page(h + groups.map((g) => `<section class="shelf-s"><header><h3>${esc(g.c)}</h3><small>${g.l.length} styles</small><button class="link" type="button" data-go="#/set/cat-${slug(g.c)}">See all ${ico("arrow")}</button></header><div class="shelf">${g.l.map((p) => card(p, s.id)).join("")}</div></section>`).join(""));
      $$(".shelf", pg).forEach(hscroll); return pg; }
    return page(h + `<div class="grid">${s.list.map((p) => card(p, s.id)).join("")}</div>`); };
  P.product = (r) => {
    const p = PR[r.a] || PRODUCTS[0], s = setOf(r.b), L = s.list.length; let k = s.list.indexOf(p); if (k < 0) k = 0;
    const pv = s.list[(k - 1 + L) % L], nx = s.list[(k + 1) % L], on = S.saved.includes(p.id), more = PRODUCTS.filter((x) => x.cat === p.cat && x !== p);
    const pg = page(head({ crumb: [["Product", "#/collection"], [s.title, "#/set/" + s.id], [p.name]], title: p.name, meta: `${k + 1} of ${L}`, right: navBtns([pv.name, `#/product/${pv.id}/${s.id}`], [nx.name, `#/product/${nx.id}/${s.id}`]) }) + `
      <div class="pd"><div class="pd-img"><img src="${p.src}" alt="${esc(p.name)}"><span class="hint">Click to zoom</span></div>
        <div class="pd-i"><span class="eyebrow">${gname(p)} · ${esc(p.cat)}</span><h2>${esc(p.name)}</h2><p>Cut &amp; sewn in Istanbul. Shown as photographed for the catalogue.</p>
          <div class="btns"><button class="btn pri${on ? " on" : ""}" type="button" data-save="${p.id}">${ico("heart")}<span>${on ? "Saved" : "Save"}</span></button><button class="btn" type="button" data-go="#/saved">Saved${S.saved.length ? ` · ${S.saved.length}` : ""}</button></div></div></div>
      ${more.length ? `<section class="sec"><header><h3>More ${esc(p.cat.toLowerCase())}</h3></header><div class="grid mini">${more.map((x) => card(x, "cat-" + slug(p.cat))).join("")}</div></section>` : ""}`);
    const box = $(".pd-img", pg), move = (e) => { const b = box.getBoundingClientRect(); box.style.setProperty("--ox", ((e.clientX - b.left) / b.width) * 100 + "%"); box.style.setProperty("--oy", ((e.clientY - b.top) / b.height) * 100 + "%"); };
    box.addEventListener("click", (e) => { box.classList.toggle("z"); move(e); }); box.addEventListener("pointermove", (e) => box.classList.contains("z") && move(e)); box.addEventListener("pointerleave", () => box.classList.remove("z"));
    pg._keys = (e) => { if (e.key === "ArrowLeft") go(`#/product/${pv.id}/${s.id}`); if (e.key === "ArrowRight") go(`#/product/${nx.id}/${s.id}`); };
    return pg; };
  P.saved = () => { const l = S.saved.map((i) => PR[i]).filter(Boolean), h = head({ crumb: [["Home", "#/home"], ["Saved"]], title: "Saved", meta: l.length ? `${l.length} style${l.length > 1 ? "s" : ""}` : "", right: l.length ? `<button class="btn" type="button" data-act="copy">Copy list</button><button class="btn ghost" type="button" data-act="clear">Clear</button>` : "" });
    if (!l.length) return page(h + `<div class="empty"><span class="empty-i">${ico("heart")}</span><b>Nothing saved yet</b><p>Tap the heart on any style to keep it here.</p><button class="btn pri" type="button" data-go="#/collection">Browse product</button></div>`);
    return page(h + `<div class="grid">${l.map((p) => card(p, "all")).join("")}</div>`); };
