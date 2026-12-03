  /* =================== Product detail: six variants built on the Expansion & detail primitives ===================
     Every variant reads the same record: who it is for, construction, colour & print, fabric, and the close-ups that show them.
     Only what the catalogue records is shown; styles without a record say so. */
  LAYOUTS.pdp = [
    ["split", "Split", "Somewhere else · images take two thirds, the record one"],
    ["angles", "Angles", "In place · swap the photo, the facts it shows light up"],
    ["sheet", "Side sheet", "Beside · the list stays put, the style opens next to it"],
    ["record", "Spec sheet", "The record first · a fact table with its evidence"],
    ["story", "Close-ups", "Read on · each close-up next to the facts it proves"],
    ["takeover", "Takeover", "Over · a full sheet for a long look"]];
  const FACT_GROUPS = [["Who it's for", [["gender", "Gender"], ["cat", "Category"]]], ["Construction", [["placket", "Placket"], ["collar", "Collar"]]],
    ["Colour & print", [["collarDye", "Collar"], ["bodyDye", "Body"]]], ["Fabric", [["gsm", "Weight"], ["comp", "Composition"]]]];
  const FACT_NAME = { gender: "Gender", cat: "Category", placket: "Placket", collar: "Collar construction", collarDye: "Collar colour / print", bodyDye: "Body colour / print", gsm: "Weight", comp: "Composition" };
  const NOREC = "Construction and fabric details have not been recorded for this style yet.";
  const fval = (p, k) => { const s = p.spec; if (k === "gender") return s?.gender || gname(p); if (k === "cat") return p.cat; if (!s) return ""; return k === "gsm" ? `${s.gsm} GSM` : s[k] || ""; };
  const groupsOf = (p) => FACT_GROUPS.map(([h, rows]) => [h, rows.filter(([k]) => fval(p, k))]).filter(([, r]) => r.length);
  /* every image of a style: the front, its close-ups, the fabric swatch */
  const shotsOf = (p) => { const s = p.spec, L = [{ k: "front", label: "Front", src: p.src, cut: true, rows: [] }];
    if (s) { s.shots.forEach((d) => L.push({ ...d, cut: d.k !== "stripe" })); if (s.swatch) L.push({ k: "swatch", label: "Fabric swatch", src: s.swatch, cut: false, rows: ["gsm", "comp"] }); }
    return L; };
  const lbItems = (p) => shotsOf(p).map((d) => ({ type: "image", src: d.src, thumb: d.src, caption: `${p.name} — ${d.label}` }));
  const fig = (d, i, cls = "") => `<button class="pf ${d.cut ? "pf-cut" : "pf-mat"} ${cls}" type="button" data-shot="${i}" aria-label="View ${esc(d.label)}"><img src="${d.src}" alt="${esc(d.label)}" loading="lazy" decoding="async"></button>`;
  const dl = (p, rows, hi) => `<dl>${rows.map(([k, l]) => `<div data-f="${k}"${hi && hi.includes(k) ? ' class="hi"' : ""}><dt>${esc(l)}</dt><dd>${esc(fval(p, k))}</dd></div>`).join("")}</dl>`;
  const facts = (p, cls = "") => `<div class="pfx ${cls}">${groupsOf(p).map(([h, r]) => `<section class="pfx-g"><span class="eyebrow">${esc(h)}</span>${dl(p, r)}</section>`).join("")}${p.spec ? "" : `<p class="pfx-none">${NOREC}</p>`}</div>`;
  const status = (p) => p.spec ? `<p class="pst"><span>${esc(p.spec.status)}</span>${(p.spec.tags || []).map((t) => `<span class="ptag">${esc(t)}</span>`).join("")}</p>` : "";
  const saveBtns = (p) => { const on = S.saved.includes(p.id);
    return `<div class="btns"><button class="btn pri${on ? " on" : ""}" type="button" data-save="${p.id}">${ico("heart")}<span>${on ? "Saved" : "Save"}</span></button><button class="btn" type="button" data-go="#/saved">Saved${S.saved.length ? ` · ${S.saved.length}` : ""}</button></div>`; };
  const ident = (p, { title = false } = {}) => `<div class="pid"><span class="eyebrow">${gname(p)} · ${esc(p.cat)}</span>${title ? `<h2>${esc(p.name)}</h2>` : ""}${status(p)}</div>`;
  const more = (p) => { const m = PRODUCTS.filter((x) => x.cat === p.cat && x !== p);
    return m.length ? `<section class="sec"><header><h3>More ${esc(p.cat.toLowerCase())}</h3></header><div class="grid mini">${m.map((x) => card(x, "cat-" + slug(p.cat))).join("")}</div></section>` : ""; };
  const shotsLine = (p, k) => shotsOf(p).map((d, i) => [d, i]).filter(([d]) => d.rows.includes(k));

  /* ---------- 1 · Split: a page; images two thirds, the record one ---------- */
  const PD = {};
  PD.split = (p) => { const S0 = shotsOf(p), [front, ...rest] = S0;
    return `<div class="pdp pdp-split"><div class="pdp-media">${fig(front, 0, "pdp-hero")}
        ${rest.length ? `<div class="pdp-ups">${rest.map((d, i) => `<figure>${fig(d, i + 1)}<figcaption>${esc(d.label)}</figcaption></figure>`).join("")}</div>` : ""}</div>
      <aside class="pdp-side">${ident(p)}${facts(p)}${saveBtns(p)}</aside></div>${more(p)}`; };

  /* ---------- 2 · Angles: in place; swap the photo, the facts it shows light up ---------- */
  PD.angles = (p) => { const S0 = shotsOf(p);
    return `<div class="pdp pdp-ang"><div class="ang-stage"><button class="ang-main pf-cut" type="button" data-shot="0" aria-label="View larger"><img src="${S0[0].src}" alt="${esc(S0[0].label)}"></button><span class="ang-cap">${esc(S0[0].label)}</span></div>
      ${S0.length > 1 ? `<div class="ang-tabs" role="tablist">${S0.map((d, i) => `<button class="${d.cut ? "pf-cut" : "pf-mat"}${i ? "" : " on"}" type="button" role="tab" aria-selected="${!i}" data-ang="${i}" aria-label="${esc(d.label)}"><img src="${d.src}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      <div class="ang-band">${ident(p)}${facts(p, "cols")}${saveBtns(p)}</div></div>${more(p)}`; };
  const wireAngles = (pg, p) => { const S0 = shotsOf(p), main = $(".ang-main", pg); if (!main) return;
    pg.addEventListener("click", (e) => { const t = e.target.closest("[data-ang]"); if (!t) return; const i = +t.dataset.ang, d = S0[i];
      main.dataset.shot = i; main.className = "ang-main " + (d.cut ? "pf-cut" : "pf-mat"); $("img", main).src = d.src; $("img", main).alt = d.label; $(".ang-cap", pg).textContent = d.label;
      $$("[data-ang]", pg).forEach((b) => { b.classList.toggle("on", b === t); b.setAttribute("aria-selected", b === t); });
      $$(".pfx [data-f]", pg).forEach((r) => r.classList.toggle("hi", d.rows.includes(r.dataset.f))); }); };

  /* ---------- 4 · Spec sheet: the record first, with the close-ups as evidence ---------- */
  PD.record = (p) => { const S0 = shotsOf(p), s = p.spec;
    const stat = (v, l) => `<div class="rec-st"><b>${esc(v)}</b><small>${esc(l)}</small></div>`;
    return `<div class="pdp pdp-rec"><div class="rec-top">${fig(S0[0], 0, "rec-hero")}<div class="rec-id">${ident(p)}
        ${s ? `<div class="rec-stats">${stat(String(s.gsm), "GSM")}${stat(s.comp, "Composition")}${stat(s.bodyDye, "Body colour / print")}</div>` : `<p class="pfx-none">${NOREC}</p>`}${saveBtns(p)}</div></div>
      <table class="rec-t"><thead><tr><th>Fact</th><th>Recorded</th><th>Seen in</th></tr></thead>${groupsOf(p).map(([h, r]) => `<tbody><tr class="rec-g"><th colspan="3"><span class="eyebrow">${esc(h)}</span></th></tr>
        ${r.map(([k]) => `<tr><th>${esc(FACT_NAME[k])}</th><td>${esc(fval(p, k))}</td><td>${shotsLine(p, k).map(([d, i]) => `<button class="rec-ev" type="button" data-shot="${i}"><img src="${d.src}" alt="" loading="lazy">${esc(d.label)}</button>`).join("") || '<span class="rec-na">—</span>'}</td></tr>`).join("")}</tbody>`).join("")}</table>
      ${S0.length > 1 ? `<section class="sec"><header><h3>Evidence</h3><small>${S0.length - 1} close-ups</small></header><div class="rec-strip">${S0.slice(1).map((d, i) => `<figure>${fig(d, i + 1)}<figcaption><b>${esc(d.label)}</b>${d.rows.length ? `<small>Shows ${d.rows.map((k) => esc(FACT_NAME[k].toLowerCase())).join(", ")}</small>` : ""}</figcaption></figure>`).join("")}</div></section>` : ""}</div>${more(p)}`; };

  /* ---------- 5 · Close-ups: read on; each close-up next to the facts it proves ---------- */
  PD.story = (p) => { const S0 = shotsOf(p), n = S0.length - 1;
    const row = (d, i, body, cls = "") => `<section class="st-row ${cls}">${fig(d, i)}<div class="st-t">${body}</div></section>`;
    const fr = (k) => [k, FACT_NAME[k]];
    return `<div class="pdp pdp-story">${row(S0[0], 0, `${ident(p)}<p class="st-lead">${p.spec ? `${n} close-ups follow, each beside the details it shows.` : NOREC}</p>${dl(p, [fr("gender"), fr("cat")])}${saveBtns(p)}`, "st-intro")}
      ${S0.slice(1).map((d, i) => row(d, i + 1, `<span class="eyebrow">Close-up ${i + 1} of ${n}</span><h3>${esc(d.label)}</h3>${d.rows.length ? dl(p, d.rows.map(fr)) : `<p class="st-lead">The sleeve hem, as photographed for the catalogue.</p>`}`, i % 2 ? "" : "flip")).join("")}</div>${more(p)}`; };

  /* ---------- 3 · Side sheet and 6 · Takeover: the list stays behind ---------- */
  const sheetBar = (p, s, k, L, pv, nx) => `<div class="ov-bar"><span class="ov-n">${k + 1} of ${L}</span><span class="pn"><button class="ib" type="button" data-go="#/product/${pv.id}/${s.id}" aria-label="Previous: ${esc(pv.name)}">${ico("l")}</button><button class="ib" type="button" data-go="#/product/${nx.id}/${s.id}" aria-label="Next: ${esc(nx.name)}">${ico("r")}</button></span>
      <button class="ib ov-x" type="button" data-go="#/set/${s.id}" aria-label="Close">${ico("x")}</button></div>`;
  PD.sheet = (p, ctx) => { const S0 = shotsOf(p);
    return `<aside class="ov ov-sheet" role="dialog" aria-label="${esc(p.name)}">${sheetBar(p, ...ctx)}<div class="ov-body">
      ${fig(S0[0], 0, "sh-hero")}${S0.length > 1 ? `<div class="sh-ups">${S0.slice(1).map((d, i) => fig(d, i + 1)).join("")}</div>` : ""}
      ${ident(p, { title: true })}${facts(p, "stack")}${saveBtns(p)}</div></aside>`; };
  PD.takeover = (p, ctx) => { const S0 = shotsOf(p);
    return `<div class="ov-scrim" data-go="#/set/${ctx[0].id}"></div><div class="ov ov-take" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">${sheetBar(p, ...ctx)}<div class="ov-body">
      <div class="tk-head">${ident(p, { title: true })}${saveBtns(p)}</div>
      <div class="tk-rail">${S0.map((d, i) => `<figure>${fig(d, i)}<figcaption>${esc(d.label)}</figcaption></figure>`).join("")}</div>
      ${facts(p, "cols")}</div></div>`; };

  /* where you were in the list, so closing a sheet keeps your place */
  const SCR = {}; let lastOv = null;
  addEventListener("hashchange", () => { if (cur && cur._setId) SCR[cur._setId] = cur.scrollTop; });
  const baseSet = P.set;
  P.set = (r) => { const el = baseSet(r), id = setOf(r.a).id; el._setId = id; if (lastOv) { el.style.animation = "none"; lastOv = null; }
    requestAnimationFrame(() => { el.scrollTop = SCR[id] || 0; }); return el; };

  P.product = (r) => {
    const p = PR[r.a] || PRODUCTS[0], s = setOf(r.b), L = s.list.length; let k = s.list.indexOf(p); if (k < 0) k = 0;
    const pv = s.list[(k - 1 + L) % L], nx = s.list[(k + 1) % L], v = curLayout("pdp"), items = lbItems(p);
    let pg;
    if (v === "sheet" || v === "takeover") {
      const again = lastOv === v; pg = P.set({ a: s.id }); lastOv = v; pg.classList.add("has-ov");
      if (again) pg.style.animation = "none";
      const lb = $('.ph-r [data-lay="prodList"]', pg); if (lb) lb.parentNode.removeChild(lb); $(".ph-r", pg).insertAdjacentHTML("afterbegin", layoutBtn("pdp"));
      const w = document.createElement("div"); w.className = "ov-wrap ovw-" + v + (again ? " still" : ""); w.innerHTML = PD[v](p, [s, k, L, pv, nx]); pg.append(w);
      $$(".card", pg).forEach((c) => { if ($(`[data-save="${p.id}"]`, c)) c.classList.add("cur"); });
      pg._esc = () => go("#/set/" + s.id);
    } else {
      lastOv = null;
      pg = page(head({ crumb: [["Product", "#/collection"], [s.title, "#/set/" + s.id], [p.name]], title: p.name, meta: `${k + 1} of ${L}`,
        right: layoutBtn("pdp") + navBtns([pv.name, `#/product/${pv.id}/${s.id}`], [nx.name, `#/product/${nx.id}/${s.id}`]) }) + PD[v](p), "pdp-page");
      if (v === "angles") wireAngles(pg, p);
    }
    pg.addEventListener("click", (e) => { const t = e.target.closest("[data-shot]"); if (t) lightbox(items, +t.dataset.shot); });
    pg._keys = (e) => { if (e.key === "ArrowLeft") go(`#/product/${pv.id}/${s.id}`); if (e.key === "ArrowRight") go(`#/product/${nx.id}/${s.id}`); };
    return pg; };
