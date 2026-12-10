  /* =================== Main home: Scenes, smoother ===================
     Each part fills the screen and settles into place as you scroll. The picture behind cross-fades with the
     scroll itself, not after it, and eases back from a slight zoom; the words drift a little slower than the page;
     dots on the right say where you are and take you to any part. */
  { const at = MHL.findIndex((x) => x[0] === "scenes"), LY = [{ s: MHS[0], eb: "Istanbul Tekstil" }, ...GD];
    const html = () => `<div class="gd gd-sc gd-sc2"><div class="gd-sc-bg">${LY.map((c, i) => `<div class="gd-sc-l" data-i="${i}">${gdMedia(c, false)}</div>`).join("")}</div>
      <nav class="sc2-dots" aria-label="Parts">${LY.map((c, i) => `<button type="button" data-sci="${i}" aria-label="${esc(c.eb)}"><i></i><span>${esc(i ? c.eb : "Start")}</span></button>`).join("")}</nav>
      <section class="sc2-s">${gdHero("dark").replace(/^<section class="gd-hero dark">|<\/section>$/g, "").replace('class="gd-hero-t mh-in"', 'class="gd-hero-t sc2-t"')}</section>
      ${GD.map((c, i) => `<section class="sc2-s">${gdTxt(c, i, "sc2-t")}</section>`).join("")}<div class="sc2-o">${gdOut()}</div></div>`;
    const wire = (pg) => { const L = $$(".gd-sc-l", pg), T = $$(".sc2-t", pg), D = $$(".sc2-dots button", pg), S2 = $$(".sc2-s", pg); let cur = -1, raf = 0;
      const upd = () => { raf = 0; const vh = pg.clientHeight || innerHeight, p = pg.scrollTop / vh;
        L.forEach((l, i) => { const d = Math.abs(p - i), o = Math.max(0, Math.min(1, 1 - d)); l.style.opacity = o.toFixed(3); l.style.transform = `scale(${(1 + Math.min(1, d) * .08).toFixed(4)})`; });
        T.forEach((t, i) => { const d = p - i; t.style.opacity = Math.max(0, 1 - Math.abs(d) * 1.7).toFixed(3); t.style.transform = `translate3d(0, ${(d * vh * .35).toFixed(1)}px, 0)`; });
        const k = Math.max(0, Math.min(L.length - 1, Math.round(p))); if (k !== cur) { cur = k; L.forEach((l, i) => mhPlay(l, i === k)); D.forEach((b, i) => b.classList.toggle("on", i === k)); } };
      pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd();
      D.forEach((b) => b.addEventListener("click", () => { const s = S2[+b.dataset.sci]; if (s) pg.scrollTo({ top: s.offsetTop, behavior: "smooth" }); })); };
    MHL[at] = ["scenes", "Scenes", "Full screen: each part settles into place; the picture behind changes as you scroll and the words drift over it", html, wire]; }
  { const keep = ["film", "scenes", "mosaic", "landing"]; const K = keep.map((k) => MHL.find((x) => x[0] === k)).filter(Boolean); MHL.length = 0; MHL.push(...K); }
