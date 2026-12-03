  /* =================== Product detail: six one-screen views (plus Gallery, in 051-pdp.js) =================== */
  /* Built on the Expansion & detail primitives and composed after the catalogue's "View details" frames:
     facts as labelled lines, the garment large, close-ups beside it, the fabric as a pinked swatch.
     Everything sits on one screen on desktop. Only recorded facts are shown; styles without close-ups
     get crops of their own catalogue photo, labelled as crops. */
  LAYOUTS.pdp = [
    ["studio", "Studio", "Facts left, garment centre, close-ups right, more below"],
    ["collage", "Collage", "Close-ups collage, garment, facts on the right"],
    ["split", "Split", "Two thirds image, one third record"],
    ["angles", "Angles", "Swap the photo; the facts it shows light up"],
    ["record", "Spec sheet", "Headline numbers, fact table and evidence"],
    ["story", "Close-ups", "Read on: each close-up beside what it shows"],
    ["sheet", "Side sheet", "Opens beside the list; the list stays put"],
    ["takeover", "Takeover", "A full sheet over the list for a long look"],
    ["gallery", "Gallery", "Large gallery, size, material and details"]];
  const FACTS = [["gender", "Gender"], ["cat", "Category"], ["placket", "Placket type"], ["collar", "Collar construction"], ["collarDye", "Collar colour / print"], ["bodyDye", "Body colour / print"]];
  const FNAME = Object.fromEntries([...FACTS, ["gsm", "Weight"], ["comp", "Composition"]]);
  const NOREC = "Construction and fabric details have not been recorded for this style yet.";
  const CROP = { neck: "Neckline", sleeve: "Shoulder & sleeve", fabric: "Fabric & print", hem: "Hem" };
  const fval = (p, k) => { const s = p.spec; if (k === "gender") return s?.gender || gname(p); if (k === "cat") return p.cat; if (!s) return ""; return k === "gsm" ? `${s.gsm} GSM` : s[k] || ""; };
  const factList = (p) => FACTS.filter(([k]) => fval(p, k));
  /* the front, then close-ups: recorded ones, or crops of the catalogue photo */
  const shotsOf = (p) => { const L = [{ k: "front", label: "Front", src: p.src, front: true, rows: [] }];
    if (p.spec) p.spec.shots.forEach((d) => L.push({ ...d }));
    else if (p.crops) Object.entries(p.crops).forEach(([k, src]) => L.push({ k, label: CROP[k] || k, src, crop: true, rows: [] }));
    return L; };
  const lbItems = (p) => shotsOf(p).map((d) => ({ type: "image", src: d.src, thumb: d.src, caption: `${p.name} — ${d.label}${d.crop ? " (crop of the catalogue photo)" : ""}` }));
  const ptile = (d, i, cls = "") => `<button class="pt ${d.front ? "pt-front" : ""} ${cls}" type="button" data-shot="${i}" aria-label="${esc(d.label)}"><img src="${d.src}" alt="" loading="lazy" decoding="async"></button>`;
  const fx = (p, { cls = "" } = {}) => `<dl class="fx ${cls}">${factList(p).map(([k, l]) => `<div data-f="${k}"><dt>${esc(l)}</dt><dd>${esc(fval(p, k))}</dd></div>`).join("")}</dl>`;
  const fabric = (p) => p.spec ? `<div class="fbk">${p.spec.swatch ? `<button class="fbk-sw" type="button" data-sw aria-label="Fabric swatch"><img src="${p.spec.swatch}" alt=""></button>` : ""}<p><b>${esc(String(p.spec.gsm))}</b><small>GSM</small><span>${esc(p.spec.comp)}</span></p></div>` : `<p class="norec">${NOREC}</p>`;
  const tags = (p) => (p.spec?.tags || []).map((t) => `<span class="tagl">#${esc(t)}</span>`).join("");
  const heart = (p) => { const on = S.saved.includes(p.id); return `<button class="hrt${on ? " on" : ""}" type="button" data-save="${p.id}" aria-label="${on ? "Remove from saved" : "Save"}">${ico("heart")}</button>`; };
  const titleBlock = (p, h = "h2") => `<div class="tb"><span class="eyebrow">${gname(p)} · ${esc(p.cat)}${p.spec ? ` · ${esc(p.spec.status)}` : ""}</span><div class="tb-r"><${h}>${esc(p.name)}</${h}>${heart(p)}</div></div>`;
  const cropNote = (p) => !p.spec && p.crops ? `<small class="cropn">Close-ups are crops of the catalogue photo</small>` : "";
  /* the view picker: a button in the header opens a sheet of drawn views (a bottom sheet on phones) */
  const vsw = () => { const v = curLayout("pdp"), o = LAYOUTS.pdp.find((x) => x[0] === v); return `<button type="button" class="vsw-b" data-pdpviews aria-label="Product view: ${esc(o[1])}. Change">${ico("layout")}<span>${esc(o[1])}</span></button>`; };
  const pr = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" opacity="${o}"/>`;
  const PSCH = {
    studio: pr(3, 6, 14, 3, .7) + pr(3, 12, 10, 2, .5) + pr(3, 17, 12, 2, .5) + pr(20, 4, 26, 30) + pr(49, 4, 12, 9, .6) + pr(49, 15, 12, 9, .6) + pr(49, 26, 12, 9, .6) + [0, 1, 2, 3, 4].map((i) => pr(20 + i * 8, 37, 6, 5, .35)).join(""),
    collage: pr(3, 4, 12, 16, .6) + pr(3, 22, 12, 18, .6) + pr(17, 4, 26, 36) + pr(47, 6, 14, 3, .7) + pr(47, 12, 11, 2, .5) + pr(47, 17, 12, 2, .5),
    split: pr(3, 4, 38, 36) + [0, 1, 2].map((i) => pr(6 + i * 7, 33, 5, 5, .5)).join("") + pr(45, 6, 16, 3, .7) + pr(45, 12, 12, 2, .5) + pr(45, 17, 14, 2, .5) + pr(45, 22, 10, 2, .5),
    angles: [0, 1, 2, 3].map((i) => pr(3, 4 + i * 9.5, 7, 7.5, i ? .45 : .9)).join("") + pr(13, 4, 30, 36) + pr(47, 6, 14, 3, .7) + pr(46, 12, 15, 5, .35) + pr(47, 20, 12, 2, .5),
    record: pr(3, 4, 18, 22) + pr(24, 5, 14, 3, .7) + pr(24, 11, 10, 6, .5) + pr(36, 11, 10, 6, .5) + pr(48, 11, 10, 6, .5) + [0, 1, 2].map((i) => pr(24, 21 + i * 4, 37, 2, .4)).join("") + [0, 1, 2, 3].map((i) => pr(3 + i * 9, 32, 7, 8, .55)).join(""),
    story: pr(3, 3, 22, 18) + pr(29, 6, 16, 3, .7) + pr(29, 12, 24, 2, .45) + pr(39, 23, 22, 18, .7) + pr(3, 26, 14, 3, .6) + pr(3, 32, 24, 2, .45),
    sheet: [0, 1, 2].flatMap((c) => [0, 1].map((r) => pr(3 + c * 11, 4 + r * 19, 9, 16, .3))).join("") + pr(37, 2, 25, 40) + pr(40, 5, 19, 18, .45) + pr(40, 26, 14, 2.5, .45),
    takeover: [0, 1, 2, 3, 4].map((c) => pr(3 + c * 12, 4, 10, 16, .25)).join("") + pr(6, 10, 52, 33) + [0, 1, 2, 3].map((i) => pr(9 + i * 12, 20, 10, 13, .45)).join(""),
    gallery: pr(3, 4, 18, 22) + pr(23, 4, 18, 22) + pr(3, 28, 18, 13, .6) + pr(23, 28, 18, 13, .6) + pr(45, 6, 16, 3, .7) + [0, 1, 2, 3].map((i) => pr(45 + i * 4.2, 13, 3.4, 3.4, .5)).join("") + pr(45, 20, 16, 4, .8) };
  const viewSheet = () => { const v = curLayout("pdp");
    const opt = ([k, n, d]) => `<button type="button" class="lo${k === v ? " on" : ""}" data-setlay="pdp" data-v="${k}" aria-pressed="${k === v}"><svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${PSCH[k] || ""}</g></svg><b>${esc(n)}</b><small>${esc(d)}</small></button>`;
    const grp = (h, ks) => `<span class="eyebrow">${h}</span><div class="los">${LAYOUTS.pdp.filter((x) => ks.includes(x[0])).map(opt).join("")}</div>`;
    return grp("On one screen", ["studio", "collage", "split", "angles", "record"]) + grp("To read on", ["story", "gallery"]) + grp("Over the list", ["sheet", "takeover"]); };
  document.addEventListener("click", (e) => { if (!e.target.closest("[data-pdpviews]")) return;
    sheet({ title: "Product view", body: viewSheet(), onClick: (ev) => { if (ev.target.closest("[data-setlay]")) closeSheet(); } }); });
  const related = (p) => { const a = PRODUCTS.filter((x) => x !== p && x.cat === p.cat), b = PRODUCTS.filter((x) => x !== p && x.cat !== p.cat && x.group === p.group); return [...a, ...b].slice(0, 10); };

  const PD = {};
  /* 01 · Studio — facts left, garment centre, close-ups right, more below (after "View details", variant 02) */
  PD.studio = (p, s) => { const S0 = shotsOf(p), R = related(p);
    return `<div class="st-l">${titleBlock(p)}${fx(p)}${fabric(p)}${tags(p)}</div>
      <div class="stage" data-stage><button class="stage-b" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button><span class="stage-c">Front</span></div>
      <div class="st-r">${S0.map((d, i) => ptile(d, i, "sel" + (i ? "" : " on"))).join("")}${cropNote(p)}</div>
      <div class="st-more"><span class="eyebrow">More ${esc(p.cat.toLowerCase())} &amp; ${gname(p).toLowerCase()}'s styles</span><div class="mrow">${R.map((x) => `<button type="button" data-go="#/product/${x.id}/${s.id}" title="${esc(x.name)}"><img src="${x.thumb}" alt="${esc(x.name)}" loading="lazy"></button>`).join("")}</div></div>`; };
  /* 02 · Collage — close-ups left, garment centre, facts right (after "View details", variant 01) */
  PD.collage = (p) => { const S0 = shotsOf(p), [f, ...c] = S0, u = c.slice(0, 3);
    return `<div class="cl-g n${u.length}">${u.map((d, i) => `<figure class="cl-${i}">${ptile(d, i + 1)}<figcaption>${esc(d.label)}</figcaption></figure>`).join("")}</div>
      <button class="cl-front" type="button" data-shot="0" aria-label="View larger"><img src="${f.src}" alt="${esc(p.name)}"></button>
      <div class="cl-r">${titleBlock(p)}${fx(p)}${fabric(p)}${tags(p)}${cropNote(p)}</div>`; };
  /* 03 · Split — two thirds image (swap in place), one third record */
  PD.split = (p) => { const S0 = shotsOf(p);
    return `<div class="sp-img" data-stage><button class="stage-b" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button>
        <div class="spl-th">${S0.map((d, i) => ptile(d, i, "sel" + (i ? "" : " on"))).join("")}</div><span class="stage-c">Front</span></div>
      <div class="sp-r">${titleBlock(p)}${fx(p, { cls: "two" })}${fabric(p)}<div class="sp-f">${tags(p)}${cropNote(p)}</div></div>`; };
  /* 04 · Spec sheet — numbers first, fact table, the close-ups as evidence */
  PD.record = (p) => { const S0 = shotsOf(p), s = p.spec, st = (v, l) => `<div class="rs"><b>${esc(v)}</b><small>${esc(l)}</small></div>`;
    return `<button class="rc-front" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button>
      <div class="rc-r">${titleBlock(p)}
        ${s ? `<div class="rc-st">${st(String(s.gsm), "GSM")}${st(s.comp, "Composition")}${st(s.bodyDye, "Body colour / print")}</div>` : ""}
        <div class="rc-t">${[["Who it's for", ["gender", "cat"]], ["Construction", ["placket", "collar"]], ["Colour & print", ["collarDye", "bodyDye"]]].map(([h, ks]) => { const r = ks.filter((k) => fval(p, k)); return r.length ? `<section><span class="eyebrow">${h}</span>${r.map((k) => `<div><span>${esc(FNAME[k])}</span><b>${esc(fval(p, k))}</b></div>`).join("")}</section>` : ""; }).join("")}${s ? "" : `<p class="norec">${NOREC}</p>`}</div>
        <div class="rc-ev"><span class="eyebrow">${s ? "Evidence" : "Close-ups · crops of the catalogue photo"}</span><div>${S0.slice(1).map((d, i) => `<figure>${ptile(d, i + 1)}<figcaption>${esc(d.label)}</figcaption></figure>`).join("")}${s?.swatch ? `<figure><button class="pt" type="button" data-sw><img src="${s.swatch}" alt=""></button><figcaption>Fabric swatch</figcaption></figure>` : ""}</div></div>${tags(p)}</div>`; };
  /* Angles — pick an angle on the left; the facts it shows light up on the right */
  PD.angles = (p) => { const S0 = shotsOf(p);
    return `<div class="an-th">${S0.map((d, i) => ptile(d, i, "sel" + (i ? "" : " on"))).join("")}</div>
      <div class="an-st" data-stage><button class="stage-b" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button><span class="stage-c">Front</span></div>
      <div class="an-r">${titleBlock(p)}${fx(p)}${fabric(p)}<div class="sp-f">${tags(p)}${cropNote(p)}</div></div>`; };
  /* Close-ups — read on: the garment, then each close-up large beside its name and what it shows */
  PD.story = (p, s) => { const S0 = shotsOf(p), n = S0.length - 1, R = related(p);
    const row = (d, i, body, cls = "") => `<section class="cu-row ${cls}">${ptile(d, i, "cu-p")}<div class="cu-t">${body}</div></section>`;
    return row(S0[0], 0, `${titleBlock(p)}<p class="cu-lead">${n ? `${n} close-ups follow, each beside what it shows.` : NOREC}</p>${fx(p)}${fabric(p)}`, "cu-intro") +
      S0.slice(1).map((d, i) => row(d, i + 1, `<span class="eyebrow">Close-up ${i + 1} of ${n}</span><h3>${esc(d.label)}</h3>${(d.rows || []).length ? `<dl class="fx">${d.rows.filter((k) => fval(p, k)).map((k) => `<div><dt>${esc(FNAME[k] || k)}</dt><dd>${esc(fval(p, k))}</dd></div>`).join("")}</dl>` : `<p class="cu-lead">${d.crop ? "A crop of the catalogue photo." : "As photographed for the catalogue."}</p>`}`, i % 2 ? "" : "flip")).join("") +
      `<div class="st-more"><span class="eyebrow">More ${esc(p.cat.toLowerCase())}</span><div class="mrow">${R.map((x) => `<button type="button" data-go="#/product/${x.id}/${s.id}" title="${esc(x.name)}"><img src="${x.thumb}" alt="${esc(x.name)}" loading="lazy"></button>`).join("")}</div></div>`; };
  /* 05 · Side sheet and 06 · Takeover — over the list */
  const ovBar = (s, k, L, pv, nx) => `<div class="ov-bar"><span class="ov-n">${k + 1} of ${L}</span>${vsw()}<span class="pn"><button class="ib" type="button" data-go="#/product/${pv.id}/${s.id}" aria-label="Previous: ${esc(pv.name)}">${ico("l")}</button><button class="ib" type="button" data-go="#/product/${nx.id}/${s.id}" aria-label="Next: ${esc(nx.name)}">${ico("r")}</button></span><button class="ib" type="button" data-go="#/set/${s.id}" aria-label="Close">${ico("x")}</button></div>`;
  PD.sheet = (p, c) => { const S0 = shotsOf(p);
    return `<aside class="pov ov-sheet" role="dialog" aria-label="${esc(p.name)}">${ovBar(...c)}<div class="ov-in">
      <div class="sh-img" data-stage><button class="stage-b" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button></div>
      <div class="sh-th">${S0.map((d, i) => ptile(d, i, "sel" + (i ? "" : " on"))).join("")}</div>
      ${titleBlock(p, "h3")}${fx(p, { cls: "two" })}${fabric(p)}<div class="sp-f">${tags(p)}${cropNote(p)}</div></div></aside>`; };
  PD.takeover = (p, c) => { const S0 = shotsOf(p);
    return `<div class="ov-scrim" data-go="#/set/${c[0].id}"></div><div class="pov ov-take" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">${ovBar(...c)}<div class="ov-in">
      <div class="tk-h">${titleBlock(p)}<div class="sp-f">${tags(p)}${cropNote(p)}</div></div>
      <div class="tk-rail">${S0.map((d, i) => `<figure>${ptile(d, i)}<figcaption>${esc(d.label)}</figcaption></figure>`).join("")}</div>
      <div class="tk-f">${fx(p, { cls: "row" })}${fabric(p)}</div></div></div>`; };

  /* swap the big image in place from the close-up tiles */
  const wireStage = (pg, p) => { const S0 = shotsOf(p);
    pg.addEventListener("click", (e) => { const t = e.target.closest(".pt.sel"); if (!t) return; e.stopPropagation();
      const i = +t.dataset.shot, d = S0[i], st = t.closest(".ov-in, .pdx-b").querySelector("[data-stage]"); if (!st) return;
      const b = $(".stage-b", st), im = $("img", b); b.dataset.shot = i; im.src = d.src; im.alt = d.label; st.classList.toggle("is-close", !d.front);
      im.style.animation = "none"; void im.offsetWidth; im.style.animation = "";
      const c = $(".stage-c", st) || $(".stage-c", pg); if (c) c.textContent = d.label + (d.crop ? " · crop" : "");
      $$(".pt.sel", t.parentNode).forEach((x) => x.classList.toggle("on", x === t));
      $$(".fx [data-f]", pg).forEach((r) => r.classList.toggle("hi", (d.rows || []).includes(r.dataset.f))); }, true); };

  let lastOv = null;
  /* product views that run in a frame open the same detail views */
  window.__openProduct = (id) => go(`#/product/${id}/${(ctxOf.prodList && ctxOf.prodList.id) || "all"}`);

  P.product = (r) => {
    if (curLayout("pdp") === "gallery") { lastOv = null; return galleryPDP(r); }
    const p = PR[r.a] || PRODUCTS[0], s = setOf(r.b), L = s.list.length; let k = s.list.indexOf(p); if (k < 0) k = 0;
    const pv = s.list[(k - 1 + L) % L], nx = s.list[(k + 1) % L], v = curLayout("pdp"), items = lbItems(p);
    let pg;
    if (v === "sheet" || v === "takeover") {
      const again = lastOv === v; pg = P.set({ a: s.id }); lastOv = v; pg.classList.add("has-ov");
      if (again) pg.style.animation = "none";
      $$('.ph-r [data-sheet], .ph-r [data-lay="prodList"], .ph-r .gvs, .ph-r .nmt', pg).forEach((x) => x.parentNode.removeChild(x));
      const w = document.createElement("div"); w.className = "ov-wrap ovw-" + v + (again ? " still" : ""); w.innerHTML = PD[v](p, [s, k, L, pv, nx]); pg.append(w);
      $$(".card", pg).forEach((c) => { if ($(`[data-save="${p.id}"]`, c)) c.classList.add("cur"); });
      pg._esc = () => go("#/set/" + s.id);
    } else {
      lastOv = null;
      pg = page(`<div class="pdx-amb" style="background-image:url('${p.thumb}')" aria-hidden="true"></div>` +
        head({ crumb: [["Product", "#/collection"], [s.title, "#/set/" + s.id], [p.name]], title: p.name, meta: `${k + 1} of ${L}`,
          right: vsw() + navBtns([pv.name, `#/product/${pv.id}/${s.id}`], [nx.name, `#/product/${nx.id}/${s.id}`]) }) +
        `<div class="pdx-b pdx-${v}">${PD[v](p, s)}</div>`, v === "story" ? "pdx pdx-read" : "fit pdx");
    }
    wireStage(pg, p);
    pg.addEventListener("click", (e) => { if (e.target.closest("[data-sw]")) return lightbox([{ type: "image", src: p.spec.swatch, thumb: p.spec.swatch, caption: `${p.name} — fabric swatch` }], 0);
      const t = e.target.closest("[data-shot]"); if (t && !t.classList.contains("sel")) lightbox(items, +t.dataset.shot); });
    pg._keys = (e) => { if (e.key === "ArrowLeft") go(`#/product/${pv.id}/${s.id}`); if (e.key === "ArrowRight") go(`#/product/${nx.id}/${s.id}`); };
    return pg; };
