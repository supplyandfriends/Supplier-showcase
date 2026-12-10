  /* =================== Main home: stories, the mosaic, and three horizontal tellings of the supplier ===================
     Every line of text here comes from the supplier's own notes (notes(d)) or counts from the data. */
  const mhPh = (d, n = 6) => media(d).filter((m) => m.type !== "video").slice(0, n);
  const mhNote = (id, i = 0) => (notes(D[id]) || [])[i] || "";
  /* the supplier's story, in the order a buyer needs it */
  const ST = [
    { t: "Istanbul Tekstil", eb: "Who they are", lines: notes(D.office), pics: [cover(D.office), ...mhPh(D.office, 3).slice(1)], go: "#/office/office", gol: "The office" },
    { t: "What they make", eb: "Range", lines: notes(D.showroom), pics: [cover(D.showroom), ...pFilms.slice(0, 2).map((x) => ({ src: x.poster }))], go: "#/collection", gol: "See the product" },
    { t: "Materials", eb: "Sourcing", lines: notes(D.materials).slice(0, 3), pics: mhPh(D.materials, 3), go: "#/office/materials", gol: "Materials" },
    { t: "Sampling", eb: "Before bulk", lines: notes(D.sampling), pics: mhPh(D.sampling, 3), go: "#/production/sampling", gol: "Sampling" },
    { t: "Cutting", eb: "In-house", lines: notes(D.cutting), pics: mhPh(D.cutting, 3), go: "#/production/cutting", gol: "Cutting" },
    { t: "Sewing", eb: "The lines", lines: notes(D.sewing), pics: mhPh(D.sewing, 3), go: "#/production/sewing", gol: "Sewing" },
    { t: "Quality", eb: "Finishing", lines: notes(D.finishing), pics: mhPh(D.finishing, 3), go: "#/production/finishing", gol: "Finishing" },
    { t: "Packing & export", eb: "Out the door", lines: [...notes(D.packing), ...notes(D.prints)], pics: mhPh(D.packing, 3), go: "#/production/packing", gol: "Packing" },
    { t: "People", eb: `${PEOPLE.length} people`, lines: ["The team behind day-to-day production.", PEOPLE.slice(0, 5).map((p) => p.name.split(" ").pop()).join(", ") + " and more."], pics: PEOPLE.filter((p) => p.photo).slice(0, 3).map((p) => M[p.photo]), go: "#/people", gol: "Meet the people" }];
  const mhArrow = (h, l = "") => `<button type="button" class="mh-ar" data-go="${h}" aria-label="${esc(l || "Open")}">${ico("arrow")}</button>`;
  const mhCards = () => `<nav class="mh-cards">${MHS.map((x, i) => `<button type="button" class="mh-card" data-go="#/${x.k}"><span class="mh-card-m"><img src="${x.im.src}" alt="" loading="lazy"></span><small>${pad2(i + 1)}</small><b>${x.l}</b><em>${x.n}</em><i>${ico("arrow")}</i></button>`).join("")}</nav>`;

  /* one engine for the horizontal tellings: the page scrolls down, the story moves sideways under a sticky frame */
  function mhH(pg, root, onP) { const st = $(".mh-hst", root), tr = $(".mh-htr", root); let ex = 0, cur = 0, goal = 0;
    const size = () => { ex = Math.max(0, tr.scrollWidth - st.clientWidth); root.style.height = `${ex + st.clientHeight}px`; };
    size(); addEventListener("resize", size);
    const read = () => { const r = root.getBoundingClientRect(), top = pg.getBoundingClientRect().top; goal = Math.max(0, Math.min(1, (top - r.top) / Math.max(1, ex))); };
    pg.addEventListener("scroll", read, { passive: true }); read();
    const loop = () => { if (!pg.isConnected) return removeEventListener("resize", size); cur += (goal - cur) * .12; if (Math.abs(goal - cur) < .0004) cur = goal;
      tr.style.transform = `translate3d(${(-cur * ex).toFixed(1)}px,0,0)`; onP && onP(cur, ex, tr); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  const mhBar = (L) => `<div class="mh-hbar"><div class="mh-hbl"><b></b></div><ol>${L.map((c, i) => `<li data-i="${i}">${esc(c)}</li>`).join("")}</ol></div>`;
  const mhActive = (root, k) => $$("[data-i]", root).forEach((e) => e.classList.toggle("on", +e.dataset.i === k));

  MHL.push(
    ["stories", "Stories", "Four stories side by side, each playing through its pictures; the arrow takes you in", () => {
      const SS = [
        { k: "production", t: "Production", line: mhNote("sewing", 0), pics: [...mhPh(D.cutting, 2), ...mhPh(D.sewing, 3), ...mhPh(D.finishing, 1)] },
        { k: "people", t: "People", line: "The team behind day-to-day production.", pics: PEOPLE.filter((p) => p.photo).slice(0, 6).map((p) => M[p.photo]) },
        { k: "collection", t: "Product", line: mhNote("showroom", 0), pics: pFilms.slice(0, 6).map((x) => ({ src: x.poster })) },
        { k: "office", t: "Office & showroom", line: mhNote("office", 1), pics: [...mhPh(D.office, 2), ...mhPh(D.showroom, 2), ...mhPh(D.materials, 2)] }];
      return `<section class="mh-st"><header class="mh-st-h mh-in"><span class="mh-eb">Istanbul Tekstil</span><h1>Four stories</h1><p>${mhLine}</p></header>
        <div class="mh-st-r">${SS.map((s, i) => `<article class="mh-sc" style="--i:${i}"><div class="mh-sc-b">${s.pics.map((m) => "<i><b></b></i>").join("")}</div>
          <div class="mh-sc-m">${s.pics.map((m, j) => `<img src="${m.src}" alt="" loading="lazy" class="${j ? "" : "on"}">`).join("")}</div>
          <button type="button" class="mh-sc-z" data-sd="-1" aria-label="Previous picture"></button><button type="button" class="mh-sc-z nx" data-sd="1" aria-label="Next picture"></button>
          <div class="mh-sc-c"><small>Story ${pad2(i + 1)}</small><b>${s.t}</b><p>${esc(s.line)}</p></div>${mhArrow("#/" + s.k, s.t)}</article>`).join("")}</div></section>`; },
      (pg) => $$(".mh-sc", pg).forEach((c, ci) => { const I = $$(".mh-sc-m img", c), B = $$(".mh-sc-b b", c); let k = 0, t0 = performance.now() - ci * 900; const DUR = 3600;
        const to = (n) => { B[k].style.transform = n > k ? "scaleX(1)" : "scaleX(0)"; k = (n + I.length) % I.length; if (!k) B.forEach((b) => (b.style.transform = "scaleX(0)")); I.forEach((im, j) => im.classList.toggle("on", j === k)); B.forEach((b, j) => { if (j < k) b.style.transform = "scaleX(1)"; }); t0 = performance.now(); };
        c.addEventListener("click", (e) => { const z = e.target.closest("[data-sd]"); if (z) to(k + +z.dataset.sd); });
        const tick = (t) => { if (!pg.isConnected) return; if (!document.hidden) { const p = (t - t0) / DUR; if (p >= 1) to(k + 1); else B[k].style.transform = `scaleX(${Math.max(0, p)})`; } requestAnimationFrame(tick); }; requestAnimationFrame(tick); })],
    ["mosaic", "Mosaic", "A symmetric wall of pictures from every part; the name sits in the middle of the grid and the five ways in are cards along the bottom", () => { const T = mhTiles(9);
      return `<section class="mh-mz2">${T.map((m, i) => `<div class="mh-mt" style="--d:${i * 60}ms"><img src="${m.src}" alt="" loading="lazy" decoding="async"></div>`).join("")}
        <div class="mh-mz2-c"><span class="mh-eb">Supplier showcase</span><h1>Istanbul Tekstil</h1><p>${mhLine}</p></div>
        ${MHS.map((x, i) => `<button type="button" class="mh-mz2-e" data-go="#/${x.k}" style="--d:${400 + i * 70}ms"><img src="${x.im.src}" alt="" loading="lazy"><small>${pad2(i + 1)}</small><b>${x.l}</b><em>${x.n}</em><i>${ico("arrow")}</i></button>`).join("")}</section>`; },
      (pg) => { const T = $$(".mh-mt", pg), pool = mhTiles(60); let q = 9;
        const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if (document.hidden) return; const el = T[Math.floor(Math.random() * T.length)], m = pool[q++ % pool.length], im = document.createElement("img");
          im.src = m.src; im.alt = ""; im.className = "nx"; el.append(im); requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add("on"))); setTimeout(() => { [...el.children].slice(0, -1).forEach((c) => c.remove()); im.classList.remove("nx", "on"); }, 1300); }, 2000); }],
    ["journey", "Journey", "The supplier's story told sideways: the words stay put on the left while the pictures of each part slide past", () => `<section class="mh-hs mh-jy"><div class="mh-hst">
        <div class="mh-jy-t">${ST.map((c, i) => `<div class="mh-jy-c${i ? "" : " on"}" data-i="${i}"><small>${pad2(i + 1)} / ${pad2(ST.length)} · ${esc(c.eb)}</small><h2>${esc(c.t)}</h2>${c.lines.map((l) => `<p>${esc(l)}</p>`).join("")}<button type="button" class="mh-go2" data-go="${c.go}">${esc(c.gol)} ${ico("arrow")}</button></div>`).join("")}</div>
        <div class="mh-htr mh-jy-tr">${ST.map((c, i) => `<figure class="mh-jy-p n${c.pics.length}" data-p="${i}">${c.pics.map((m) => `<img src="${m.src}" alt="" loading="lazy" decoding="async">`).join("")}</figure>`).join("")}<div class="mh-jy-end">${mhCards()}</div></div>
        ${mhBar(ST.map((c) => c.t))}</div></section>`,
      (pg) => { const root = $(".mh-jy", pg), Pn = $$("[data-p]", root), bar = $(".mh-hbl b", root); let last = -1;
        mhH(pg, root, (p, ex, tr) => { bar.style.transform = `scaleX(${p})`; const x = p * ex + innerWidth * .62; let k = 0; Pn.forEach((e, i) => { if (e.offsetLeft <= x) k = i; }); if (k !== last) { last = k; mhActive(root, k); } }); }],
    ["garment", "From yarn to export", "One garment's way through the building, sideways: each step fills the screen, the steps stay pinned along the top", () => {
      const G = ST.slice(2, 8), last = { t: "Ready", eb: "Shipped", lines: [mhNote("packing", 0)] };
      return `<section class="mh-hs mh-gm"><div class="mh-hst">${mhBar([...G.map((c) => c.t), "Product"])}
        <div class="mh-htr mh-gm-tr"><article class="mh-gm-i"><span class="mh-eb">Istanbul Tekstil</span><h1>From yarn<br>to export.</h1><p>${esc(mhNote("office", 2))}</p><small>Scroll ${ico("arrow")}</small></article>
          ${G.map((c, i) => `<article class="mh-gm-p" data-p="${i}"><div class="mh-gm-m"><img src="${(c.pics[0] || {}).src}" alt="" loading="lazy" decoding="async"></div>${c.pics[1] ? `<img class="mh-gm-s" src="${c.pics[1].src}" alt="" loading="lazy">` : ""}
            <div class="mh-gm-c"><small>${pad2(i + 1)} · ${esc(c.eb)}</small><h2>${esc(c.t)}</h2>${c.lines.slice(0, 2).map((l) => `<p>${esc(l)}</p>`).join("")}<button type="button" class="mh-go2" data-go="${c.go}">${esc(c.gol)} ${ico("arrow")}</button></div></article>`).join("")}
          <article class="mh-gm-p mh-gm-f" data-p="${G.length}"><div class="mh-gm-g">${PRODUCTS.slice(0, 12).map((p) => `<img src="${p.thumb || p.src}" alt="" loading="lazy">`).join("")}</div><div class="mh-gm-c"><small>${pad2(G.length + 1)} · ${last.eb}</small><h2>The product</h2><p>${esc(last.lines[0])}</p><p>${PRODUCTS.length} styles · ${CATS.length} categories</p><button type="button" class="mh-go2" data-go="#/collection">See the product ${ico("arrow")}</button></div></article></div></div></section>`; },
      (pg) => { const root = $(".mh-gm", pg), Pn = $$("[data-p]", root), bar = $(".mh-hbl b", root); let last = -1;
        mhH(pg, root, (p, ex) => { bar.style.transform = `scaleX(${p})`; const vw = innerWidth; let k = 0;
          Pn.forEach((e, i) => { const x = e.offsetLeft - p * ex, m = $(".mh-gm-m img", e); if (x <= vw * .5) k = i; if (m) m.style.transform = `translate3d(${((x / vw) * -9).toFixed(2)}%,0,0) scale(1.18)`; });
          if (k !== last) { last = k; mhActive(root, k); } }); }],
    ["timeline", "Timeline", "1985 to today, sideways: large figures and pictures slide at different speeds over a slow band of words", () => {
      const F = window.FACTS, pics = [cover(D.sewing), cover(D.office), ...mhPh(D.sewing, 3).slice(1), cover(D.finishing), cover(D.packing), cover(D.cutting)];
      const words = ["Bağcılar", "Istanbul", "Cut & sew", "Knitwear", "Since 1985", "UK · Europe · US"];
      return `<section class="mh-hs mh-tl"><div class="mh-hst"><div class="mh-tl-w" aria-hidden="true">${[...words, ...words].map((w) => `<span>${esc(w)}</span>`).join("")}</div>
        <div class="mh-htr mh-tl-tr"><article class="mh-tl-i"><span class="mh-eb">Istanbul Tekstil</span><h1>1985<br>to today.</h1><p>${mhLine}</p></article>
          ${F.map((f, i) => `<article class="mh-tl-f" data-p="${i}"><figure><img src="${(pics[i] || pics[0]).src}" alt="" loading="lazy" decoding="async"></figure><div class="mh-tl-n"><b>${esc(f.v)}</b><span>${esc(f.l)}</span></div></article>`).join("")}
          <article class="mh-tl-e">${mhCards()}</article></div>
        <div class="mh-tl-x" aria-hidden="true"><b></b></div></div></section>`; },
      (pg) => { const root = $(".mh-tl", pg), W = $(".mh-tl-w", root), N = $$(".mh-tl-n", root), x = $(".mh-tl-x b", root);
        mhH(pg, root, (p, ex) => { W.style.transform = `translate3d(${(-p * ex * .35).toFixed(1)}px,0,0)`; x.style.transform = `scaleX(${p})`;
          N.forEach((n) => { const r = n.getBoundingClientRect(), c = (r.left + r.width / 2) / innerWidth - .5; n.style.transform = `translate3d(${(c * -80).toFixed(1)}px,0,0)`; n.style.opacity = Math.max(.15, 1 - Math.abs(c) * 1.4).toFixed(2); }); }); }]);
  { const keep = ["film", "stories", "mosaic", "journey", "garment", "timeline"]; const K = keep.map((k) => MHL.find((x) => x[0] === k)).filter(Boolean); MHL.length = 0; MHL.push(...K); }
