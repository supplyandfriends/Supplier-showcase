  /* =================== People: team filter + layout switcher live on the page =================== */
  const teamOf = () => TEAMS.find((t) => t.id === S.team);
  const peopleNow = () => { const t = teamOf(); return t ? t.people : PEOPLE; };
  const teamChips = () => `<div class="chips" role="tablist" aria-label="Teams"><button type="button" data-team="all" aria-pressed="${!teamOf()}">All <small>${PEOPLE.length}</small></button>${TEAMS.map((t) => `<button type="button" data-team="${t.id}" aria-pressed="${S.team === t.id}">${esc(t.label)} <small>${t.people.length}</small></button>`).join("")}</div>`;
  const where = (p) => placesOf(p).map((d) => d.label).join(" · ");
  const PE = {};
  PE.mosaic = (L) => `<div class="pmos">${[...L.filter((p) => p.photo), ...L.filter((p) => !p.photo)].map((p, i) => `<button class="pm${i === 0 && L.length > 2 ? " big" : ""}${(i === 3 || i === 5) && L.length > 6 ? " tall" : ""}${p.photo ? "" : " np"}" type="button" data-go="#/person/${p.id}">${face(p, "pm-p")}
      <span class="pm-t"><span class="eyebrow">${esc(where(p))}</span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  const PIN = ["3/4", "4/5", "1/1", "2/3", "4/5", "3/4", "1/1", "4/5", "2/3", "3/4"];
  PE.pinboard = (L) => `<div class="pin">${L.map((p, i) => `<button class="pn-i" type="button" data-go="#/person/${p.id}">${face(p, "pn-p").replace('class="pn-p"', `class="pn-p" style="aspect-ratio:${PIN[i % PIN.length]}"`)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.faces = (L) => `<div class="faces">${L.map((p) => `<button class="fc" type="button" data-go="#/person/${p.id}">${face(p, "fc-p")}<b>${esc(p.name)}</b><small>${esc(p.role)}</small></button>`).join("")}</div>`;
  PE.cards = (L) => `<div class="pcards">${L.map((p) => `<button class="pcd" type="button" data-go="#/person/${p.id}">${face(p, "pcd-p")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small><span class="eyebrow">${esc(where(p))}</span></span></button>`).join("")}</div>`;
  PE.shelves = () => (teamOf() ? [teamOf()] : TEAMS).map((t) => `<section class="shelf-s"><header><h3>${esc(t.label)}</h3><small>${t.people.length} ${t.people.length > 1 ? "people" : "person"}</small><button class="link" type="button" data-go="#/place/${t.id}">See ${esc(t.label.toLowerCase())} ${ico("arrow")}</button></header>
      <div class="shelf">${t.people.map((p) => `<button class="pcd" type="button" data-go="#/person/${p.id}">${face(p, "pcd-p")}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div></section>`).join("");
  const profile = (p, { compact = false } = {}) => { const pl = placesOf(p), shots = pl.flatMap((d) => media(d).filter((m) => m.type === "image").slice(0, 3));
    return `<div class="prof${compact ? " compact" : ""}">${face(p, "prof-p")}<div class="prof-t"><span class="eyebrow">${esc(where(p) || "Istanbul Tekstil")}</span><h2>${esc(p.name)}</h2><p class="lead">${esc(p.role)}</p>
      ${pl.length ? `<div class="prof-pl">${pl.map((d) => `<button type="button" data-go="#/place/${d.id}">${img(cover(d), { small: true })}<span><small>${esc(SEC[d.sec].short)}</small><b>${esc(d.label)}</b></span>${ico("arrow")}</button>`).join("")}</div>` : ""}
      ${shots.length ? `<span class="eyebrow">From ${esc(pl.map((d) => d.label.toLowerCase()).join(" and "))}</span><div class="prof-shots">${shots.slice(0, compact ? 4 : 6).map((m) => `<span>${img(m, { small: true })}</span>`).join("")}</div>` : ""}
      ${compact ? `<button class="btn" type="button" data-go="#/person/${p.id}">Open profile ${ico("arrow")}</button>` : ""}</div></div>`; };
  PE.directory = (L) => `<div class="dir2"><div class="dir-l">${L.map((p, i) => `<button type="button" data-pick="${p.id}" aria-current="${i === 0}">${face(p)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div><div class="dir-r">${L[0] ? profile(L[0], { compact: true }) : ""}</div></div>`;
  P.people = () => {
    S.team = "all"; const v = curLayout("people"), L = peopleNow();
    /* two headers: the large title, or the slim one the product pages use */
    const ph = S.L.peHead === "product", hd = ph ? `<header class="ph gph hbh pe-gph"><div class="gph-l"></div><h1><span class="ttl ttl-off">People</span></h1><div class="ph-r"><span class="hbh-n">${L.length} people</span><button class="ib" type="button" data-pset aria-label="Layout" title="Layout">${ico("layout")}</button></div></header>`
      : head({ crumb: [], title: "People", right: layoutBtn("people") });
    const pg = page(hd + `<div class="pe pe-${v}${v === "mosaic" && L.length === 10 ? " fit10" : ""}">${PE[v](L)}</div>`, ph ? "gpage pe-gp" : "");
    pg.addEventListener("click", (e) => { if (e.target.closest("[data-pset]")) peopleSheet(); });
    if (ph) { const h0 = $(".gph", pg); pg.addEventListener("scroll", () => h0.classList.toggle("stuck", pg.scrollTop > 6), { passive: true }); }
    if (v === "directory") $$("[data-pick]", pg).forEach((b) => b.addEventListener("click", () => { $$("[data-pick]", pg).forEach((x) => x.setAttribute("aria-current", String(x === b))); const r = $(".dir-r", pg); r.innerHTML = profile(PP[b.dataset.pick], { compact: true }); }));
    if (v === "shelves") $$(".shelf", pg).forEach(hscroll);
    if (v.startsWith("fz")) requestAnimationFrame(() => mvWire(pg));
    return pg; };
  P.team = P.people;
  /* the corner button on People: layout, header and the menu, as on the product home */
  function peopleSheet() { const v = curLayout("people"), ph = S.L.peHead === "product";
    const sw = (on) => `<button type="button" class="hs-sw${on ? " on" : ""}" data-pnav aria-pressed="${on}"><span><b>Menu</b><small>Off: the cutandsold mark, top left, brings it back</small></span><i aria-hidden="true"></i></button>`;
    sheet({ title: "People", body: `<section class="hs-g"><h3>Layout</h3><div class="los">${LAYOUTS.people.map(([k, nm, d]) => `<button type="button" class="lo${k === v ? " on" : ""}" data-pl="${k}" aria-pressed="${k === v}"><b>${esc(nm)}</b><small>${esc(d || "")}</small></button>`).join("")}</div></section>
        <section class="hs-g"><h3>Header</h3><div class="los">${[["title", "Large title", "The word People, large, with the layout button"], ["product", "Like the product pages", "A slim bar: the title small, the count and the layout button"]].map(([k, nm, d]) => `<button type="button" class="lo${(k === "product") === ph ? " on" : ""}" data-phd="${k}" aria-pressed="${(k === "product") === ph}"><b>${nm}</b><small>${d}</small></button>`).join("")}</div></section>
        <section class="hs-g"><h3>Display</h3>${sw(!NAV_OFF.on)}</section>`,
      onClick: (e, w) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.pl) { S.L.people = b.dataset.pl; save(); closeSheet(); route(); return; }
        if (b.dataset.phd) { S.L.peHead = b.dataset.phd; save(); closeSheet(); route(); return; }
        if (b.hasAttribute("data-pnav")) { NAV_OFF.on = !NAV_OFF.on; navMode(); renderNav(parse()); b.classList.toggle("on", !NAV_OFF.on); b.setAttribute("aria-pressed", !NAV_OFF.on); } } }); }
  P.person = (r) => {
    const p = PP[r.a] || PEOPLE[0], k = PEOPLE.indexOf(p), pv = PEOPLE[(k - 1 + PEOPLE.length) % PEOPLE.length], nx = PEOPLE[(k + 1) % PEOPLE.length];
    const pg = page(head({ crumb: [["People", "#/people"], [p.name]], title: p.name, meta: `${k + 1} of ${PEOPLE.length}`, right: navBtns([pv.name, "#/person/" + pv.id], [nx.name, "#/person/" + nx.id]) }) + profile(p) +
      `<section class="sec"><header><h3>Also in the team</h3></header><div class="strip">${PEOPLE.filter((q) => q !== p).map((q) => `<button type="button" data-go="#/person/${q.id}">${face(q, "st-p")}<b>${esc(q.name.split(" ")[0])}</b><small>${esc(q.role)}</small></button>`).join("")}</div></section>`);
    hscroll($(".strip", pg)); pg._keys = (e) => { if (e.key === "ArrowLeft") go("#/person/" + pv.id); if (e.key === "ArrowRight") go("#/person/" + nx.id); };
    return pg; };
  function hscroll(el) { if (!el) return; el.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) { const max = el.scrollWidth - el.clientWidth; if ((e.deltaY > 0 && el.scrollLeft < max) || (e.deltaY < 0 && el.scrollLeft > 0)) { el.scrollLeft += e.deltaY; e.preventDefault(); } } }, { passive: false }); }
