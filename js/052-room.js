  /* =================== Product home: Duo (the only layout) =================== */
  LAYOUTS.prodHome = [["duo", "Duo", "Menswear and womenswear side by side, then categories and collections"]];
  const FLAG_TR = `<svg class="flag" viewBox="0 0 30 20" aria-label="Türkiye"><rect width="30" height="20" rx="2" fill="#e30a17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="m16.6 10 3.5-1.2-2.1 3V8.2l2.1 3z"/></svg>`;
  /* Duo: the top (five layouts, see 0526-hero), then categories and collections */
  const duo = () => page(`<div class="du-in">${heroHtml(heroV())}${duoCats()}${duoCols()}</div>`, "du");

  P.collection = () => {
    const pg = duo();
    requestAnimationFrame(() => duoWire(pg));
    pg.addEventListener("click", (e) => {
      const c = e.target.closest("[data-pcat]"); if (c) { const [g, k] = c.dataset.pcat.split("|"); Object.assign(fOf(g), { cat: k, tone: null, look: null }); return go("#/set/" + g); } });
    return pg; };
