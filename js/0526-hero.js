  /* =================== Duo home, the top: five calm ways in to Menswear and Womenswear ===================
     No panels, no borders, no busy rows. Four of them centre the line of welcome with the owner under it.
     Every garment or name opens that side's product list. */
  const HERO = [
    ["floor", "Floor", "Three garments a side standing on a glossy floor"],
    ["cards", "Cards", "Title centred, owner below; a soft card for each side"],
    ["pair", "Pair", "Title centred, owner below; one garment each side, quietly changing"],
    ["words", "Words", "Two big words; the garment shows beside the one you point at"],
    ["stage", "Stage", "One stage, two tabs; point at a side to see its garments"],
    ["cluster", "Cluster", "Title left, owner right; a loose cluster of garments for each side"]];
  const heroV = () => HERO.some((x) => x[0] === S.L.duHero) ? S.L.duHero : "floor";
  const heroSides = () => [["Menswear", "men", PICK.manLead], ["Womenswear", "women", PICK.womanLead]].map(([t, g, lead]) => {
    const L = setOf(g).list.filter((p) => !p.rep), ps = [PR[lead]]; const cats = [...new Set(L.map((p) => p.cat))];
    cats.forEach((c) => { const p = L.find((q) => q.cat === c && !ps.includes(q)); if (p && ps.length < 3) ps.push(p); });
    L.forEach((p) => { if (ps.length < 3 && !ps.includes(p)) ps.push(p); });
    return { t, g, n: setOf(g).list.length, ps }; });
  const heroOwn = () => M[PP.mike.photo] ? `<div class="du-own"><img src="${thumb(M[PP.mike.photo])}" alt=""><span><b>Mike Ariti ${FLAG_TR}</b><small>Owner &amp; General Manager</small></span></div>` : "";
  const HTITLE = `Explore the intricate blend of textures, <br>vibrant colours, and skilled craftsmanship.`;
  const hImg = (p, j = 0, eager = false) => `<img src="${p.src}" alt="" style="--j:${j}" loading="${eager ? "eager" : "lazy"}">`;
  const HV = {
    pair: (G) => `<div class="dh-pair">${G.map((x) => `<button type="button" class="dh-pp" data-go="#/set/${x.g}" aria-label="${x.t}, ${x.n} styles"><span class="dh-fade">${x.ps.map((p, j) => hImg(p, j, !j)).join("")}</span><b>${x.t}</b><small>${x.n} styles</small></button>`).join("")}</div>`,
    words: (G) => `<div class="dh-words">${G.map((x, i) => `<button type="button" class="dh-w" data-go="#/set/${x.g}" style="--i:${i}"><span class="dh-wi" aria-hidden="true">${hImg(x.ps[0], 0, true)}</span><b>${x.t}</b><small>${x.n} styles</small></button>`).join("")}</div>`,
    floor: (G) => `<div class="dh-floor">${G.map((x) => `<button type="button" class="dh-fl" data-go="#/set/${x.g}" aria-label="${x.t}, ${x.n} styles"><span class="dh-fr">${[x.ps[1], x.ps[0], x.ps[2]].filter(Boolean).map((p, j) => hImg(p, j, true)).join("")}</span><b>${x.t}</b><small>${x.n} styles</small></button>`).join("")}</div>`,
    stage: (G) => `<div class="dh-stage"><nav class="dh-tabs">${G.map((x, i) => `<button type="button" class="dh-tab${i ? "" : " on"}" data-go="#/set/${x.g}" data-st="${i}">${x.t}<small>${x.n} styles</small></button>`).join("")}</nav>
      <div class="dh-st">${G.map((x, i) => `<button type="button" class="dh-set${i ? "" : " on"}" data-go="#/set/${x.g}" data-ss="${i}" aria-label="${x.t}" ${i ? 'tabindex="-1"' : ""}>${[x.ps[1], x.ps[0], x.ps[2]].filter(Boolean).map((p, j) => hImg(p, j, true)).join("")}</button>`).join("")}</div></div>`,
    cards: (G) => `<div class="dh-cards">${G.map((x, i) => `<button type="button" class="dh-cd" data-go="#/set/${x.g}" style="--i:${i}" aria-label="${x.t}, ${x.n} styles"><span class="dh-ct">${[x.ps[1], x.ps[0], x.ps[2]].filter(Boolean).map((p, j) => hImg(p, j, true)).join("")}</span><span class="dh-cc"><b>${x.t}</b><small>${x.n} styles ${ico("arrow")}</small></span></button>`).join("")}</div>`,
    cluster: (G) => `<div class="dh-cl">${G.map((x) => `<button type="button" class="dh-c" data-go="#/set/${x.g}" aria-label="${x.t}, ${x.n} styles"><span class="dh-cs">${x.ps.map((p, j) => hImg(p, j, true)).join("")}</span><span class="dh-cc"><b>${x.t}</b><small>${x.n} styles ${ico("arrow")}</small></span></button>`).join("")}</div>` };
  const HSK = {
    pair: rc(16, 3, 32, 3, .9) + rc(26, 8, 12, 2, .5) + tee(10, 16, 1.4) + tee(38, 16, 1.4) + rc(12, 38, 14, 2, .6) + rc(39, 38, 14, 2, .6),
    words: rc(16, 3, 32, 3, .9) + rc(26, 8, 12, 2, .5) + rc(10, 17, 34, 7, .85) + rc(10, 29, 40, 7, .85) + tee(48, 15, .8, .5),
    floor: rc(16, 3, 32, 3, .9) + rc(26, 8, 12, 2, .5) + [0, 1, 2].map((k) => tee(3 + k * 8, 18, .8) + tee(35 + k * 8, 18, .8)).join("") + rc(2, 33, 60, .8, .3),
    stage: rc(16, 3, 32, 3, .9) + rc(26, 8, 12, 2, .5) + rc(18, 14, 12, 2.4, .9) + rc(34, 14, 12, 2.4, .4) + tee(16, 22, .9, .45) + tee(25, 19, 1.3) + tee(38, 22, .9, .45),
    cards: rc(16, 3, 32, 3, .9) + rc(26, 8, 12, 2, .5) + rc(6, 14, 25, 26, .25) + rc(33, 14, 25, 26, .25) + tee(12, 20, 1) + tee(39, 20, 1),
    cluster: rc(4, 4, 26, 3, .9) + rc(4, 9, 18, 2, .5) + rc(48, 5, 12, 3, .5) + tee(6, 18, 1.1) + tee(16, 24, .8, .5) + tee(36, 18, 1.1) + tee(46, 24, .8, .5) };
  const heroHtml = (v) => { const G = heroSides(), centred = v !== "cluster";
    return `<div class="dh dhv-${v}" data-dh="${v}"><button class="ib dh-lay" type="button" data-hero aria-label="Top layout" title="Layout">${ico("layout")}</button>
      ${centred ? `<div class="dh-head"><h1>${HTITLE}</h1>${heroOwn()}</div>` : `<div class="du-top"><h1>${HTITLE}</h1>${heroOwn()}</div>`}${HV[v](G)}</div>`; };
  function wireHero(pg) {
    const st = $(".dh-stage", pg); if (st) { const set = (i) => { $$(".dh-tab", st).forEach((b) => b.classList.toggle("on", b.dataset.st === i)); $$(".dh-set", st).forEach((b) => { const on = b.dataset.ss === i; b.classList.toggle("on", on); b.tabIndex = on ? 0 : -1; }); };
      st.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-st]"); if (b) set(b.dataset.st); }); st.addEventListener("focusin", (e) => { const b = e.target.closest("[data-st]"); if (b) set(b.dataset.st); }); } }
  function heroSheet(pg) {
    sheet({ title: "Top layout", foot: `<button class="btn" type="button" data-hl="stories">Switch to the Stories home</button>`, body: `<div class="los">${HERO.map(([k, nm, d]) => `<button type="button" class="lo${k === heroV() ? " on" : ""}" data-hv="${k}" aria-pressed="${k === heroV()}"><svg viewBox="0 0 64 44" aria-hidden="true"><g fill="currentColor">${HSK[k]}</g></svg><b>${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div>`,
      onClick: (ev, sw) => { if (ev.target.closest("[data-hl]")) { S.L.prodHome = "stories"; save(); closeSheet(); route(); return; } const o = ev.target.closest("[data-hv]"); if (!o) return; S.L.duHero = o.dataset.hv; save();
        $$("[data-hv]", sw).forEach((b) => { b.classList.toggle("on", b === o); b.setAttribute("aria-pressed", String(b === o)); });
        const old = $(".dh", pg), t = document.createElement("div"); t.innerHTML = heroHtml(heroV()); old.replaceWith(t.firstElementChild); wireHero(pg); pg.scrollTo({ top: 0, behavior: "smooth" }); } }); }
