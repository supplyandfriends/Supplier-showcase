  /* =================== Product: Women's / Men's, four grid variants, names on or off, filters =================== */
  const GRIDS = ["grid", "even", "bare", "large"];
  const TONES = [["dark", "Dark"], ["mid", "Mid"], ["light", "Light"]];
  const toneOf = (p) => { const h = (p.color || "#888").replace("#", ""), [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), L = .2126 * r + .7152 * g + .0722 * b; return L < .28 ? "dark" : L > .62 ? "light" : "mid"; };
  const orig = (p) => p.rep || p.id;
  const LOOKS = EDITS.map((e) => [e.id, e.label, new Set(e.ids)]);
  /* filters live per list, for this visit */
  const FL = {};
  const fOf = (id) => (FL[id] = FL[id] || { cat: null, look: null, tone: null, spec: false });
  const applyF = (s) => { const f = fOf(s.id); return s.list.filter((p) => (!f.cat || p.cat === f.cat) && (!f.look || LOOKS.find((l) => l[0] === f.look)[2].has(orig(p))) && (!f.tone || toneOf(p) === f.tone) && (!f.spec || p.spec)); };
  const count = (s, k, v) => { const f = { ...fOf(s.id), [k]: v }; return s.list.filter((p) => (!f.cat || p.cat === f.cat) && (!f.look || LOOKS.find((l) => l[0] === f.look)[2].has(orig(p))) && (!f.tone || toneOf(p) === f.tone) && (!f.spec || p.spec)).length; };
  const fbar = (s) => { const f = fOf(s.id), cats = [...new Set(s.list.map((p) => p.cat))];
    const chip = (k, v, label, extra = "") => { const on = f[k] === v, n = count(s, k, on ? (k === "spec" ? false : null) : v);
      return `<button type="button" class="fc${on ? " on" : ""}" data-flt="${k}" data-fv="${v}" aria-pressed="${on}" ${!on && !count(s, k, v) ? "disabled" : ""}>${extra}${esc(label)}<small>${on ? "" : count(s, k, v)}</small></button>`; };
    const grp = (h, body) => `<div class="fg"><span class="eyebrow">${h}</span><div>${body}</div></div>`;
    const any = f.cat || f.look || f.tone || f.spec;
    return `<div class="fbar" role="toolbar" aria-label="Filter">
      ${cats.length > 1 ? grp("Category", cats.map((c) => chip("cat", c, c)).join("")) : ""}
      ${grp("Look", LOOKS.map(([id, l]) => chip("look", id, l)).join(""))}
      ${grp("Tone", TONES.map(([id, l]) => chip("tone", id, l, `<i class="tn tn-${id}"></i>`)).join(""))}
      ${grp("Details", chip("spec", true, "Spec recorded"))}
      ${any ? `<button type="button" class="fclr" data-flt="clear">Clear</button>` : ""}</div>`; };
  const gHead = (s, fl, v) => { const nm = S.names !== "hide", txt = ["grid", "even", "large"].includes(v);
    return head({ crumb: [["Product", "#/collection"], [s.title]], title: s.title, meta: fl.length === s.list.length ? `${s.list.length} styles` : `${fl.length} of ${s.list.length} styles`,
      right: `<div class="vsw gvs" role="radiogroup" aria-label="Grid">${GRIDS.map((k, i) => `<button type="button" role="radio" aria-checked="${k === v}" data-setlay="prodList" data-v="${k}" title="${esc(LAYOUTS.prodList.find((x) => x[0] === k)[2])}"><i>0${i + 1}</i>${esc(lname("prodList", k))}</button>`).join("")}</div>
        <button type="button" class="nmt" data-names aria-pressed="${nm && txt}" ${txt ? "" : `disabled title="${v === "bare" ? "Image only never shows text" : "Names on or off works with the four grids"}"`}><span class="sw"><i></i></span>Names</button>
        <button class="lay" type="button" data-lay="prodList" aria-haspopup="menu" aria-expanded="false">${ico("layout")}<span>${GRIDS.includes(v) ? "More layouts" : "Layout"}</span>${GRIDS.includes(v) ? "" : `<b>${esc(lname("prodList", v))}</b>`}${ico("d")}</button>` }); };
  const gcard = (p, set, v) => { const sv = S.saved.includes(p.id);
    const heart = v === "bare" ? "" : `<button type="button" class="heart${sv ? " on" : ""}" data-save="${p.id}" aria-label="${sv ? "Remove from saved" : "Save"}">${ico("heart")}</button>`;
    return `<div class="gc">${heart}<button class="gc-o" type="button" data-go="#/product/${p.id}/${set}" aria-label="${esc(p.name)}"><span class="gc-p"><img src="${v === "even" ? p.thumb : p.src}" alt="${v === "bare" ? esc(p.name) : ""}" loading="lazy" decoding="async"></span>${v === "bare" ? "" : `<span class="gc-t"><b>${esc(p.name)}</b><small>${gname(p)}'s · ${esc(p.cat)}</small></span>`}</button></div>`; };
  const gBody = (s, fl, v) => !fl.length ? `<div class="empty"><b>No styles match</b><p>Try removing a filter.</p><button class="btn" type="button" data-flt="clear">Clear filters</button></div>`
    : `<div class="gx gx-${v}${S.names === "hide" ? " no-names" : ""}">${fl.map((p) => gcard(p, s.id, v)).join("")}</div>`;

  /* Product home: two doors, Women's and Men's */
  P.collection = () => { const W = WAYS().filter((w) => w.k === "g");
    return page(head({ crumb: PRODUCT_ONLY ? [] : [["Home", "#/home"], ["Product"]], title: "Product", meta: `${PRODUCTS.length} styles`, right: `<button class="btn" type="button" data-go="#/set/all">All styles</button>` }) +
      `<div class="c-hero gdoors">${W.map((w, i) => tile(w, fan(setOf(w.h.split("/").pop()).list), "t-g t-g" + i)).join("")}</div>`); };

  P.set = (r) => {
    const s = setOf(r.a), v = curLayout("prodList", s); ctxOf.prodList = s;
    const fl = applyF(s), sub = fl.length === s.list.length && s.id === "all" ? null : fl;
    const pg = page(gHead(s, fl, v) + fbar(s) + `<div class="gbody"></div>`, v.startsWith("c/") ? "fp gpage" : "gpage");
    const body = $(".gbody", pg);
    const draw = () => { const f2 = applyF(s);
      if (v.startsWith("c/")) { body.textContent = ""; body.append(frameEl(v, f2.length === s.list.length && s.id === "all" ? null : f2)); }
      else if (v === "shelves") { const groups = CATS.map((c) => ({ c, l: f2.filter((p) => p.cat === c) })).filter((g) => g.l.length);
        body.innerHTML = groups.map((g) => `<section class="shelf-s"><header><h3>${esc(g.c)}</h3><small>${g.l.length} styles</small></header><div class="shelf">${g.l.map((p) => card(p, s.id)).join("")}</div></section>`).join(""); $$(".shelf", body).forEach(hscroll); }
      else body.innerHTML = gBody(s, f2, GRIDS.includes(v) ? v : "grid");
      const m = $(".ph h1 small", pg); if (m) m.textContent = f2.length === s.list.length ? `${s.list.length} styles` : `${f2.length} of ${s.list.length} styles`; };
    draw(); void sub;
    pg.addEventListener("click", (e) => {
      const n = e.target.closest("[data-names]"); if (n) { S.names = S.names === "hide" ? "show" : "hide"; save(); n.setAttribute("aria-pressed", S.names !== "hide"); const g = $(".gx", pg); if (g) g.classList.toggle("no-names", S.names === "hide"); return; }
      const t = e.target.closest("[data-flt]"); if (!t || t.disabled) return; const f = fOf(s.id), k = t.dataset.flt;
      if (k === "clear") Object.assign(f, { cat: null, look: null, tone: null, spec: false });
      else if (k === "spec") f.spec = !f.spec; else f[k] = f[k] === t.dataset.fv ? null : t.dataset.fv;
      $(".fbar", pg).outerHTML = fbar(s); draw(); });
    return pg; };
