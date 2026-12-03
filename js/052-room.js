  /* =================== Product home: Duo (the only layout) =================== */
  LAYOUTS.prodHome = [["duo", "Duo", "Menswear and womenswear side by side, then categories and collections"]];
  const FLAG_TR = `<svg class="flag" viewBox="0 0 30 20" aria-label="Türkiye"><rect width="30" height="20" rx="2" fill="#e30a17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="m16.6 10 3.5-1.2-2.1 3V8.2l2.1 3z"/></svg>`;
  /* Duo: a line of welcome, the owner on the right, and two tall panels, Menswear and Womenswear.
     Behind each garment a sheet of cloth drifts and a soft tint breathes; both are drawn once and only moved. */
  const DRAPE = (n) => `<svg class="du-dr" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><filter id="du-f${n}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${n ? ".0026 .011" : ".011 .0024"}" numOctaves="2" seed="${n ? 7 : 3}"/><feColorMatrix type="saturate" values="0"/><feDiffuseLighting surfaceScale="${n ? 26 : 22}" lighting-color="#fff" diffuseConstant="1.1"><feDistantLight azimuth="${n ? 235 : 300}" elevation="38"/></feDiffuseLighting></filter><rect width="600" height="700" filter="url(#du-f${n})"/></svg>`;
  const duo = () => {
    const own = M["people-01"] ? `<div class="du-own"><img src="${thumb(M["people-01"])}" alt=""><span><b>Mike Ariti ${FLAG_TR}</b><small>Owner &amp; General Manager</small></span></div>` : "";
    const doors = [["Menswear", "men", PR.p11], ["Womenswear", "women", PR.p01]];
    return page(`<div class="du-in"><div class="du-top"><h1>Explore the intricate blend of textures, <br>vibrant colours, and skilled craftsmanship.</h1>${own}</div>
      <div class="du-g">${doors.map(([t, g, p], i) => `<button type="button" class="du-p" data-go="#/set/${g}" style="--i:${i}" aria-label="${t}, ${setOf(g).list.length} styles"><span class="du-bg" aria-hidden="true"><i class="du-t"></i>${DRAPE(i)}</span>${duRow(g, p)}<b>${t}</b></button>`).join("")}</div>${duoCats()}${duoCols()}</div>`, "du"); };

  P.collection = () => {
    const pg = duo();
    requestAnimationFrame(() => duoWire(pg));
    pg.addEventListener("click", (e) => {
      const c = e.target.closest("[data-pcat]"); if (c) { const [g, k] = c.dataset.pcat.split("|"); Object.assign(fOf(g), { cat: k, tone: null, look: null }); return go("#/set/" + g); } });
    return pg; };
