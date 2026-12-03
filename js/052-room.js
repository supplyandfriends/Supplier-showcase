  /* =================== Product home: Duo (default), Showroom, Room, Glass =================== */
  /* Room follows the reference: the welcome on the left, six cards in three staggered columns, the owner at the top
     right, and on the right a loop of the supplier's own photos and films that cut into each other with a soft fade.
     Every garment card takes its colour from the garment: the same photo sits behind it, blurred. */
  LAYOUTS.prodHome = [
    ["duo", "Duo", "Menswear and womenswear side by side, cloth moving behind"],
    ["showroom", "Showroom", "Three big photo doors, then rows to browse"],
    ["room", "Room", "Staggered cards, films on the right, the owner"],
    ["glass", "Glass", "Full-bleed garment cards with frosted labels"]];
  const firstOf = (l, n = 4) => { const seen = new Set(), out = []; for (const p of l) { if (!p || seen.has(orig(p))) continue; seen.add(orig(p)); out.push(p); if (out.length === n) break; } return out; };
  /* a garment with its own colour behind it: the same photo, blurred */
  const glow = (p, cls = "", lazy = true) => `<span class="gw ${cls}"><img class="gw-b" src="${p.thumb}" alt="" aria-hidden="true" ${lazy ? 'loading="lazy"' : ""}><img class="gw-f" src="${p.src}" alt="" ${lazy ? 'loading="lazy"' : ""}></span>`;
  const DOORS = () => [
    { t: "Menswear", s: `${setOf("men").list.length} styles`, go: "#/set/men", l: [PR.p14, PR.p10, PR.p19] },
    { t: "Womenswear", s: `${setOf("women").list.length} styles`, go: "#/set/women", l: [PR.p09, PR.p07, PR.p05] },
    { t: "Unisex", s: "Not tagged yet", pick: "unisex", l: [PR.p04, PR.p16, PR.p20] },
    { t: "Collection", s: `${EDITS.length} collections`, pick: "edit", l: EDITS.map((e) => PR[e.show[0]]) },
    { t: "Categories", s: `${CATS.length} categories`, pick: "cat", l: [PR.p06, PR.p12, PR.p18] },
    { t: "Lifestyle", s: "Not supplied yet", pick: "life", l: [PR.p08, PR.p03, PR.p15] }];
  const hcard = (d, i) => `<button type="button" class="hdc" ${d.go ? `data-go="${d.go}"` : `data-pick="${d.pick}"`} style="--i:${i}"><span class="hdc-p">${d.l.map((p, j) => `<span class="hdc-f" style="--j:${j};--n:${d.l.length}">${glow(p, "", j > 0)}</span>`).join("")}</span><span class="hdc-t"><b>${esc(d.t)}</b><small>${esc(d.s)}</small></span></button>`;
  /* the owner, from the supplied portrait and caption */
  const FLAG_TR = `<svg class="flag" viewBox="0 0 30 20" aria-label="Türkiye"><rect width="30" height="20" rx="2" fill="#e30a17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="m16.6 10 3.5-1.2-2.1 3V8.2l2.1 3z"/></svg>`;
  const owner = () => { const m = M["people-01"]; return m ? `<div class="own"><img src="${thumb(m)}" alt=""><span><b>Mahir Mike Ariti ${FLAG_TR}</b><small>Managing Partner</small></span></div>` : ""; };
  /* the loop on the right: the most colourful of the supplier's photos and the garments' own prints, cutting into each other with a fade */
  const crop = (id) => PR[id] && PR[id].crops && PR[id].crops.fabric ? { type: "image", src: PR[id].crops.fabric } : null;
  const HREEL = [M["prints-02"], crop("p09"), M["fabrics-05"], crop("p04"), M["showroom-02"], crop("p08"), M["fabrics-01"], crop("p13"), M["fabrics-04"], crop("p07"), M["showroom-08"], crop("p11")].filter(Boolean);
  const reel = (cls = "") => `<div class="reel ${cls}" aria-hidden="true"><div class="reel-l"></div><div class="reel-l"></div></div>`;
  function runReel(pg) { const el = $(".reel", pg); if (!el || !HREEL.length) return; const L = $$(".reel-l", el), RMm = matchMedia("(prefers-reduced-motion: reduce)").matches; let k = 0, a = 0;
    const show = () => { if (!pg.isConnected) return; const m = HREEL[k % HREEL.length], ly = L[a]; k++;
      ly.innerHTML = m.type === "video" ? `<video muted playsinline loop preload="auto" poster="${m.poster}" src="${m.src}"></video>` : `<img src="${m.src}" alt="">`;
      const go2 = () => { if (!pg.isConnected) return; L.forEach((x) => x.classList.toggle("on", x === ly)); const v = $("video", ly); if (v) { v.muted = true; v.play().catch(() => {}); }
        const o = L[1 - a]; setTimeout(() => { const ov = $("video", o); if (ov && !o.classList.contains("on")) ov.pause(); }, 1600); a = 1 - a; if (!RMm) setTimeout(show, 6500); };
      const md = $("img, video", ly); let done = false; const once = () => { if (!done) { done = true; go2(); } };
      if (m.type === "video") { md.addEventListener("loadeddata", once); } else { md.complete ? once() : md.addEventListener("load", once); } setTimeout(once, 2500); };
    show(); }
  const HSCH = {
    room: rc(6, 6, 18, 3, .9) + rc(6, 11, 12, 2, .5) + [0, 1, 2].map((c) => rc(6 + c * 11, 17 + [2, 4, 0][c], 9, 11) + rc(6 + c * 11, 30 + [2, 4, 0][c], 9, 11)).join("") + rc(40, 0, 24, 44, .3),
    showroom: rc(0, 0, 64, 14, .35) + rc(6, 5, 18, 3, .9) + [0, 1, 2].map((c) => rc(6 + c * 18, 11, 16, 12)).join("") + [0, 1, 2, 3].map((c) => rc(6 + c * 13.5, 27, 12, 6, .6) + rc(6 + c * 13.5, 36, 12, 6, .6)).join(""),
    duo: rc(6, 5, 22, 3, .9) + rc(6, 10, 16, 2, .5) + rc(46, 6, 12, 3, .5) + rc(6, 15, 25.5, 25, .35) + rc(32.5, 15, 25.5, 25, .35) + rc(12, 21, 13, 11) + rc(38.5, 21, 13, 11),
    glass: [0, 1, 2].map((c) => rc(6 + c * 12, 10, 11, 14) + rc(6 + c * 12, 26, 11, 14)).join("") + rc(42, 0, 22, 44, .3) };
  const hsch = (k) => `<svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${HSCH[k] || ""}</g></svg>`;
  const layBtn = `<button class="ib rm-lay" type="button" data-hsheet aria-label="Home layout" title="Layout">${ico("layout")}</button>`;
  const welcome = `<div class="hr-h"><h1>Welcome to Our<br>Digital Product Room</h1><p>Explore the intricate blend of textures, vibrant colours, and skilled craftsmanship.</p></div>`;
  const pickSheet = (kind) => {
    const row = (img, b, s, data) => `<button type="button" class="pk" ${data}><span class="pk-i">${img}</span><span><b>${esc(b)}</b><small>${esc(s)}</small></span>${ico("arrow")}</button>`;
    const note = (t) => `<p class="pk-n">${t}</p>`;
    const all = row(glow(PR.p12), "All styles", `${PRODUCTS.length} styles`, `data-go="#/set/all"`);
    const body = kind === "edit" ? EDITS.map((e) => row(glow(PR[e.show[0]]), e.label, `${setOf("edit-" + e.id).list.length} styles · ${e.note}`, `data-go="#/set/edit-${e.id}"`)).join("")
      : kind === "cat" ? CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c), g = l[0].group === "Mens" ? "men" : "women"; return row(glow(repOf(l, c)), c, `${g === "men" ? "Men" : "Women"} · ${l.length} styles`, `data-pcat="${g}|${esc(c)}"`); }).join("")
      : kind === "unisex" ? note("No style in the catalogue has been marked as unisex yet. Every style is recorded as either Men or Women.") + all
      : kind === "life" ? note("Lifestyle groups haven't been supplied yet. Until they are, the styles can be browsed by colour.") + TONES.map(([id, l]) => row(`<i class="tn tn-${id}"></i>`, l + " tones", `${PRODUCTS.filter((p) => toneOf(p) === id).length} styles · from each photo's main colour`, `data-ptone="${id}"`)).join("") + all : "";
    sheet({ title: ({ edit: "Collection", cat: "Categories", unisex: "Unisex", life: "Lifestyle" })[kind], body: `<div class="pks">${body}</div>`, onClick: (e) => {
      const c = e.target.closest("[data-pcat]"); if (c) { const [g, k] = c.dataset.pcat.split("|"); fOf(g).cat = k; go("#/set/" + g); }
      const t = e.target.closest("[data-ptone]"); if (t) { Object.assign(fOf("all"), { cat: null, tone: t.dataset.ptone }); go("#/set/all"); } } }); };

  /* Showroom: three big photo doors, then rows to browse; the same loop and owner at the top */
  const showroom = () => {
    const recent = (S.recent || []).map((id) => PR[id]).filter(Boolean).slice(0, 4);
    const rows = recent.length ? recent : firstOf(EDITS.flatMap((e) => e.show.map((i) => PR[i])), 4);
    const big = [["Menswear", "#/set/men", setOf("men").list.length, "showroom-01"], ["Womenswear", "#/set/women", setOf("women").list.length, "design-02"], ["Collections", "", EDITS.length, "showroom-02"]];
    const sq = (p) => `<button type="button" class="sr-sq" data-go="#/product/${p.id}/all" aria-label="${esc(p.name)}">${glow(p, "sr-g")}<small>${esc(p.name)}</small></button>`;
    const cats = CATS.map((c) => { const l = PRODUCTS.filter((p) => p.cat === c), g = l[0].group === "Mens" ? "men" : "women";
      return `<button type="button" class="sr-cat" data-pcat="${g}|${esc(c)}"><span class="sr-4">${firstOf(l, 4).map((p) => glow(p)).join("")}</span><b>${esc(c)}</b><small>${g === "men" ? "Men" : "Women"} · ${l.length} styles</small></button>`; }).join("");
    const col = (h, label, n, ids) => `<button type="button" class="sr-col" data-go="${h}"><span class="gw"><img class="gw-b" src="${PR[ids[1]].thumb}" alt="" loading="lazy">${ids.map((i, j) => `<img class="gw-f" src="${PR[i].src}" alt="" loading="lazy" style="--j:${j}">`).join("")}</span><b>${esc(label)}</b><small>${n} styles</small></button>`;
    const cols = EDITS.map((e) => col(`#/set/edit-${e.id}`, e.label, setOf("edit-" + e.id).list.length, e.show)).join("") + col("#/set/all", "All styles", PRODUCTS.length, ["p12", "p06", "p16"]);
    return page(`${reel("reel-top")}${layBtn}
      <div class="sr-in"><div class="hr-top">${welcome}${owner()}</div>
        <div class="sr-big">${big.map(([t, h, n, mid], i) => { const m = M[mid]; return `<button type="button" class="sr-b" ${h ? `data-go="${h}"` : 'data-pick="edit"'} style="--i:${i}">${m ? `<img src="${still(m)}" alt="" loading="${i ? "lazy" : "eager"}">` : ""}<span><b>${t}</b><small>${n}</small></span></button>`; }).join("")}</div>
        <section class="sr-s"><h2>${recent.length ? "Recently viewed" : "Featured"}</h2><div class="sr-row">${rows.map(sq).join("")}</div></section>
        <section class="sr-s"><h2>By Categories</h2><div class="sr-row sr-cats">${cats}</div></section>
        <section class="sr-s"><h2>By Collections</h2><div class="sr-row">${cols}</div></section>
      </div>`, "srm"); };

  /* Duo: a line of welcome, the owner on the right, and two tall panels, Menswear and Womenswear.
     Behind each garment a sheet of cloth drifts and a soft tint breathes; both are drawn once and only moved. */
  const DRAPE = (n) => `<svg class="du-dr" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><filter id="du-f${n}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${n ? ".0026 .011" : ".011 .0024"}" numOctaves="2" seed="${n ? 7 : 3}"/><feColorMatrix type="saturate" values="0"/><feDiffuseLighting surfaceScale="${n ? 26 : 22}" lighting-color="#fff" diffuseConstant="1.1"><feDistantLight azimuth="${n ? 235 : 300}" elevation="38"/></feDiffuseLighting></filter><rect width="600" height="700" filter="url(#du-f${n})"/></svg>`;
  const duo = () => {
    const own = M["people-01"] ? `<div class="du-own"><img src="${thumb(M["people-01"])}" alt=""><b>Mike Ariti</b>${FLAG_TR}<small>Owner &amp; General Manager</small></div>` : "";
    const doors = [["Menswear", "men", PR.p11], ["Womenswear", "women", PR.p01]];
    return page(`${layBtn}<div class="du-in"><div class="du-top"><h1>Explore the intricate blend of textures, <br>vibrant colours, and skilled craftsmanship.</h1>${own}</div>
      <div class="du-g">${doors.map(([t, g, p], i) => `<button type="button" class="du-p" data-go="#/set/${g}" style="--i:${i}" aria-label="${t}, ${setOf(g).list.length} styles"><span class="du-bg" aria-hidden="true"><i class="du-t"></i>${DRAPE(i)}</span><img class="du-im" src="${p.src}" alt="" loading="eager"><b>${t}</b></button>`).join("")}</div>${duoCats()}${duoCols()}</div>`, "du"); };

  P.collection = () => {
    const v = curLayout("prodHome");
    const pg = v === "duo" ? duo() : v === "showroom" ? showroom()
      : page(`${reel()}${layBtn}<div class="hr-in"><div class="hr-top">${welcome}${owner()}</div><div class="hr-d">${[0, 1, 2].map((c) => `<div class="hr-c hr-c${c}">${[c, c + 3].map((i) => hcard(DOORS()[i], i)).join("")}</div>`).join("")}</div></div>`, `hr hr-${v}`);
    if (v !== "duo") requestAnimationFrame(() => runReel(pg)); else requestAnimationFrame(() => duoWire(pg));
    pg.addEventListener("click", (e) => {
      const c = e.target.closest("[data-pcat]"); if (c) { const [g, k] = c.dataset.pcat.split("|"); Object.assign(fOf(g), { cat: k, tone: null, look: null }); return go("#/set/" + g); }
      const pk = e.target.closest("[data-pick]"); if (pk) return pickSheet(pk.dataset.pick);
      if (!e.target.closest("[data-hsheet]")) return;
      sheet({ title: "Home layout", body: `<div class="los">${LAYOUTS.prodHome.map(([k, n, d]) => `<button type="button" class="lo${k === v ? " on" : ""}" data-hl="${k}" aria-pressed="${k === v}">${hsch(k)}<b>${esc(n)}</b><small>${esc(d)}</small></button>`).join("")}</div>`,
        onClick: (ev) => { const o = ev.target.closest("[data-hl]"); if (!o || o.dataset.hl === v) return; S.L.prodHome = o.dataset.hl; save(); closeSheet(true); route(); const nb = $("[data-hsheet]", cur); if (nb) nb.click(); } }); });
    return pg; };
