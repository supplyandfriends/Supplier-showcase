  /* =================== Explore: Film strip and Grow, and the six layouts kept =================== */
  VWL.push(
    ["strip", "Film strip", "Every film at full height in one long strip; scroll or drag sideways, the films in view play", (L) => `<div class="vw-fs vw-sr"><div class="vw-sr-r">${L.map((x, i) => vwT(x, i)).join("")}</div><div class="vw-sr-n"><span class="vw-k"></span><div class="vw-pg"><i></i></div></div></div>`, (pg, L) => {
      const r = $(".vw-sr-r", pg), n = $(".vw-sr-n .vw-k", pg), bar = $(".vw-sr-n .vw-pg i", pg); shelfDrag(r);
      r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); r.scrollLeft += e.deltaY; } }, { passive: false });
      const upd = () => { bar.style.transform = `scaleX(${r.scrollLeft / Math.max(1, r.scrollWidth - r.clientWidth)})`; const w = $(".vw-t", r)?.offsetWidth || 1; n.textContent = `${pad2(Math.min(L.length, Math.round(r.scrollLeft / w) + 1))} / ${pad2(L.length)}`; };
      r.addEventListener("scroll", upd, { passive: true }); upd();
      pg._keys2 = (e) => { const w = $(".vw-t", r)?.offsetWidth || 300; if (e.key === "ArrowRight") r.scrollBy({ left: w, behavior: "smooth" }); if (e.key === "ArrowLeft") r.scrollBy({ left: -w, behavior: "smooth" }); }; }],
    /* Grow: a dark, quiet stage. Each film waits as a small framed window over a faint grid, its number large behind it;
       scrolling opens the window until the film fills the whole screen, then its title comes up. */
    ["grow", "Grow", "Full screen: scroll and each film opens from a small window until it fills the screen", (L) => `<div class="vw-gr ${VWGM}"><div class="vw-gr-p" aria-hidden="true"><i></i></div>${L.map((x, i) => `<section class="vw-gr-s"><div class="vw-gr-st">
        <div class="vw-gr-f" data-vwo="${i}"><img src="${x.poster}" alt="" loading="lazy">${vwV(x)}</div>
        <span class="vw-gr-k" aria-hidden="true"></span>
        <div class="vw-gr-h"><span>${vwKind[x.k]}</span><span>${pad2(i + 1)} / ${pad2(L.length)}</span></div>
        <div class="vw-gr-c"><small class="vw-k">${esc(x.sub)}</small><b>${esc(x.t)}</b><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button></div></div></section>`).join("")}</div>`, (pg, L) => {
      const S = $$(".vw-gr-s", pg), bar = $(".vw-gr-p i", pg);
      const upd = () => { if (!pg.isConnected) return removeEventListener("scroll", upd, true); const vh = innerHeight;
        S.forEach((s) => { const r = s.getBoundingClientRect(); if (r.bottom < -40 || r.top > vh + 40) return; const st = s.firstElementChild.offsetHeight, p = Math.max(0, Math.min(1, -r.top / Math.max(1, (r.height - st) * .75))), e = 1 - Math.pow(1 - p, 3);
          s.style.setProperty("--g", e.toFixed(3)); });
        bar.style.transform = `scaleY(${Math.min(1, pg.scrollTop / Math.max(1, pg.scrollHeight - pg.clientHeight))})`; };
      addEventListener("scroll", upd, { capture: true, passive: true }); upd(); }]);
  /* Theatre in white, and four more ways for Grow to open each film, all dark: through a widening circle,
     a slit that opens top and bottom, a tilted card that lies flat as it grows, and blinds that widen */
  let VWGM = "";
  { const th = VWL.find((x) => x[0] === "theatre"), gr = VWL.find((x) => x[0] === "grow");
    VWL.push(["theatrel", "Theatre, light", "The theatre on a white stage", th[3], th[4]]);
    [["iris", "Grow · Iris", "Each film opens from a small circle until it fills the screen"], ["slit", "Grow · Slit", "Each film opens from a thin line across the screen, top and bottom"],
     ["tilt", "Grow · Tilt", "Each film lies back as a small tilted card, then rises flat to fill the screen"], ["blinds", "Grow · Blinds", "Each film comes through blinds that widen until they close up"]]
      .forEach(([m, n, d]) => VWL.push(["grow" + m, n, d, (L) => { VWGM = "gr-" + m; const h = gr[3](L); VWGM = ""; return h; }, gr[4]])); }
  /* the layouts kept, in this order */
  { const keep = ["wall", "columns", "feed", "theatre", "theatrel", "strip", "grow", "growiris", "growslit", "growtilt", "growblinds"]; const K = keep.map((k) => VWL.find((x) => x[0] === k)); VWL.length = 0; VWL.push(...K); }
