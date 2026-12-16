  /* =================== Main home: the owner, top right; and four landing pages ===================
     Each landing page opens full screen, then runs as a page you browse: a bento of every part, a wall of films,
     the way a garment goes through the building, the people, the product. Text and figures come from the
     supplier's notes and the data. */
  const LPW = () => vwAll().all.slice(0, 12);
  const lpOwner = () => { const p = PP.mike; if (!p) return ""; return `<button type="button" class="mh-own" data-dtp="mike" aria-label="Mike Ariti, Owner and General Manager">${face(p, "mh-own-f")}<span><b>Mike Ariti ${FLAG_TR}</b><small>Owner &amp; General Manager</small></span></button>`; };
  const lpH = (eb, h, go, gol) => `<header class="lp-h mh-rv"><div><span class="gd-eb">${eb}</span><h2>${h}</h2></div>${go ? `<button type="button" class="lp-va" data-go="${go}">${gol} ${ico("arrow")}</button>` : ""}</header>`;
  const lpTile = (cls, go, media, eb, t, s) => `<button type="button" class="lp-bt ${cls} mh-rv" data-go="${go}">${media}<span class="lp-bt-c"><small>${eb}</small><b>${t}</b>${s ? `<em>${s}</em>` : ""}</span><i class="lp-ar">${ico("arrow")}</i></button>`;
  const lpImg = (src) => src ? `<img src="${src}" alt="" loading="lazy" decoding="async">` : "";
  const lpVid = (f, poster) => f ? `<video muted loop playsinline preload="none" poster="${f.poster || poster}" data-src="${f.src}" data-lpv></video>` : lpImg(poster);

  /* the sections */
  const lpBento = () => { const m = (k) => MHS.find((x) => x.k === k), F = window.FACTS || [];
    return `<section class="lp-sec">${lpH("Everything in one place", "Find your way around.")}<div class="lp-bento">
      ${lpTile("b-a", "#/production", lpVid(m("production").f, m("production").im.src), "01 · Production", "Production", m("production").n)}
      ${lpTile("b-b", "#/office", lpImg(m("office").im.src), "02 · Office & showroom", OFFICE.short, m("office").n)}
      ${lpTile("b-c", "#/people", lpImg(PP.mike && PP.mike.photo ? M[PP.mike.photo].src : m("people").im.src), "03 · People", "People", m("people").n)}
      ${lpTile("b-d lp-gar", "#/collection", `<span class="lp-gg">${PRODUCTS.filter((p) => p.src).slice(0, 3).map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join("")}</span>`, "04 · Product", "Product", m("collection").n)}
      ${lpTile("b-e", "#/explore", lpVid(m("explore").f, m("explore").im.src), "05 · Explore", "Explore", m("explore").n)}
      ${F.slice(0, 2).map((f, i) => `<div class="lp-fact b-f${i} mh-rv"><b>${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("")}</div></section>`; };
  const lpWall = (dark = true) => `<section class="lp-sec lp-wallsec${dark ? " dk" : ""}">${lpH("Films", "Watch it being made.", "#/explore", `All ${vwAll().all.length} films`)}<div class="lp-wall">${LPW().map((x, i) => vwT(x, i)).join("")}</div></section>`;
  const lpProc = () => { const ids = ["sampling", "fabricstore", "cutting", "sewing", "finishing", "packing"];
    return `<section class="lp-sec">${lpH("Under one roof", "From sample to export.", "#/production", "Go to production")}<ol class="lp-proc">${ids.map((id, i) => `<li class="mh-rv" style="--rd:${i * 80}ms"><button type="button" data-go="#/production/${id}"><span class="lp-pm">${lpImg((cover(D[id]) || {}).src)}</span><small>${pad2(i + 1)}</small><b>${esc(D[id].label)}</b><p>${esc(mhNote(id, 0))}</p></button></li>`).join("")}</ol></section>`; };
  const lpPeople = () => `<section class="lp-sec">${lpH("The team", "Meet the people.", "#/people", `All ${PEOPLE.length} people`)}<div class="lp-pp">${PEOPLE.filter((p) => p.photo).slice(0, 10).map((p, i) => `<button type="button" class="lp-pi mh-rv" data-dtp="${p.id}" style="--rd:${(i % 5) * 60}ms">${face(p, "lp-pf")}<b>${esc(p.name.split(" ")[0])}</b><small>${esc(p.role)}</small></button>`).join("")}</div></section>`;
  /* the people: just the owner */
  const lpOwnerSec = () => { const p = PP.mike; if (!p) return ""; return `<section class="lp-sec lp-split lp-ow"><div class="lp-split-m mh-rv">${face(p, "lp-ow-f")}</div><div class="lp-split-t mh-rv"><span class="gd-eb">The owner</span><h2>Mike Ariti ${FLAG_TR}</h2><p>Owner &amp; General Manager, Istanbul Tekstil.</p><p>${esc(mhLine.replace(/&amp;/g, "&"))}</p>
      <div class="lp-ctas"><button type="button" class="gd-cta" data-dtp="mike">Open his profile <i>${ico("arrow")}</i></button><button type="button" class="lp-ghost lp-ghost-l" data-go="#/people">Meet the team</button></div></div></section>`; };
  const lpProduct = () => { const L = PRODUCTS.filter((p) => p.src).slice(0, 14);
    return `<section class="lp-sec">${lpH("The range", "See the product.", "#/collection", `All ${PRODUCTS.length} styles`)}<div class="lp-shelf" data-noscroll-x>${L.map((p) => `<button type="button" data-go="#/product/${p.id}/${p.group === "Mens" ? "men" : "women"}" style="--c:${p.color || "#eee"}"><span><img src="${p.src}" alt="" loading="lazy"></span><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></button>`).join("")}</div></section>`; };
  const lpFacts = () => { const F = window.FACTS || []; return `<section class="lp-sec lp-facts">${F.slice(0, 4).map((f, i) => `<div class="mh-rv" style="--rd:${i * 80}ms"><b>${esc(f.v)}</b><small>${esc(f.l)}</small></div>`).join("")}</section>`; };
  const lpOffice = () => `<section class="lp-sec lp-split"><div class="lp-split-m mh-rv">${lpImg((cover(D.showroom) || {}).src)}</div><div class="lp-split-t mh-rv"><span class="gd-eb">Office & showroom</span><h2>Visit the office and the showroom.</h2>${[mhNote("office", 0), mhNote("office", 1), mhNote("showroom", 0)].filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join("")}<button type="button" class="gd-cta" data-go="#/office">Go to the office & showroom <i>${ico("arrow")}</i></button></div></section>`;
  const lpEnd = () => `<section class="lp-sec lp-end">${lpH("Where to next", "Start browsing.")}${mhCards()}</section>`;

  /* the openings */
  const lpCTA = () => `<div class="lp-ctas"><button type="button" class="gd-cta" data-go="#/collection">See the product <i>${ico("arrow")}</i></button><button type="button" class="lp-ghost" data-go="#/production">Go to production</button></div>`;
  const LPHERO = {
    film: () => `<section class="lp-hero lp-hf"><div class="lp-hbg">${mhBg(MHS[0])}</div><div class="lp-ht mh-in"><span class="gd-eb">Istanbul Tekstil · since 1985</span><h1>Garments made under one roof, in Istanbul.</h1><p>${mhLine}</p>${lpCTA()}</div></section>`,
    split: () => `<section class="lp-hero lp-hs"><div class="lp-ht mh-in"><span class="gd-eb">Istanbul Tekstil · since 1985</span><h1>Cut &amp; sew knitwear, from yarn to export.</h1><p>${mhLine}</p>${lpCTA()}</div>
      <div class="lp-hs-g">${mhTiles(4).map((m, i) => `<span style="--d:${i * 90}ms">${lpImg(m.src)}</span>`).join("")}</div></section>`,
    slides: () => `<section class="lp-hero lp-hl" data-lpsl><div class="lp-hbg">${mhTiles(5).map((m, i) => `<span class="${i ? "" : "on"}">${lpImg(m.src)}</span>`).join("")}</div><div class="lp-ht lp-c mh-in"><span class="gd-eb">Supplier showcase</span><h1>Istanbul Tekstil</h1><p>${mhLine}</p>${lpCTA()}</div></section>`,
    wall: () => `<section class="lp-hero lp-hw"><div class="lp-hw-g">${LPW().slice(0, 8).map((x, i) => vwT(x, i, { cap: false })).join("")}</div><div class="lp-ht lp-c mh-in"><span class="gd-eb">Istanbul Tekstil · since 1985</span><h1>See it made.</h1><p>${mhLine}</p>${lpCTA()}</div></section>` };

  const lpPage = (hero, secs) => () => `<div class="lp">${LPHERO[hero]()}${secs.map((f) => f()).join("")}${lpEnd()}</div>`;
  function lpWire(pg) {
    /* films play while in view */
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.closest(".vw-t")?.classList.add("on")).catch(() => {}); } else if (v.src) v.pause(); }), { threshold: .3 });
    $$("video[data-lpv], video[data-vwa]", pg).forEach((v) => io.observe(v));
    /* a film tile opens full screen */
    pg.addEventListener("click", (e) => { const t = e.target.closest(".lp .vw-t"); if (t) vwOpen(LPW(), +t.dataset.i); });
    $$(".lp-shelf", pg).forEach((r) => { shelfDrag(r); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { const a = r.scrollLeft; r.scrollBy({ left: e.deltaY }); if (r.scrollLeft !== a) e.preventDefault(); } }, { passive: false }); });
    $$("[data-lpsl]", pg).forEach((h) => { const L = $$(".lp-hbg > span", h); let k = 0; const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); L[k].classList.remove("on"); k = (k + 1) % L.length; L[k].classList.add("on"); }, 4500); }); }

  MHL.push(
    ["landing", "Landing", "Full-screen film, then a bento of every part, a wall of films, sample to export, the people and the product", lpPage("film", [lpBento, lpWall, lpProc, lpOwnerSec, lpProduct]), lpWire],
    ["magazine", "Magazine", "Words and four pictures side by side, then the figures, the bento, the product, the films and the office", lpPage("split", [lpFacts, lpBento, lpProduct, lpWall, lpOffice]), lpWire],
    ["showcase", "Showcase", "Full-screen pictures taking turns, then the films first, sample to export, the bento and the people", lpPage("slides", [lpWall, lpProc, lpBento, lpPeople]), lpWire],
    ["gallery", "Gallery", "Opens on a full wall of films, then the bento, the product, the people and the office", lpPage("wall", [lpBento, lpProduct, lpPeople, lpOffice, lpFacts]), lpWire]);
  { const keep = ["film", "scenes", "mosaic", "landing", "magazine", "showcase", "gallery"]; const K = keep.map((k) => MHL.find((x) => x[0] === k)).filter(Boolean); MHL.length = 0; MHL.push(...K); }

  /* the owner sits top right on every main home */
  { const ph = P.home; P.home = () => { const pg = ph(); pg.insertAdjacentHTML("beforeend", lpOwner()); return pg; }; }
