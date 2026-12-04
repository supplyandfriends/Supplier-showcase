  /* =================== Product home: background shapes, a variant of every layout ===================
     A switch in the layout bar lays a few large, quiet shapes behind whichever layout is showing.
     The shapes take their tint from the garments, sit well apart (one every screen or so, alternating
     sides) and drift a little slower than the page as you scroll. Nothing turns or spins. */
  const SHAPES = ["circle", "arch", "pill", "square", "half", "drop"];
  const shapesOn = () => !!S.L.shapes;
  let bgAC = null;
  function bgShapes(pg) {
    if (bgAC) { bgAC.abort(); bgAC = null; }
    $$(".bgs", pg).forEach((x) => x.remove()); pg.classList.remove("has-bgs");
    if (!shapesOn() || !pg.isConnected) return;
    bgAC = new AbortController(); const sig = bgAC.signal;
    const box = document.createElement("div"); box.className = "bgs"; box.setAttribute("aria-hidden", "true");
    pg.prepend(box); pg.classList.add("has-bgs");
    const cols = [...new Set([...pick(PICK.feat), ...PRODUCTS.slice(0, 24)].map((p) => p.color).filter(Boolean))];
    let seed = [...curHome()].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    let built = 0;
    const lay = () => { box.style.height = "0px"; const H = pg.scrollHeight, vh = pg.clientHeight || innerHeight; box.style.height = H + "px";
      const want = Math.max(2, Math.round(H / (vh * 1.15)));
      for (let i = built; i < want; i++) {
        const s = document.createElement("i"), kind = SHAPES[(i + Math.floor(rnd() * 3)) % SHAPES.length], left = i % 2 === 0;
        const size = 26 + rnd() * 16; /* vw */
        s.className = "bgs-s bgs-" + kind;
        s.style.cssText = `--c:${cols[(i * 5 + Math.floor(rnd() * 4)) % Math.max(1, cols.length)] || "#888"};--w:${size.toFixed(1)}vw;--d:${(.04 + rnd() * .06).toFixed(3)};`
          + `top:${(i * 1.15 + .25 + rnd() * .35) * vh}px;${left ? "left" : "right"}:${(-size * (.12 + rnd() * .2)).toFixed(1)}vw`;
        box.append(s); }
      built = Math.max(built, want); };
    lay();
    const content = $(".lk-in", pg) || pg.children[1];
    if (content) { const ro = new ResizeObserver(() => lay()); ro.observe(content); sig.addEventListener("abort", () => ro.disconnect()); }
    if (!SRM) { let raf = 0; const run = () => { raf = 0; box.style.setProperty("--y", pg.scrollTop.toFixed(0)); };
      pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true, signal: sig }); run(); }
    new MutationObserver((_, mo) => { if (!pg.isConnected) { mo.disconnect(); if (bgAC) bgAC.abort(); } }).observe($("#main"), { childList: true }); }

  const shPrev = P.collection;
  P.collection = (r) => { const pg = shPrev(r); requestAnimationFrame(() => requestAnimationFrame(() => bgShapes(pg))); return pg; };
