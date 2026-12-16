  /* =================== routing =================== */
  let cur = null;
  /* the menu can be tucked away completely: a single menu button brings the same navigation back */
  function navMode() { root.classList.toggle("nav-off", NAV_OFF.on); if (!NAV_OFF.on) root.classList.remove("nav-open"); const b = $("#burger"); if (b) b.setAttribute("aria-expanded", "false"); }
  navMode();
  /* on the product lists the menu is tucked away; the pointer at the left edge brings it out, already open */
  { const edge = $(".nav-edge"), side = $("#side"), peek = (on) => root.classList.toggle("nav-peek", on && root.classList.contains("nav-auto"));
    edge.addEventListener("mousemove", () => peek(true), { passive: true });
    /* it goes again once the pointer is clearly past its right edge */
    document.addEventListener("mousemove", (e) => { if (root.classList.contains("nav-peek") && !side.contains(document.activeElement) && e.clientX > 324 && !(e.target.closest && e.target.closest("[data-gmenu]"))) peek(false); /* 300px open, plus a margin */ }, { passive: true });
    side.addEventListener("focusin", () => peek(true));
    side.addEventListener("focusout", (e) => { if (!side.contains(e.relatedTarget)) peek(false); });
    side.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) peek(false); }); }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("nav-open")) { root.classList.remove("nav-open"); $("#burger").setAttribute("aria-expanded", "false"); } });
  function route() {
    root.classList.remove("nav-open");
    const r = parse(); if (!P[r.name]) r.name = "home";
    /* arriving on People tucks the side menu away, as the product home does; the mark top left brings it back */
    /* moving into People, Production, Offices or Product always starts with the menu tucked away; the mark, top left, brings it back */
    /* the menu stays as it is when you move between parts */ route.prev = r.name;
    if (PRODUCT_ONLY && !OPEN.includes(r.name)) { history.replaceState(null, "", "#/collection"); r.name = "collection"; r.a = r.b = undefined; }
    if (r.name === "place" && D[r.a]) { S.seen = [r.a, ...(S.seen || []).filter((x) => x !== r.a)].slice(0, 10); save(); }
    root.dataset.rt = r.name + (r.a ? "-a" : ""); closePop(); root.classList.remove("ex-mode"); root.classList.toggle("pdp-mode", r.name === "product"); const sub = r.name === "set" || r.name === "hub" || ((r.name === "production" || r.name === "office") && r.a); root.classList.toggle("nav-auto", false && !!sub); if (!sub) root.classList.remove("nav-peek"); const el = P[r.name](r), main = $("#main"); { const ph = $(".ph", el), ch = ph && ph.nextElementSibling; if (ch && ch.classList.contains("chips")) { ch.classList.add("ph-chips"); $(".ph-r", ph).prepend(ch); } } main.textContent = ""; main.append(el); cur = el; renderNav(r);
    document.title = `${({ home: "Home", production: "Production", office: OFFICE.title, place: D[r.a]?.label, people: "People", person: PP[r.a]?.name, collection: "Product", set: setOf(r.a).title, hub: ({ men: "Menswear", women: "Womenswear", categories: "Categories", collections: "Collections" })[r.a], product: PR[r.a]?.name, saved: "Saved", explore: "Explore" })[r.name] || ""} · Istanbul Tekstil`;
  }
  /* how many steps were taken inside the app, so Back never leaves it */
  addEventListener("hashchange", () => { const st = history.state;
    if (navRepl) { navRepl = false; history.replaceState({ i: navIdx }, ""); } else if (st && typeof st.i === "number") navIdx = st.i; else { navIdx++; history.replaceState({ i: navIdx }, ""); } navH[navIdx] = location.hash; });
  /* Back: one step back inside the app; at the first page of the visit, go up to the page above it instead of leaving the site */
  /* one level up from any page, for a back press with nothing behind it */
  const upOf = (r) => r.name === "product" ? "#/set/" + (r.b || "all") : r.name === "set" ? "#/hub/" + hubOfSet({ id: r.a || "" })
    : (r.name === "production" || r.name === "office") && r.a ? "#/" + r.name : r.name === "place" ? "#/" + ((D[r.a] || PLACES[0]).sec)
    : r.name === "person" ? "#/people" : r.name === "hub" ? "#/collection" : "#/home";
  const goBack = () => { if (navIdx > 0) history.back(); else { navRepl = true; location.replace(upOf(parse())); } };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-gback], [data-pfback]")) { goBack(); return; }
    if (e.target.closest("[data-gmenu]")) { if (NAV_OFF.on && innerWidth <= 760) { NAV_OFF.on = false; navMode(); renderNav(parse()); return; } root.classList.toggle("nav-peek", !root.classList.contains("nav-peek")); } });
  /* only a pointer that really moves opens it, not a button sliding under a still pointer while the page lays out */
  document.addEventListener("mousemove", (e) => { if (e.target.closest && e.target.closest("[data-gmenu]") && root.classList.contains("nav-auto")) root.classList.add("nav-peek"); }, { passive: true });
  addEventListener("hashchange", () => { if (!$("#app").hidden) route(); else if (location.hash.length > 2) enter(null); });

  /* =================== popovers: layout menu + settings =================== */
  function openPop(anchor, html, { align = "right", up = false } = {}) {
    const pop = $("#pop"); if (!pop.hidden && pop._a === anchor) return closePop(); closePop();
    $("#pop-in").innerHTML = html; pop.hidden = false; pop._a = anchor; anchor.setAttribute("aria-expanded", "true"); $("#veil").classList.add("on");
    const b = anchor.getBoundingClientRect(), w = $("#pop-in").offsetWidth, hh = $("#pop-in").offsetHeight;
    let x = align === "right" ? b.right - w : b.left, y = up ? b.top - hh - 10 : b.bottom + 8;
    x = Math.max(10, Math.min(innerWidth - w - 10, x)); y = Math.max(10, Math.min(innerHeight - hh - 10, y));
    pop.style.left = x + "px"; pop.style.top = y + "px";
  }
  function closePop() { const pop = $("#pop"); pop.hidden = true; if (pop._a) pop._a.setAttribute("aria-expanded", "false"); pop._a = null; $("#veil").classList.remove("on"); }
  const layoutMenu = (kind) => { const ctx = ctxOf[kind], v = curLayout(kind, ctx);
    return `<div class="menu"><span class="eyebrow">Layout</span>${LAYOUTS[kind].map(([k, n, d, ok]) => { const dis = ok && ctx && !ok(ctx);
      return `<button class="mi" type="button" role="menuitemradio" aria-checked="${k === v}" ${dis ? "disabled" : ""} data-setlay="${kind}" data-v="${k}"><span><b>${n}</b><small>${dis ? "Not for a collection this size" : d}</small></span>${ico("check")}</button>`; }).join("")}
      <p class="menu-f">Your choice is remembered for every ${({ sec: "section", place: "place", people: "visit to People", prodHome: "visit to Product", prodList: "product list", pdp: "product you open", home: "visit to Home" })[kind]}.</p></div>`; };
  const settingsHtml = () => { const ENT = [["none", "Straight in", "Open straight on Home"], ["doors", "Four doors", "Four panels; the one you point at widens"], ["reel", "Film reel", "Factory films, four doors below"], ["type", "What brings you here?", "Four big lines; the background follows"]];
    const seg = (key, o) => `<div class="seg">${o.map(([v, l]) => `<button type="button" data-set="${key}" data-val="${v}" aria-pressed="${S[key] === v}">${l}</button>`).join("")}</div>`;
    return `<div class="menu set"><b class="menu-h">Settings</b><span class="eyebrow">Experience</span>${SKINS.map(([v, l, d], i) => `<button class="mi" type="button" role="menuitemradio" aria-checked="${S.skin === v}" data-set="skin" data-val="${v}"><span class="mi-n">${i + 1}</span><span><b>${l}</b><small>${d}</small></span>${ico("check")}</button>`).join("")}${PRODUCT_ONLY ? "" : `<span class="eyebrow">Welcome screen</span>${ENT.map(([v, l, d]) => `<button class="mi" type="button" role="menuitemradio" aria-checked="${S.entry === v}" data-set="entry" data-val="${v}"><span><b>${l}</b><small>${d}</small></span>${v !== "none" ? `<span class="pv" data-preview="${v}">Preview</span>` : ""}${ico("check")}</button>`).join("")}`}
      <span class="eyebrow">Theme</span>${seg("theme", [["light", "Light"], ["dark", "Dark"]])}
      <span class="eyebrow">Catalogue</span>${seg("fill", [["fill", "50 per category"], ["real", `Real ${window.__REAL}`]])}
      <p class="menu-f">Layouts are chosen on each page, from the Layout button at the top right.</p></div>`; };
  function setOpt(k, v) { if (k === "fill") { S.fill = v; save(); location.reload(); return; } S[k] = v; if (k === "skin" && v === "stream") S.L.home = "stream"; save(); applyLook(); if (!$("#app").hidden) route(); }

  /* =================== global events =================== */
  let tT; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("on"), 1800); }
  document.addEventListener("click", (e) => { const lk = e.target.closest(".lock[aria-disabled]"); if (lk) { e.preventDefault(); e.stopPropagation(); closePop(); return toast("Coming soon"); }
    const pv = e.target.closest("[data-preview]"); if (pv) { e.stopPropagation(); closePop(); return showEntry(pv.dataset.preview); }
    const t = e.target.closest("[data-go],[data-act],[data-lay],[data-setlay],[data-save],[data-enter],[data-lb],[data-set],[data-team],[data-theme-set]");
    if (!e.target.closest(".pop") && !(t && (t.dataset.lay || t.dataset.act === "settings"))) closePop();
    if (!t || t.disabled) return;
    const ds = t.dataset;
    if (ds.enter) return enter(ds.enter);
    if (ds.lay) return openPop(t, layoutMenu(ds.lay));
    if (ds.setlay) { S.L[ds.setlay] = ds.v; save(); closePop(); route(); return; }
    if (ds.team) { S.team = ds.team; save(); if (parse().name !== "people") return go("#/people"); const y = cur.scrollTop; route(); cur.scrollTop = y; return; }
    if (ds.themeSet) return setOpt("theme", ds.themeSet);
    if (ds.set) { const wasOpen = !$("#pop").hidden; setOpt(ds.set, ds.val); if (wasOpen && !$("#app").hidden) { const a = $$("[data-act=settings]").find((el) => el.offsetParent); if (a) openPop(a, settingsHtml(), a.closest("#topnav") ? { align: "right" } : { align: a.closest("#dock") ? "right" : "left", up: true }); } return; }
    if (ds.save) { const id = ds.save, i = S.saved.indexOf(id); i < 0 ? S.saved.push(id) : S.saved.splice(i, 1); save(); toast(i < 0 ? "Saved" : "Removed from saved"); const y = cur.scrollTop; route(); cur.scrollTop = y; return; }
    if (ds.lb) { if (ds.lb === "x") closeLb(); else lbStep(+ds.lb); return; }
    if (ds.go) return go(ds.go);
    const a = ds.act;
    if (a === "theme") return setOpt("theme", S.theme === "dark" ? "light" : "dark");
    if (a === "settings") return openPop(t, settingsHtml(), t.closest("#topnav") ? { align: "right" } : { align: t.closest("#dock") ? "right" : "left", up: true });
    if (a === "explore") return go("#/explore");
    /* with the menu showing, the mark at its top tucks it away again, wherever you are */
    if (a === "entry" && !NAV_OFF.on) { NAV_OFF.on = true; navMode(); renderNav(parse()); return; }
    if (a === "entry") return PRODUCT_ONLY ? go("#/collection") : showEntry(S.entry === "none" ? "doors" : S.entry);
    if (a === "navoff") { NAV_OFF.on = !NAV_OFF.on; delete S.navOff; save(); navMode(); renderNav(parse()); return; }
    if (a === "burger") { NAV_OFF.on = false; save(); navMode(); renderNav(parse()); return; } /* the menu comes back as it was: the quiet rail that widens when you point at it */
    if (a === "side") { root.classList.toggle("side-open"); renderNav(parse()); return; }
    if (a === "copy") { const txt = S.saved.map((i) => `${i.toUpperCase()} — ${PR[i].name} (${gname(PR[i])} · ${PR[i].cat})`).join("\n"); navigator.clipboard?.writeText(txt).then(() => toast("List copied"), () => toast("Couldn't copy")); }
    if (a === "clear") { S.saved = []; save(); route(); }
  });
  $("#fab").addEventListener("click", (e) => { e.stopPropagation(); openPop($("#fab"), settingsHtml(), { align: "left", up: true }); });
  addEventListener("keydown", (e) => {
    if (!$("#lb").hidden) { if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") lbStep(1); if (e.key === "ArrowLeft") lbStep(-1); return; }
    if (e.key === "Escape") { if (!$("#pop").hidden) return closePop(); if (cur && cur._esc) cur._esc(); return; }
    if (!$("#pop").hidden || !$("#entry").hidden || !$(".pal").hidden) return;
    if (cur && cur._keys && !e.target.closest("input,select,textarea")) cur._keys(e);
  });
  addEventListener("resize", closePop);

  /* =================== lightbox =================== */
  let LB = { items: [], i: 0, places: [] };
  function lightbox(items, i, places = []) { return dtMedia(items, i, places); }
  function lightbox0(items, i, places = []) { LB = { items, i, places }; const lb = $("#lb"); lb.hidden = false; lb.classList.toggle("one", items.length < 2);
    $("#lb-th").innerHTML = items.length < 2 ? "" : items.map((m, j) => `<button type="button" data-j="${j}" aria-label="${esc(m.caption)}">${img(m, { small: true })}${m.type === "video" ? `<i>${ico("play")}</i>` : ""}</button>`).join("");
    lbShow(); }
  function lbShow() { const m = LB.items[LB.i], d = LB.places[LB.i];
    $("#lb-media").innerHTML = m.type === "video" ? `<video controls autoplay muted loop playsinline poster="${m.poster}" src="${m.src}"></video>` : `<img src="${m.src}" alt="${esc(m.caption)}">`;
    $("#lb-amb").style.backgroundImage = `url("${thumb(m)}")`;
    $("#lb-cap").textContent = m.caption || ""; $("#lb-n").textContent = LB.items.length > 1 ? `${LB.i + 1} / ${LB.items.length}` : "";
    $$("#lb-th button").forEach((t, j) => { const on = j === LB.i; t.classList.toggle("on", on); if (on) { const r = t.parentNode; r.scrollTo({ left: t.offsetLeft - r.clientWidth / 2 + t.offsetWidth / 2, behavior: RM ? "auto" : "smooth" }); } });
    const b = $("#lb-place"); b.hidden = !d || parse().a === d.id; if (d) { b.innerHTML = `${esc(d.label)} ${ico("arrow")}`; b.dataset.go = "#/place/" + d.id; } }
  function lbStep(k) { LB.i = (LB.i + k + LB.items.length) % LB.items.length; lbShow(); }
  function closeLb() { $("#lb").hidden = true; $("#lb-media").textContent = ""; $("#lb-th").textContent = ""; }
  $("#lb-place").addEventListener("click", () => closeLb());
  $("#lb-th").addEventListener("click", (e) => { const t = e.target.closest("[data-j]"); if (t) { LB.i = +t.dataset.j; lbShow(); } });
  let sx = null; $("#lb-stage").addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true }); $("#lb-stage").addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); });
  $("#lb").addEventListener("click", (e) => { if (["lb", "lb-stage", "lb-media"].includes(e.target.id)) closeLb(); });

  /* =================== welcome screens — the same four ways in =================== */
  const DOORS4 = [
    { k: "production", n: "01", l: "Production", d: "Sampling, fabric store, cutting, sewing, finishing and packing.", m: () => vid(M["cutting-17"], true) },
    { k: "office", n: "02", l: OFFICE.short, d: "Showroom, materials, prints and trims.", m: () => vid(M["offices-10"], true) },
    { k: "people", n: "03", l: "People", d: "The team behind production.", m: () => `<img src="${M["people-08"].src}" alt="">` },
    { k: "collection", n: "04", l: "Product", d: `${PRODUCTS.length} styles for women and men.`, pr: true, m: () => `<span class="trio3">${PICK.trio.map((i) => `<img src="${PR[i].src}" alt="">`).join("")}</span>` } ];
  const ebrand = `<div class="e-brand">${window.CS_MARK}<span><b>Istanbul Tekstil</b><small>Cut &amp; sew knitwear · Bağcılar, Istanbul · since 1985</small></span></div>`;
  const door = (x, cls) => `<button class="${cls}${x.pr ? " pr" : ""}" type="button" data-enter="${x.k}"><span class="dm">${x.m()}</span><span class="dt"><small>${x.n}</small><b>${esc(x.l)}</b><em>${esc(x.d)}</em><span class="e-go">Enter ${ico("arrow")}</span></span></button>`;
  const R = {};
  R.doors = () => `<div class="ev-doors">${ebrand}<div class="doors4">${DOORS4.map((x) => door(x, "dr4")).join("")}</div></div>`;
  const REEL = [["cutting-17", "Cutting"], ["sewing-14", "Sewing"], ["prints-01", "Prints"], ["finishing-10", "Finishing"], ["fabrics-53", "Fabric store"]];
  R.reel = () => `<div class="ev-reel">${REEL.map(([id], i) => `<div class="slide${i ? "" : " on"}">${vid(M[id], i === 0)}</div>`).join("")}${ebrand}
      <div class="reel-h"><h1>Istanbul Tekstil</h1><p>Garment production since 1985 — knit tops, polos, sweats and dresses, made under one roof.</p>
        <div class="ticks">${REEL.map(([, l], i) => `<span class="${i ? "" : "on"}" style="--t:6s"><i><b></b></i>${l}</span>`).join("")}</div></div>
      <div class="reel-doors">${DOORS4.map((x) => door(x, "rd")).join("")}</div></div>`;
  R.type = () => `<div class="ev-type">${DOORS4.map((x, i) => `<div class="layer${i ? "" : " on"}${x.pr ? " pr" : ""}" data-l="${i}">${x.m()}</div>`).join("")}${ebrand}
      <div class="ev-c"><span class="eyebrow">What brings you here?</span>${DOORS4.map((x, i) => `<button class="tline" type="button" data-enter="${x.k}" data-i="${i}"><small>${x.n}</small>${esc(x.l)}${ico("arrow")}</button>`).join("")}<p class="sub">${esc(DOORS4[0].d)}</p></div></div>`;
  let reelT = null;
  function showEntry(mode) {
    clearInterval(reelT); closePop(); const el = $("#entry"); if (mode === "none") return enter(null);
    el.innerHTML = R[mode](); el.hidden = false; el.classList.remove("out"); el.dataset.mode = mode;
    $$("video[autoplay]", el).forEach((v) => v.play().catch(() => {}));
    if (mode === "type") $$(".tline", el).forEach((b) => { const f = () => { const i = +b.dataset.i; $$(".layer", el).forEach((l) => { const on = +l.dataset.l === i, v = $("video", l); l.classList.toggle("on", on); if (v) on ? v.play().catch(() => {}) : v.pause(); }); $(".sub", el).textContent = DOORS4[i].d; };
      b.addEventListener("pointerenter", f); b.addEventListener("focus", f); });
    if (mode === "reel") { let i = 0; const sl = $$(".slide", el), tk = $$(".ticks span", el);
      reelT = setInterval(() => { const pv = sl[i]; i = (i + 1) % sl.length; sl.forEach((s, k) => s.classList.toggle("on", k === i)); const v = $("video", sl[i]); v.currentTime = 0; v.play().catch(() => {}); setTimeout(() => $("video", pv)?.pause(), 1300);
        tk.forEach((t, k) => { t.classList.toggle("on", k === i); t.classList.toggle("done", k < i); }); }, 6000); }
  }
  function enter(sec) {
    clearInterval(reelT); const h = sec ? "#/" + sec : (location.hash.length > 2 ? location.hash : "#/home") /* a fresh visit opens on the main home */;
    const el = $("#entry"); if (!el.hidden) { el.classList.add("out"); setTimeout(() => { el.hidden = true; el.textContent = ""; }, 600); }
    $("#app").hidden = false; const st = history.state; navIdx = st && typeof st.i === "number" ? st.i : 0; history.replaceState({ i: navIdx }, "", h); navH[navIdx] = location.hash; route();
  }
  /* every load starts on the welcome screen (unless it is switched off) */
  if (PRODUCT_ONLY || S.entry === "none" || location.hash.startsWith("#/explore")) enter(null); else { history.replaceState({ i: 0 }, "", location.pathname); showEntry(S.entry); }
})();
