  /* =================== Home · Stream — spotlight carousel + rows (streaming-style) =================== */
  LAYOUTS.home.push(["stream", "Stream", "Spotlight carousel and rows, streaming-style"]);
  HL.stream = () => {
    const SPOT = [
      { e: "Production", t: "On the cutting floor", meta: ["Production", "Cutting", `${media(D.cutting).length} photos & films`], d: notes(D.cutting).join(" "), m: M["cutting-08"], go: "#/place/cutting", film: "cutting-08" },
      { e: "Production", t: "The sewing lines", meta: ["Production", "3–4 lines", "~150 machines"], d: notes(D.sewing).join(" "), m: M["sewing-07"], go: "#/place/sewing", film: "sewing-07" },
      { e: OFFICE.title, t: "Inside the showroom", meta: [OFFICE.short, "Showroom", `${media(D.showroom).length} photos & films`], d: notes(D.showroom).join(" "), m: M["showroom-09"], go: "#/place/showroom", film: "showroom-09" },
      { e: OFFICE.title, t: "Prints & embellishment", meta: [OFFICE.short, "Prints", "Partner facilities"], d: notes(D.prints).join(" "), m: M["prints-05"], go: "#/place/prints", film: "prints-05" },
      { e: "People", t: "Meet the team", meta: ["People", `${PEOPLE.length} people`, `${TEAMS.length} teams`], d: "Some of the people behind day-to-day production, and where you'll find them in the factory.", m: M["people-02"], go: "#/people" },
      { e: "Product", t: "The collection", meta: ["Product", `${PRODUCTS.length} styles`, "Women & men"], d: "Cut & sew knit tops, dresses, hoodies, polos and knit jackets — shown as photographed for the catalogue.", pr: ["p13", "p08", "p16"], go: "#/collection" } ];
    const land = (d) => `<button class="tc land" type="button" data-go="#/place/${d.id}"><span class="tc-m">${img(cover(d))}${d.video ? vid(M[d.video]) : ""}</span>${hasFilm(d) ? filmTag : ""}
      <span class="tc-i"><b>${esc(d.label)}</b><small>${esc(SEC[d.sec].short)} · ${media(d).length} photos</small><em>${esc(notes(d)[0])}</em></span></button>`;
    const style = (p, n) => `<div class="tc-wrap"><button class="tc port pr" type="button" data-go="#/product/${p.id}/all"><span class="tc-m"><img src="${p.src}" alt="" loading="lazy"></span><span class="tc-rank">${n}</span><span class="tc-i"><b>${esc(p.name)}</b><small>${gname(p)} · ${esc(p.cat)}</small></span></button>
      <button type="button" class="heart${S.saved.includes(p.id) ? " on" : ""}" data-save="${p.id}" aria-label="Save">${ico("heart")}</button></div>`;
    const tray = (id, title, body, h, cls = "") => `<section class="tray ${cls}" id="${id}"><header><h3>${title}</h3>${h ? `<button class="link" type="button" data-go="${h}">View all ${ico("r")}</button>` : ""}</header>
      <div class="tray-w"><button class="tray-a l" type="button" aria-label="Scroll left">${ico("l")}</button><div class="tray-r">${body}</div><button class="tray-a r" type="button" aria-label="Scroll right">${ico("r")}</button></div></section>`;
    const team = PEOPLE.filter((p) => p.photo).slice(0, 3);
    const pg = page(`<section class="sp">${SPOT.map((s, i) => `<div class="sp-l${i ? "" : " on"}" data-i="${i}">${s.pr ? `<span class="sp-pr"><span class="trio">${s.pr.map((id) => `<img src="${PR[id].src}" alt="">`).join("")}</span></span>` : s.m.type === "video" ? vid(s.m, i === 0) : img(s.m, { lazy: false })}</div>`).join("")}<span class="sp-sh"></span>
        <div class="sp-ctl">${searchBtn()}${layoutBtn("home")}</div><div class="sp-c"></div>
        <div class="sp-th">${SPOT.map((s, i) => `<button type="button" data-i="${i}" aria-label="${esc(s.t)}">${s.pr ? `<img class="pr" src="${PR[s.pr[0]].thumb}" alt="">` : img(s.m, { small: true })}<i></i></button>`).join("")}</div></section>

      <div class="smw">
        <nav class="sm-end sm-doors" aria-label="Sections"><div class="h-end-g">${SECS.map((s) => `<button type="button" data-go="#/${s.k}"><span class="h-end-i">${ico(s.icon)}</span><b>${esc(s.l.split(" ")[0])}</b><small>${esc(s.c.split(" · ")[0])}</small>${ico("arrow")}</button>`).join("")}</div></nav>

        ${tray("t-prod", "Production — sampling to packing", prodP.map(land).join(""), "#/production")}

        ${tray("t-off", esc(OFFICE.title), offP.map(land).join(""), "#/office", "three")}

        <section class="sm-top"><header class="sm-h"><h3>Top 5 styles</h3><button class="link" type="button" data-go="#/set/all">All ${PRODUCTS.length} styles ${ico("r")}</button></header>
          <div class="sm-t5">${PRODUCTS.slice(0, 5).map((p, i) => style(p, i + 1)).join("")}</div></section>

        <section class="sm-team"><header class="sm-h"><div><h3>Meet the team</h3><p class="sm-sub">The people behind day-to-day production, and where you'll find them.</p></div><button class="link" type="button" data-go="#/people">All ${PEOPLE.length} people ${ico("r")}</button></header>
          <div class="sm-tg">${team.map((p) => `<button class="sm-tc" type="button" data-go="#/person/${p.id}">${face(p, "sm-tp")}<span class="sm-tw">${placesOf(p).map((d) => `<i>${esc(d.label)}</i>`).join("")}</span>
            <span class="sm-tt"><span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span><span class="sm-go">${ico("arrow")}</span></span></button>`).join("")}</div>
          <div class="sm-tr">${PEOPLE.filter((p) => !team.includes(p)).map((p) => `<button class="sm-pc" type="button" data-go="#/person/${p.id}">${face(p)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div></section>

        <section class="sm-coll"><header class="sm-h"><h3>View by collection</h3><button class="link" type="button" data-go="#/collection">All ${PRODUCTS.length} styles ${ico("r")}</button></header>${PH.tiles(WAYS(), { edits: false })}</section>
      </div>`, "flush sh sm-page");
    /* spotlight */
    let k = 0, t = 0; const ls = $$(".sp-l", pg), th = $$(".sp-th button", pg), cBox = $(".sp-c", pg);
    const show = (i) => { k = (i + SPOT.length) % SPOT.length; const s = SPOT[k];
      ls.forEach((l, j) => { const on = j === k, v = $("video", l); l.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.currentTime = 0, v.play().catch(() => {})) : v.pause(); });
      th.forEach((b, j) => b.classList.toggle("on", j === k));
      cBox.innerHTML = `<div class="sp-in"><span class="sp-e">${esc(s.e)}</span><h1>${esc(s.t)}</h1><p class="sp-meta">${s.meta.map((m) => `<span>${esc(m)}</span>`).join("")}</p><p class="sp-d">${esc(s.d)}</p>
        <div class="sp-b">${s.film ? `<button class="btn pri inv lg" type="button" data-film="${s.film}">${ico("play")}Watch the film</button>` : ""}<button class="btn ${s.film ? "glass" : "pri inv"} lg" type="button" data-go="${s.go}">${s.film ? "Open place" : "Explore"} ${ico("arrow")}</button></div></div>`; };
    const auto = () => { clearInterval(t); t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if ($(".sp", pg).matches(":hover")) return; show(k + 1); }, 8000); };
    th.forEach((b) => b.addEventListener("click", () => { show(+b.dataset.i); auto(); })); show(0); auto();
    /* rows */
    $$(".tray-w", pg).forEach((w) => { const r = $(".tray-r", w), upd = () => { w.classList.toggle("at-s", r.scrollLeft < 8); w.classList.toggle("at-e", r.scrollLeft > r.scrollWidth - r.clientWidth - 8); };
      $$(".tray-a", w).forEach((a) => a.addEventListener("click", () => r.scrollBy({ left: (a.classList.contains("l") ? -1 : 1) * r.clientWidth * .85, behavior: RM ? "auto" : "smooth" })));
      r.addEventListener("scroll", upd, { passive: true }); requestAnimationFrame(upd); hscroll(r); });
    $$(".tc.land", pg).forEach(hoverFilm);
    pg.addEventListener("click", (e) => { const f = e.target.closest("[data-film]"); if (!f) return; const m = M[f.dataset.film]; lightbox([m], 0, [PLACES.find((x) => media(x).includes(m))]); });
    /* story parts: reveal, count-up, the office list follows the picture in view */
    const ro = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("in"); ro.unobserve(e.target);
      $$("[data-count]", e.target).forEach((b) => { const raw = b.dataset.count, m = raw.match(/[\d.]+/); if (!m || raw.includes("–") || RM) return; const to = parseFloat(m[0]), dec = (m[0].split(".")[1] || "").length, from = to > 1000 ? to - 60 : 0, t0 = performance.now();
        const tick = (tt) => { const q = Math.min(1, (tt - t0) / 1400), e2 = 1 - Math.pow(1 - q, 3); b.textContent = raw.replace(m[0], (from + (to - from) * e2).toFixed(dec)); if (q < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }), { root: pg, threshold: .25 });
    $$("[data-rv]", pg).forEach((el) => ro.observe(el));
    const oi = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".sm-ol button", pg).forEach((b) => b.classList.toggle("on", b.dataset.i === e.target.dataset.i)); }), { root: pg, rootMargin: "-45% 0px -45% 0px" });
    $$(".sm-om", pg).forEach((el) => oi.observe(el)); $(".sm-ol button", pg)?.classList.add("on");
    pg._keys = (e) => { if (e.key === "ArrowRight" && !e.target.closest(".tray")) { show(k + 1); auto(); } if (e.key === "ArrowLeft" && !e.target.closest(".tray")) { show(k - 1); auto(); } };
    return pg; };

  /* the Home layouts kept: Stream (default), Bento, Story, Tabs, Keynote, Feed, Discover */
  { const keep = ["stream", "bento", "story", "tabs", "keynote", "feed", "discover"]; const all = LAYOUTS.home.slice(); LAYOUTS.home.length = 0; keep.forEach((k) => { const o = all.find((x) => x[0] === k); if (o) LAYOUTS.home.push(o); }); }
