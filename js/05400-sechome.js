  /* =================== Production and Offices, full screen ===================
     The section home works like the product home: full-screen parts, edge to edge, one after another as you
     scroll — the opening, the topics and the films. Each part has its own variants;
     a bar at the top names the part in view and steps through them, and the corner sheet lists them all.
     The inner pages (everything, choose a topic, one topic) have their own variants, the earlier ones included. */
  const SXS = [["hero", "Opening"], ["topics", "Topics"], ["films", "Films"]];
  const sxPh = (d) => media(d).filter((m) => m.type !== "video");
  const sxCov = (d) => cover(d) || sxPh(d)[0] || media(d)[0];
  const sxV = (m, auto) => `<video ${auto ? "data-auto " : ""}muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>`;
  const sxM = (m, auto, lazy = true) => m.type === "video" ? img(m, { lazy }) + sxV(m, auto) : img(m, { lazy });
  const sxPick = (L, n) => L.length <= n ? L.slice() : Array.from({ length: n }, (_, i) => L[Math.floor(i * L.length / n)]);
  const sxCtx = (sec) => { const T = inSec(sec), all = mxAll(sec);
    return { sec, T, all, name: MX_NAME[sec], no: MX_NO[sec], sub: SEC[sec].sub, films: all.filter((x) => x.m.type === "video").sort((a, b) => (b.m.h > b.m.w) - (a.m.h > a.m.w)), photos: all.filter((x) => x.m.type !== "video"),
      chap: T.map((d) => ({ d, f: mxFilm(d), ph: sxPh(d).slice(0, 3), c: sxCov(d) })) }; };
  const sxGo = (X, d) => `#/${X.sec}/${d.id}`;
  const sxCtas = (X, cls = "") => `<div class="sx-ctas ${cls}"><button type="button" class="sx-cta pri" data-go="#/${X.sec}/all"><b>Explore all</b><small>${mxCount(X.all)}</small>${ico("arrow")}</button>
    <button type="button" class="sx-cta" data-go="#/${X.sec}/topics"><b>By topic</b><small>${X.T.length} topics</small>${ico("arrow")}</button></div>`;
  const sxHead = (X) => `<span class="sx-eb">${X.no} / ${X.name}</span><h1 class="sx-h1">${X.name}</h1><p class="sx-sub">${esc(X.sub)}</p>`;
  const sxLayers = (X, auto) => X.chap.map((c, i) => `<div class="sx-ch" data-i="${i}">${c.f ? img(c.f, { lazy: i > 0 }) + `<video muted ${auto ? "loop " : ""}playsinline preload="${i ? "none" : "auto"}" poster="${c.f.poster}" src="${c.f.src}"></video>`
    : (c.ph.length ? c.ph : [c.c]).map((m, k) => `<span class="sx-kb" data-k="${k}">${img(m, { lazy: i > 0 })}</span>`).join("")}</div>`).join("");
  const sxBars = (X) => `<div class="sx-bars">${X.chap.map(() => `<i><b></b></i>`).join("")}</div>`;
  const sxCapOf = (c) => esc((c.f || c.ph[0] || c.c || {}).caption || "");

  /* one engine for every part that tells the topics one after another */
  function sxStory(root, X, { fixed = 0 } = {}) {
    const CH = $$(".sx-ch", root), BR = $$(".sx-bars i", root), LI = $$("[data-ci]", root); if (!CH.length) return;
    let k = -1, t0 = 0, dur = 7000, held = false, heldAt = 0, kb = 0, vis = true;
    const show = (i) => { k = (i + CH.length) % CH.length; const c = X.chap[k];
      CH.forEach((el, j) => { el.classList.toggle("on", j === k); const v = $("video", el); if (v && j !== k) v.pause(); });
      BR.forEach((b, j) => { b.classList.toggle("done", j < k); $("b", b).style.transform = ""; }); LI.forEach((l) => l.classList.toggle("on", +l.dataset.ci === k)); $$(".sx-tb-c", root).forEach((c) => c.classList.toggle("on", +c.dataset.i === k));
      const v = $("video", CH[k]); t0 = performance.now(); kb = 0;
      if (v) { v.preload = "auto"; try { v.currentTime = 0; } catch (e) {} if (vis) v.play().then(() => CH[k].classList.add("playing")).catch(() => {}); dur = fixed || 9000;
        if (!fixed) { const set = () => { if (isFinite(v.duration) && v.duration > 1) dur = Math.min(15000, v.duration * 1000); }; set(); v.onloadedmetadata = set; } }
      else { dur = fixed || 2600 * Math.max(1, c.ph.length); $$(".sx-kb", CH[k]).forEach((s, j) => s.classList.toggle("on", j === 0)); } };
    const tick = (now) => { if (!root.isConnected) return; requestAnimationFrame(tick); if (held || !vis) { t0 += 16; return; }
      const p = Math.min(1, (now - t0) / dur), bb = BR[k] && $("b", BR[k]); if (bb) bb.style.transform = `scaleX(${p})`;
      root.style.setProperty("--sxp", p.toFixed(3));
      const c = X.chap[k], ks = $$(".sx-kb", CH[k]); if (ks.length > 1) { const n = Math.min(ks.length - 1, Math.floor(p * ks.length)); if (n !== kb) { kb = n; ks.forEach((s, j) => s.classList.toggle("on", j === n)); } }
      if (p >= 1) show(k + 1); };
    LI.forEach((b) => { b.addEventListener("click", (e) => { if (e.target.closest("[data-go]") && b.classList.contains("on")) return; if (!e.target.closest("[data-go]")) show(+b.dataset.ci); });
      if (root.hasAttribute("data-sxhover")) b.addEventListener("pointerenter", () => { if (+b.dataset.ci !== k) show(+b.dataset.ci); }); });
    $$("[data-sk]", root).forEach((b) => b.addEventListener("click", () => show(k + +b.dataset.sk)));
    root.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; held = true; heldAt = performance.now(); const v = $("video", CH[k]); if (v) v.pause(); });
    const rel = () => { if (!held) return; held = false; const v = $("video", CH[k]); if (v) v.play().catch(() => {}); }; root.addEventListener("pointerup", rel); root.addEventListener("pointerleave", rel);
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; const v = CH[k] && $("video", CH[k]); if (v) vis ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(root);
    show(0); requestAnimationFrame(tick); }

  /* ---------- the opening ---------- */
  /* the line and the facts on the left come from the site's own notes */
  const sxLine = (sec) => (AREAS.offices.notes || [])[sec === "production" ? 2 : 1];
  const sxFacts = (sec) => (sec === "production" ? AREAS.sewing.notes : AREAS.offices.notes) || [];
  const sxOwn = () => typeof heroOwn === "function" ? heroOwn() : "";
  const sxSplitL = (X, facts) => `<div class="sx-fl"><span class="sx-eb">${X.no} / ${X.name}</span><p class="sx-fl-p">${esc(sxLine(X.sec) || X.sub)}</p>
      ${facts ? `<ul class="sx-fl-f">${sxFacts(X.sec).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}${sxOwn()}</div>`;
  const SXH = [
    ["Story", "The topics told one after another, full screen; the name and the chapters over them", (X) => `<div class="sx-story" data-sxstory>${sxLayers(X)}${sxBars(X)}<div class="sx-shade"></div>
      <div class="sx-st-t">${sxHead(X)}<ol class="sx-st-l">${X.chap.map((c, i) => `<li data-ci="${i}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><i><em></em></i></li>`).join("")}</ol>${sxCtas(X, "inv")}</div>
      <button type="button" class="sx-sp" data-sk="-1" aria-label="Previous"></button><button type="button" class="sx-sp nx" data-sk="1" aria-label="Next"></button></div>`],
    ["Tabs", "One topic at a time behind; five cards along the bottom, point to change", (X) => `<div class="sx-tabs" data-sxstory data-sxhover data-fixed="7000">${sxLayers(X, true)}<div class="sx-shade"></div>
      <div class="sx-tb-t"><span class="sx-eb">${X.no} / ${X.name}</span>${X.chap.map((c, i) => `<div class="sx-tb-c" data-i="${i}"><h2>${esc(c.d.label)}</h2><p>${esc(notes(c.d)[0] || "")}</p><button type="button" class="sx-link" data-go="${sxGo(X, c.d)}">Open ${esc(c.d.label.toLowerCase())} ${ico("arrow")}</button></div>`).join("")}</div>
      <div class="sx-tb-r">${X.chap.map((c, i) => `<button type="button" data-ci="${i}"><span class="sx-tb-m">${img(c.c, { small: true })}</span><span class="sx-tb-x"><small>${pad2(i + 1)} · ${mxIn(c.d)}</small><b>${esc(c.d.label)}</b></span><i><em></em></i></button>`).join("")}</div></div>`],
    ["Film, split", "Films behind; a line about the section and the owner on the left, the topics on the right", (X) => `<div class="sx-fs2" data-sxstory data-sxhover data-fixed="8000">${sxLayers(X, true)}<div class="sx-shade"></div>
      <div class="sx-fs2-t">${sxSplitL(X)}<div class="sx-fr2"><span class="sx-eb">${X.T.length} topics</span><ul>${X.chap.map((c, i) => `<li data-ci="${i}"><button type="button" data-go="${sxGo(X, c.d)}"><b>${esc(c.d.label)}</b><small>${mxIn(c.d)}</small></button></li>`).join("")}</ul>
        <div class="sx-fr2-a"><button type="button" class="sx-link" data-go="#/${X.sec}/all">Explore all ${ico("arrow")}</button></div></div></div></div>`],
    ["Film, split, peeks", "As Film, split; three photos rise beside the topic you point at", (X) => `<div class="sx-fs2 pk" data-sxstory data-sxhover data-fixed="8000">${sxLayers(X, true)}<div class="sx-shade"></div>
      <div class="sx-fs2-t">${sxSplitL(X)}<div class="sx-fr2"><span class="sx-eb">${X.T.length} topics</span><ul>${X.chap.map((c, i) => `<li data-ci="${i}"><button type="button" data-go="${sxGo(X, c.d)}"><b>${esc(c.d.label)}</b><small>${mxIn(c.d)}</small></button>
        <span class="sx-pk3" aria-hidden="true">${sxPh(c.d).slice(0, 3).map((m, k) => `<span style="--i:${k}">${img(m, { small: true })}</span>`).join("")}</span></li>`).join("")}</ul>
        <div class="sx-fr2-a"><button type="button" class="sx-link" data-go="#/${X.sec}/all">Explore all ${ico("arrow")}</button></div></div></div></div>`],
    ["Film, split, facts", "Films behind; the line, three facts and the owner on the left, numbered topics on the right that play in turn", (X) => `<div class="sx-fs2 nb" data-sxstory data-sxhover data-fixed="7000">${sxLayers(X, true)}<div class="sx-shade"></div>
      <div class="sx-fs2-t">${sxSplitL(X, true)}<div class="sx-fr2"><ol>${X.chap.map((c, i) => `<li data-ci="${i}"><button type="button" data-go="${sxGo(X, c.d)}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><span>${mxIn(c.d)}</span></button><i><em></em></i></li>`).join("")}</ol>
        ${sxCtas(X, "inv")}</div></div></div>`]];

  /* ---------- the topics ---------- */
  const SXT = [
    ["Tall cards", "Every topic as a tall card; its film plays and its note slides in when you point", (X) => `<div class="sx-tc">${X.chap.map((c, i) => `<button type="button" class="sx-tc-i" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}
      <span class="sx-n">${pad2(i + 1)}</span><span class="sx-tc-c"><b>${esc(c.d.label)}</b><small>${mxIn(c.d)}</small><em>${esc(notes(c.d)[0] || "")}</em></span></button>`).join("")}</div>`],
    ["Names", "The topics in the middle over a film; point at one to see it behind", (X) => { const first = Math.max(0, X.chap.findIndex((c) => c.f));
      return `<div class="sx-nm" data-first="${first}">${X.chap.map((c, i) => `<span class="sx-nm-b${i === first ? " on" : ""}" data-nb="${i}">${img(c.c)}${c.f ? sxV(c.f) : ""}</span>`).join("")}
      <div class="sx-nm-l">${X.chap.map((c, i) => `<button type="button" data-nm="${i}" data-go="${sxGo(X, c.d)}"><b>${esc(c.d.label)}</b><small>${mxIn(c.d)}</small></button>`).join("")}</div></div>`; }],
    ["Bento", "One board that fits the screen; every topic about the same size", (X) => `<div class="sx-bt bal n${X.T.length}">${X.chap.map((c, i) => `<button type="button" class="sx-bt-i" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}
      <span class="sx-bt-c"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><em>${mxIn(c.d)}</em></span></button>`).join("")}</div>`],
    ["Index", "A numbered list; each topic shows three of its pictures in its row", (X) => `<div class="sx-ix sx-ix2">
      ${X.chap.map((c, i) => `<button type="button" class="sx-ix-r" data-go="${sxGo(X, c.d)}"><small>${pad2(i + 1)}</small><span class="sx-ix-n"><b>${esc(c.d.label)}</b><em>${esc(notes(c.d)[0] || "")}</em></span><span class="sx-ix-th">${sxPick(media(c.d), 3).map((m) => `<span>${img(m, { small: true })}</span>`).join("")}</span><span>${mxIn(c.d)}</span></button>`).join("")}</div>`]];

  /* ---------- the films ---------- */
  const sxFilms = (X) => X.films.length ? X.films : X.chap.map((c) => ({ m: c.c, d: c.d }));
  const SXF = [
    ["Feature", "One film full screen; it changes as you scroll, or point at the small ones", (X) => { const F = sxFilms(X);
      return `<div class="sx-ftw" style="--n:${F.length}"><div class="sx-ft" data-sxft>${F.map(({ m }, i) => `<div class="sx-ft-b${i ? "" : " on"}" data-fb="${i}">${sxM(m, false, i > 0)}</div>`).join("")}<div class="sx-shade"></div>
      <div class="sx-ft-c">${F.map(({ m, d }, i) => `<div class="sx-ft-t${i ? "" : " on"}" data-ft="${i}"><span class="sx-eb">${pad2(i + 1)} / ${pad2(F.length)} · ${esc(d.label)}</span><h2>${esc(m.caption)}</h2><button type="button" class="sx-link" data-sxlb="f${i}">Watch larger ${ico("arrow")}</button></div>`).join("")}</div>
      <div class="sx-ft-s">${F.map(({ m }, i) => `<button type="button" data-fs="${i}" class="${i ? "" : "on"}">${img(m, { small: true })}</button>`).join("")}</div></div></div>`; }],
    ["Side by side", "Every film in one row, playing as you scroll to them", (X) => `<div class="sx-fg n${sxFilms(X).length}">${sxFilms(X).map(({ m, d }, i) => `<button type="button" class="sx-fg-i" data-sxlb="f${i}">${sxM(m, true)}<span class="sx-fg-c"><small>${esc(d.label)}</small><b>${esc(m.caption)}</b></span></button>`).join("")}</div>`]];
  SXF.push(["Wall", "Every film in an even wall, each frame wide enough to read, playing as it comes into view", (X) => { const F = sxFilms(X);
    return `<div class="sx-fw n${F.length}">${F.map(({ m, d }, i) => `<button type="button" class="sx-fw-i" data-sxlb="f${i}">${sxM(m, true)}<span class="sx-fw-c"><small>${esc(d.label)}</small><b>${esc(m.caption)}</b></span><span class="sx-fw-p">${ico("play")}</span></button>`).join("")}</div>`; }]);
  /* what stays after Balu's notes; the numbers in the class names stay the original ones */
  const SXO = { hero: [3, 4], topics: [3, 4], films: [3, 1] };
  [["hero", SXH], ["topics", SXT], ["films", SXF]].forEach(([k, B]) => { const nb = SXO[k].map((i) => B[i - 1]); B.length = 0; B.push(...nb); });
  const SXL = { hero: SXH, topics: SXT, films: SXF };
  /* each section opens on its own variants: Production on Film, split, Bento and Feature; Offices on Film, split, peeks, Index and Feature */
  const SXDEF = { production: { hero: 1, topics: 1, films: 2 }, office: { hero: 2, topics: 1, films: 2 } };
  let sxCur = "production";
  const sxGet = (k) => { const d = (SXDEF[sxCur] || SXDEF.production)[k] || 1, n = +(((S.L.sx3 || {})[sxCur] || {})[k] || d); return n >= 1 && n <= SXL[k].length ? n : d; };
  const sxSet = (k, n) => { const N = SXL[k].length, all = S.L.sx3 || {}; S.L.sx3 = { ...all, [sxCur]: { ...(all[sxCur] || {}), [k]: ((n - 1 + N) % N) + 1 } }; save(); route();
    requestAnimationFrame(() => requestAnimationFrame(() => { const p2 = $("#main .page"), el = p2 && $("#sx-" + k, p2); if (p2 && el) p2.scrollTop = el.offsetTop; })); };

  /* ---------- the section home ---------- */
  function sxHome(sec) {
    sxCur = sec; const X = sxCtx(sec);
    const pg = page(SXS.map(([k]) => { const n = sxGet(k); return `<section class="sx-sec sx-${k} sx-${k}${SXO[k][n - 1]}" id="sx-${k}" data-sx="${k}">${SXL[k][n - 1][2](X)}</section>`; }).join(""), "sx-page");
    const items = { f: sxFilms(X), p: X.photos };
    pg.addEventListener("click", (e) => { const b = e.target.closest("[data-sxlb]"); if (!b) return;
      const t = b.dataset.sxlb[0], j = +b.dataset.sxlb.slice(1), L = items[t]; e.stopPropagation(); lightbox(L.map((x) => x.m), j, L.map((x) => x.d)); });
    requestAnimationFrame(() => sxWire(pg, X));
    sxBar(pg, "home");
    return pg; }

  function sxWire(pg, X) {
    watchFilms(pg);
    $$("[data-sxstory]", pg).forEach((r) => sxStory(r, X, { fixed: +r.dataset.fixed || 0 }));
    $$("[data-hf]", pg).forEach(hoverFilm);
    $$("[data-drag]", pg).forEach((r) => { shelfDrag(r); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { const a = r.scrollLeft; r.scrollBy({ left: e.deltaY }); if (r.scrollLeft !== a) e.preventDefault(); } }, { passive: false }); });
    /* accordion: the slice you point at opens */
    $$(".sx-ac", pg).forEach((a) => $$(".sx-ac-i", a).forEach((b) => b.addEventListener("pointerenter", () => $$(".sx-ac-i", a).forEach((x) => x.classList.toggle("on", x === b)))));
    /* names: a film plays behind from the start; the topic you point at takes over, leaving goes back */
    $$(".sx-nm", pg).forEach((w) => { const bg = $$("[data-nb]", w), nm = $$("[data-nm]", w), first = w.dataset.first;
      const to = (i, hov) => { w.classList.toggle("hov", hov); bg.forEach((x) => { const on = x.dataset.nb === i, v = $("video", x); x.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.play().then(() => x.classList.add("playing")).catch(() => {})) : v.pause(); });
        nm.forEach((x) => x.classList.toggle("on", hov && x.dataset.nm === i)); };
      nm.forEach((b) => b.addEventListener("pointerenter", () => to(b.dataset.nm, true)));
      $(".sx-nm-l", w).addEventListener("pointerleave", () => to(first, false));
      new IntersectionObserver(([e]) => { const v = $("[data-nb].on video", w); if (v) e.isIntersecting ? (v.preload = "auto", v.play().then(() => v.parentNode.classList.add("playing")).catch(() => {})) : v.pause(); }, { threshold: .25 }).observe(w); });
    /* index: a picture follows the pointer */
    $$(".sx-ix:not(.sx-ix2)", pg).forEach((w) => { const p = $(".sx-ix-p", w), ps = $$("[data-ixp]", w);
      $$("[data-ix]", w).forEach((r) => r.addEventListener("pointerenter", () => { w.classList.add("hov"); ps.forEach((x) => x.classList.toggle("on", x.dataset.ixp === r.dataset.ix)); }));
      w.addEventListener("pointermove", (e) => { const b = w.getBoundingClientRect(); p.style.transform = `translate(${e.clientX - b.left + 28}px, ${e.clientY - b.top - 120}px)`; });
      w.addEventListener("pointerleave", () => w.classList.remove("hov")); });
    /* feature film: the film in view changes as you scroll through the part; a small one jumps there */
    $$("[data-sxft]", pg).forEach((w) => { const wr = w.parentNode, N = $$("[data-fb]", w).length; let cur = "0";
      const to = (i) => { if (i === cur) return; cur = i; $$("[data-fb]", w).forEach((b) => { const on = b.dataset.fb === i, v = $("video", b); b.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.play().catch(() => {})) : v.pause(); });
        $$("[data-ft]", w).forEach((b) => b.classList.toggle("on", b.dataset.ft === i)); $$("[data-fs]", w).forEach((b) => b.classList.toggle("on", b.dataset.fs === i)); };
      const at = () => { const r = wr.getBoundingClientRect(), span = r.height - pg.clientHeight; if (span <= 0) return; const p = Math.min(.999, Math.max(0, -(r.top - pg.getBoundingClientRect().top) / span));
        w.style.setProperty("--ftp", p.toFixed(3)); to(String(Math.floor(p * N))); };
      let raf = 0; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; at(); }); }, { passive: true });
      $$("[data-fs]", w).forEach((b) => b.addEventListener("click", () => { const r = wr.getBoundingClientRect(), span = r.height - pg.clientHeight;
        pg.scrollTo({ top: pg.scrollTop + r.top - pg.getBoundingClientRect().top + span * (+b.dataset.fs + .5) / N, behavior: RM ? "auto" : "smooth" }); }));
      new IntersectionObserver(([e]) => { const v = $(".sx-ft-b.on video", w); if (v) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .3 }).observe(w); });
    /* theatre: step through */
    $$("[data-sxth]", pg).forEach((w) => { const F = $$("[data-tf]", w); let k = 0;
      const to = (i) => { k = (i + F.length) % F.length; F.forEach((f, j) => { const on = j === k, v = $("video", f); f.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.play().catch(() => {})) : v.pause(); }); $$("[data-tt]", w).forEach((t) => t.classList.toggle("on", +t.dataset.tt === k)); };
      $$("[data-tn]", w).forEach((b) => b.addEventListener("click", () => to(k + +b.dataset.tn)));
      new IntersectionObserver(([e]) => { const v = $(".sx-th-f.on video", w); if (v) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .3 }).observe(w); });
    /* spotlight: point at a small one */
    $$("[data-sxsp]", pg).forEach((w) => { let t = 0, k = 0; const S2 = $$("[data-ss]", w), to = (i) => { k = i; $$("[data-sb]", w).forEach((b) => b.classList.toggle("on", +b.dataset.sb === i)); $$("[data-st]", w).forEach((b) => b.classList.toggle("on", +b.dataset.st === i)); S2.forEach((b) => b.classList.toggle("on", +b.dataset.ss === i)); };
      S2.forEach((b) => b.addEventListener("pointerenter", () => to(+b.dataset.ss)));
      if (!RM) t = setInterval(() => { if (!w.isConnected) return clearInterval(t); if (!w.matches(":hover")) to((k + 1) % S2.length); }, 5000); });
    /* parts rise in gently as they arrive */
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: .12 });
    $$(".sx-sec", pg).forEach((s) => io.observe(s)); }

  /* ---------- the bar at the top: the part in view, its variant ---------- */
  function sxBar(pg, mode) {
    const bar = document.createElement("div"); bar.className = "hvbar sx-bar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Variants"); pg.append(bar);
    if (mode !== "home") { const [k, lab, L, get, set] = mode; const n = get(); bar.classList.add("sx-pgbar");
      bar.innerHTML = `<button type="button" class="hvb-s" data-sxsheet title="All variants"><small>Page</small><b>${esc(lab)}</b></button><span class="hvb-v"><button type="button" class="hvb-a" data-sxp="-1" aria-label="Previous variant">${ico("l")}</button><span class="hvb-n"><small>Variant ${fzT(L.findIndex((x) => x[0] === n) + 1)} / ${fzT(L.length)}</small><b>${esc((L.find((x) => x[0] === n) || L[0])[1])}</b></span><button type="button" class="hvb-a" data-sxp="1" aria-label="Next variant">${ico("r")}</button></span>`;
      bar.addEventListener("click", (e) => { const p = e.target.closest("[data-sxp]"); if (p) { const i = L.findIndex((x) => x[0] === n); return set(L[(i + +p.dataset.sxp + L.length) % L.length][0]); } if (e.target.closest("[data-sxsheet]")) sxSheet(); }); return; }
    const which = () => { const mid = pg.getBoundingClientRect().top + pg.clientHeight * .45; let best = "hero"; SXS.forEach(([k]) => { const e = $("#sx-" + k, pg); if (e && e.getBoundingClientRect().top < mid) best = k; }); return best; };
    let cur = ""; const draw = () => { const k = which(); if (k === cur) return; cur = k; const n = sxGet(k), lab = SXS.find((x) => x[0] === k)[1];
      bar.innerHTML = `<button type="button" class="hvb-s" data-sxsheet title="All variants"><small>Section</small><b>${lab}</b></button><span class="hvb-v"><button type="button" class="hvb-a" data-sxp="-1" aria-label="Previous variant">${ico("l")}</button><span class="hvb-n"><small>Variant ${fzT(n)} / ${fzT(SXL[k].length)}</small><b>${esc(SXL[k][n - 1][0])}</b></span><button type="button" class="hvb-a" data-sxp="1" aria-label="Next variant">${ico("r")}</button></span>`; };
    draw(); let raf = 0; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }, { passive: true });
    bar.addEventListener("click", (e) => { const p = e.target.closest("[data-sxp]"); if (p) return sxSet(cur, sxGet(cur) + +p.dataset.sxp); if (e.target.closest("[data-sxsheet]")) sxSheet(); }); }

  /* ---------- inner pages: everything, choose a topic, one topic ---------- */
  const SXV = [["grid", "Grid", "Columns at each photo's own shape that glide, trail and tilt a little as you scroll"], ["reels", "Reels", "One at a time at full height, snapping as you scroll"],
    ["squares", "Squares", "An even grid of squares, edge to edge"], ["bleed", "Full bleed", "One photo per screen, the caption over it"],
    ["uneven", "Uneven, with margins", "Each photo at its own shape, wide margins and gaps, captions underneath"], ["even", "Even, with margins", "One shape for every photo, wide margins, captions underneath"],
    ["edge", "Uneven, edge to edge", "Each photo at its own shape, filling the screen with a hairline gap"], ["frames", "Uneven frames", "Frames of three heights packed into columns, as in the product listing"]];
  const SXV_T = ["grid", "reels", "bleed", "uneven", "even", "edge"].map((k) => SXV.find((x) => x[0] === k));
  SXV_T[1] = ["reels", "Reels", "A feed: one after another at full height, scrolling smoothly without stops"];
  SXV.splice(0, SXV.length, ...["grid", "squares", "uneven", "even", "edge"].map((k) => SXV.find((x) => x[0] === k)));
  const SXC = [["cards3d", "Tilting cards", "Cards that tilt toward the pointer"], ["rooms", "Rooms", "Every topic fills the screen"],
    ["carousel", "Carousel", "A curved carousel on the page, no frame"]];
  const sxPV = (k, L) => { const v = (S.L.sxp || {})[k]; return L.some((x) => x[0] === v) ? v : L[0][0]; };
  const sxPS = (k) => (v) => { S.L.sxp = { ...(S.L.sxp || {}), [k]: v }; save(); route(); };

  const sxSquares = (L) => `<div class="sx-sq">${L.map(({ m, d }, j) => `<button type="button" class="mx-t sx-sq-i" data-j="${j}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video><span class="mx-film">${ico("play")}</span>` : ""}<span class="mx-cap"><i>${esc(d.label)}</i><b>${esc(m.caption)}</b></span></button>`).join("")}</div>`;
  const sxBleed = (L) => `<div class="sx-bl">${L.map(({ m, d }, j) => `<section class="sx-bl-s">${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` : img(m, { lazy: j > 1 })}
      <div class="sx-bl-t"><small>${pad2(j + 1)} / ${pad2(L.length)} · ${esc(d.label)}</small><b>${esc(m.caption)}</b><button type="button" class="mx-ro" data-j="${j}">${m.type === "video" ? "Watch larger" : "View larger"} ${ico("arrow")}</button></div></section>`).join("")}</div>`;
  /* ---------- flowing grids: columns built to the screen, a gentle rise as tiles arrive, silky scrolling ---------- */
  const SXFL = { grid: { c: [5, 4, 3, 2], cap: "over", fx: 1 }, uneven: { c: [3, 3, 2, 2], cap: "under" }, even: { c: [4, 4, 3, 2], ar: [[4, 5]], cap: "under" },
    edge: { c: [5, 4, 3, 2], cap: "over" }, frames: { c: [4, 4, 3, 2], ar: [[4, 5], [1, 1], [3, 4], [4, 5], [3, 4], [1, 1]], cap: "under" } };
  function sxFlow(pg, L, v, showTopic) { const C = SXFL[v], box = $(".sxf", pg); let n = 0;
    const colsFor = (W) => C.c[W >= 1500 ? 0 : W >= 1100 ? 1 : W >= 700 ? 2 : 3];
    const draw = () => { const W = box.clientWidth || pg.clientWidth; n = colsFor(W); const cols = Array.from({ length: n }, () => []), hs = new Array(n).fill(0);
      L.forEach(({ m, d }, j) => { const ar = C.ar ? C.ar[j % C.ar.length] : [m.w, m.h], i = C.ar && C.ar.length === 1 ? j % n : hs.indexOf(Math.min(...hs)); hs[i] += ar[1] / ar[0];
        cols[i].push(`<div class="sxf-c"><button type="button" class="mx-t sxf-i" data-j="${j}" style="--ar:${ar[0]}/${ar[1]}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video><span class="mx-film">${ico("play")}</span>` : ""}
          ${C.cap === "over" ? `<span class="mx-cap">${showTopic ? `<i>${esc(d.label)}</i>` : ""}<b>${esc(m.caption)}</b></span>` : ""}</button>${C.cap === "under" ? `<p class="sxf-cap">${showTopic ? `<small>${esc(d.label)}</small>` : ""}<span>${esc(m.caption)}</span></p>` : ""}</div>`); });
      box.style.setProperty("--n", n); box.innerHTML = cols.map((c, i) => `<div class="sxf-col" style="--ci:${i}">${c.join("")}</div>`).join("");
      watchFilms(box);
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -6% 0px" });
      $$(".sxf-c", box).forEach((c) => io.observe(c)); };
    requestAnimationFrame(draw);
    let rw = 0; new ResizeObserver(() => { const W = box.clientWidth; if (W && W !== rw) { const had = rw; rw = W; if (had && colsFor(W) !== n) draw(); } }).observe(box);
    silk(pg); if (RM) return;
    /* the columns trail behind fast scrolling and lean back a touch, then settle */
    let last = pg.scrollTop, vel = 0, raf = 0, lag = [], tilt = 0;
    const tick = () => { raf = 0; if (!pg.isConnected) return; const y = pg.scrollTop, cols = $$(".sxf-col", box), mid = (cols.length - 1) / 2; vel += (y - last - vel) * .2; last = y;
      tilt += (clampN(-vel * (C.fx ? .22 : 0), -7, 7) - tilt) * .14; let moving = Math.abs(vel) > .02 || Math.abs(tilt) > .02;
      cols.forEach((c, i) => { const t = clampN(vel * ((C.fx ? 1.1 : .6) + Math.abs(i - mid) * (C.fx ? .7 : .35)), -40, 40); lag[i] = (lag[i] || 0) + (t - (lag[i] || 0)) * .14; if (Math.abs(lag[i]) > .05) moving = true; else lag[i] = 0;
        c.style.transform = lag[i] || tilt ? `translate3d(0,${lag[i].toFixed(2)}px,0) rotateX(${tilt.toFixed(2)}deg)` : ""; });
      if (moving) raf = requestAnimationFrame(tick); };
    pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true }); }

  function sxContent(sec, L, barHtml, key, d) {
    const VL = d ? SXV_T : SXV, v = sxPV(key, VL); let pg;
    if (v === "reels") { S.L.mxv = v; pg = mxContent(sec, L, barHtml, key === "all" ? "mx-all" : "mx-topic"); pg.classList.add("sx-feed"); const rb = $(".mx-reels", pg); if (rb) silk(rb); }
    else { const flow = !!SXFL[v], body = flow ? `<div class="sxf sxf-${v}"></div>` : v === "squares" ? sxSquares(L) : sxBleed(L);
      pg = page(barHtml + body, `mx-page sx-in sx-v-${v}${flow ? " sxf-page" : ""}`);
      pg.addEventListener("click", (e) => { const t = e.target.closest(".mx-t, .mx-ro"); if (t) lightbox(L.map((x) => x.m), +t.dataset.j, L.map((x) => x.d)); });
      if (flow) sxFlow(pg, L, v, key === "all"); else watchFilms(pg); }
    sxBar(pg, [key, key === "all" ? "Explore all" : d.label, VL, () => v, sxPS(key)]); return pg; }

  function sxTopics(sec) { const v = sxPV("topics", SXC);
    if (v === "cards") { const pg = mxTopics(sec); sxBar(pg, ["topics", "By topic", SXC, () => v, sxPS("topics")]); return pg; }
    const h = mxBar(sec, [["By topic"]], { toggle: false }), fn = v === "cards3d" ? SL.cards : SL[v];
    const pg = fn(sec, h); pg.classList.add("mx-page", "sx-old", "sx-old-" + v);
    $$('[data-go^="#/place/"]', pg).forEach((b) => (b.dataset.go = b.dataset.go.replace("#/place/", `#/${sec}/`)));
    const wg = $("#wall-go", pg); if (wg) { wg.innerHTML = `Open topic ${ico("arrow")}`; wg.addEventListener("click", () => { if (wg.dataset.go) wg.dataset.go = wg.dataset.go.replace("#/place/", `#/${sec}/`); }, true); }
    sxBar(pg, ["topics", "By topic", SXC, () => v, sxPS("topics")]); return pg; }

  /* ---------- the corner sheet ---------- */
  function sxSheet() { const r = parse(), a = r.a, home = !a, sec = r.name === "place" ? (D[r.a] || PLACES[0]).sec : r.name; sxCur = sec;
    const lo = (on, attr, nm, d, i) => `<button type="button" class="lo${on ? " on" : ""}" ${attr} aria-pressed="${on}"><b>${i ? fzT(i) + " · " : ""}${esc(nm)}</b><small>${esc(d)}</small></button>`;
    const grp = (t, inner) => `<section class="hs-g"><h3>${t}</h3><div class="los">${inner}</div></section>`;
    const pgGrp = (t, k, L) => grp(t, L.map(([v, nm, d], i) => lo(sxPV(k, L) === v, `data-sxpv="${k}|${v}"`, nm, d, i + 1)).join(""));
    const body = (home ? SXS.map(([k, t]) => grp(t, SXL[k].map(([nm, d], i) => lo(sxGet(k) === i + 1, `data-sxo="${k}|${i + 1}"`, nm, d, i + 1)).join(""))).join("") : "")
      /* each page lists only its own variants: the home its sections, Explore all, By topic and a topic their own layouts */
      + (home ? "" : a === "all" ? pgGrp("Layout", "all", SXV) : a === "topics" ? pgGrp("Layout", "topics", SXC) : pgGrp("Layout", "topic", SXV_T))
      + `<section class="hs-g"><h3>Display</h3><button type="button" class="hs-sw${!NAV_OFF.on ? " on" : ""}" data-hs="nav" aria-pressed="${!NAV_OFF.on}"><span><b>Menu</b><small>Off: the cutandsold mark, top left, brings it back</small></span><i aria-hidden="true"></i></button></section>`;
    sheet({ title: home ? (MX_NAME[sec] || "Layout") : a === "all" ? "Explore all" : a === "topics" ? "By topic" : ((inSec(sec).find((x) => x.id === a) || {}).label || "A topic"), body, onClick: (e, w) => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.sxo) { const [k, n] = b.dataset.sxo.split("|"); sxSet(k, +n); $$(`[data-sxo^="${k}|"]`, w).forEach((q) => { const on = q === b; q.classList.toggle("on", on); q.setAttribute("aria-pressed", on); }); return; }
      if (b.dataset.sxpv) { const [k, v] = b.dataset.sxpv.split("|"); S.L.sxp = { ...(S.L.sxp || {}), [k]: v }; save();
        const here = (k === "all" && a === "all") || (k === "topics" && a === "topics") || (k === "topic" && a && a !== "all" && a !== "topics");
        if (here) route(); else go(k === "topic" ? `#/${sec}/${(inSec(sec)[0] || {}).id}` : `#/${sec}/${k}`);
        $$(`[data-sxpv^="${k}|"]`, w).forEach((q) => { const on = q === b; q.classList.toggle("on", on); q.setAttribute("aria-pressed", on); }); return; }
      if (b.dataset.hs === "nav") { NAV_OFF.on = !NAV_OFF.on; navMode(); renderNav(parse()); b.classList.toggle("on", !NAV_OFF.on); b.setAttribute("aria-pressed", !NAV_OFF.on); } } }); }

  /* ---------- routes ---------- */
  function sxSection(sec, r) {
    const a = r.a, T = inSec(sec);
    if (!a) return sxHome(sec);
    if (a === "topics") return sxTopics(sec);
    if (a === "all") { const L = mxAll(sec); return sxContent(sec, L, mxBar(sec, [["Explore all"]], { n: L.length, toggle: false }), "all"); }
    const d = T.find((x) => x.id === a); if (!d) return sxHome(sec);
    const L = media(d).map((m) => ({ m, d })), v = sxPV("topic", SXV_T);
    const intro = ["grid", "uneven", "even", "frames"].includes(v) ? `<header class="mx-intro"><span class="eyebrow">${pad2(T.indexOf(d) + 1)} / ${pad2(T.length)} · ${mxIn(d)}</span><h1>${esc(d.label)}</h1><div>${notes(d).map((n) => `<p>${esc(n)}</p>`).join("")}</div></header>` : "";
    return sxContent(sec, L, mxBar(sec, [["By topic", `#/${sec}/topics`], [d.label]], { chips: mxTopicChips(sec, d), n: L.length, toggle: false }) + intro, "topic", d); }
  P.production = (r) => sxSection("production", r); P.office = (r) => sxSection("office", r);
  P.place = (r) => { const d = D[r.a] || PLACES[0]; history.replaceState(history.state, "", `#/${d.sec}/${d.id}`); return sxSection(d.sec, { name: d.sec, a: d.id }); };
  /* the corner button and the menu: as on People, the menu starts tucked away here */
  const SX_R = ["production", "office", "place"];
  addEventListener("hashchange", () => requestAnimationFrame(() => root.classList.toggle("sxs-on", SX_R.includes(parse().name) && !parse().a)));
  requestAnimationFrame(() => root.classList.toggle("sxs-on", SX_R.includes(parse().name) && !parse().a));
