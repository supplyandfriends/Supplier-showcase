  /* =================== Production and Offices: story home, all content, by topic ===================
     #/production            the section home: a story told in films and photos, chapter by chapter, with sneak peeks
     #/production/all        everything from the section, as a grid or as reels
     #/production/topics     choose a topic (the section's places)
     #/production/<place>    everything from one topic, as a grid or as reels
     The same for #/office. Captions, counts and notes all come from the site's own media and notes. */
  const MX_NAME = { production: "Production", office: "Offices" }, MX_NO = { production: "02", office: "03" };
  const mxView = () => S.L.mxv === "reels" ? "reels" : "grid";
  const mxFilm = (d) => (d.video && M[d.video]) || media(d).find((m) => m.type === "video");
  const mxAll = (sec) => { const seen = new Set(), out = [];
    inSec(sec).forEach((d) => media(d).forEach((m) => { if (seen.has(m.id)) return; seen.add(m.id); out.push({ m, d }); })); return out; };
  const mxCount = (L) => { const f = L.filter((x) => x.m.type === "video").length, p = L.length - f; return `${p} photo${p === 1 ? "" : "s"}${f ? ` · ${f} film${f === 1 ? "" : "s"}` : ""}`; };
  const mxIn = (d) => mxCount(media(d).map((m) => ({ m })));

  /* the bar along the top of every inner page */
  const mxBar = (sec, trail, { chips = "", n = 0, toggle = true } = {}) => `<header class="ph gph hbh mx-bar mx-bar2"><div class="gph-l"><button type="button" class="gnav gnav-back" data-gback aria-label="Back" title="Back">${ico("back")}</button>
      <nav class="mx-cr"><button type="button" data-go="#/${sec}">${MX_NAME[sec]}</button>${trail.slice(0, -1).map(([t, h]) => `<i>/</i><button type="button" data-go="${h}">${esc(t)}</button>`).join("")}</nav></div>
      <h1>${esc(trail[trail.length - 1][0])}</h1>
      <div class="ph-r">${n ? `<span class="hbh-n">${n} item${n === 1 ? "" : "s"}</span>` : ""}${toggle ? `<span class="mx-tg" role="group" aria-label="View"><button type="button" data-mxv="grid" aria-pressed="${mxView() === "grid"}">Grid</button><button type="button" data-mxv="reels" aria-pressed="${mxView() === "reels"}">Reels</button></span>` : ""}<button class="ib" type="button" data-sxlay aria-label="Layout" title="Layout">${ico("layout")}</button></div></header>
      ${chips ? `<nav class="mx-chips mx-chips2">${chips}</nav>` : ""}<button type="button" class="gnav gnav-menu gnav-fab" data-gmenu aria-label="Menu" title="Menu"><i></i><i></i></button>`;
  const mxTopicChips = (sec, cur) => inSec(sec).map((d) => `<button type="button" data-go="#/${sec}/${d.id}" aria-current="${d === cur}">${esc(d.label)}</button>`).join("");

  /* ---------- grid: every photo and film at its own shape ---------- */
  const mxGrid = (L, showTopic) => `<div class="mx-grid">${L.map(({ m, d }, j) => `<button type="button" class="mx-t" data-j="${j}" style="--ar:${m.w}/${m.h}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video><span class="mx-film">${ico("play")}</span>` : ""}
      <span class="mx-cap">${showTopic ? `<i>${esc(d.label)}</i>` : ""}<b>${esc(m.caption)}</b></span></button>`).join("")}</div>`;
  /* ---------- reels: one at a time, full height, snapping ---------- */
  const mxReels = (L, sec) => `<div class="mx-reels">${L.map(({ m, d }, j) => `<section class="mx-rl" data-j="${j}">
      <div class="mx-rf" style="--ar:${m.w}/${m.h};--r:${(m.h / m.w).toFixed(4)}">${m.type === "video" ? `<video muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` : img(m, { lazy: j > 1 })}</div>
      <div class="mx-ri"><span class="eyebrow">${pad2(j + 1)} / ${pad2(L.length)}</span><button type="button" class="mx-rt" data-go="#/${sec}/${d.id}">${esc(d.label)}</button><p>${esc(m.caption)}</p>
        <button type="button" class="mx-ro" data-j="${j}">${m.type === "video" ? "Watch larger" : "View larger"} ${ico("arrow")}</button></div></section>`).join("")}
      <div class="mx-rn"><button type="button" data-rn="-1" aria-label="Previous">${ico("arrow")}</button><button type="button" data-rn="1" aria-label="Next">${ico("arrow")}</button></div></div>`;

  function mxContent(sec, L, html, cls) {
    const reels = mxView() === "reels", pg = page(html + (reels ? mxReels(L, sec) : mxGrid(L, cls === "mx-all")), `mx-page ${cls}${reels ? " mx-on-reels" : ""}`);
    const open = (j) => lightbox(L.map((x) => x.m), j, L.map((x) => x.d));
    pg.addEventListener("click", (e) => { const v = e.target.closest("[data-mxv]"); if (v) { S.L.mxv = v.dataset.mxv; save(); route(); return; }
      const t = e.target.closest(".mx-t, .mx-ro"); if (t) open(+t.dataset.j); });
    if (!reels) { watchFilms(pg); return pg; }
    const box = $(".mx-reels", pg), rl = $$(".mx-rl", pg);
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = $("video", e.target); e.target.classList.toggle("on", e.isIntersecting);
      if (v) { if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); } }), { root: box, threshold: .6 });
    rl.forEach((s) => io.observe(s));
    const step = (k) => box.scrollBy({ top: k * box.clientHeight, behavior: RM ? "auto" : "smooth" });
    $$("[data-rn]", pg).forEach((b) => b.addEventListener("click", () => step(+b.dataset.rn)));
    pg._keys = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); step(-1); } };
    return pg; }

  /* ---------- the section home: story-led films, sneak peeks ---------- */
  function mxHome(sec) {
    const T = inSec(sec), all = mxAll(sec);
    const chap = T.map((d) => { const f = mxFilm(d); return { d, f, ph: f ? [] : media(d).filter((m) => m.type !== "video").slice(0, 3) }; });
    const peeks = T.map((d) => { const ms = media(d).filter((m) => m.type !== "video"); return { d, m: ms[Math.min(ms.length - 1, 2)] || ms[0] }; }).filter((x) => x.m);
    const pg = page(`<div class="mx-home">
      <div class="mx-story" tabindex="0" aria-label="${MX_NAME[sec]} story">
        <div class="mx-bars">${chap.map((c, i) => `<i data-i="${i}"><b></b></i>`).join("")}</div>
        ${chap.map((c, i) => `<div class="mx-ch" data-i="${i}">${c.f ? `<video muted playsinline preload="${i ? "none" : "auto"}" poster="${c.f.poster}" src="${c.f.src}"></video>` : c.ph.map((m, k) => `<span class="mx-kb" data-k="${k}">${img(m, { lazy: i > 0 })}</span>`).join("")}
          <span class="mx-sc"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><em>${esc((c.f || c.ph[0] || {}).caption || "")}</em></span></div>`).join("")}
        <button type="button" class="mx-sp" data-sk="-1" aria-label="Previous chapter"></button><button type="button" class="mx-sp nx" data-sk="1" aria-label="Next chapter"></button>
      </div>
      <div class="mx-side">
        <span class="eyebrow">${MX_NO[sec]} / ${MX_NAME[sec]}</span>
        <h1>${MX_NAME[sec]}</h1>
        <p class="mx-sub">${esc(SEC[sec].sub)}</p>
        <ol class="mx-chl">${chap.map((c, i) => `<li><button type="button" data-ci="${i}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><span>${mxIn(c.d)}</span></button><p>${esc(notes(c.d)[0] || "")}</p></li>`).join("")}</ol>
        <div class="mx-ctas"><button type="button" class="mx-cta" data-go="#/${sec}/all"><b>Explore all</b><small>${mxCount(all)}</small>${ico("arrow")}</button>
          <button type="button" class="mx-cta" data-go="#/${sec}/topics"><b>By topic</b><small>${T.length} topics</small>${ico("arrow")}</button></div>
        <div class="mx-pk"><span class="eyebrow">Sneak peeks</span><div>${peeks.map((x) => `<button type="button" data-go="#/${sec}/${x.d.id}" title="${esc(x.d.label)}">${img(x.m, { small: true })}<span>${esc(x.d.label)}</span></button>`).join("")}</div></div>
      </div></div>`, "mx-page mx-hp");
    /* the story player */
    const st = $(".mx-story", pg), CH = $$(".mx-ch", pg), BR = $$(".mx-bars i", pg), LI = $$(".mx-chl li", pg);
    let k = -1, t0 = 0, dur = 7000, raf = 0, held = false, heldAt = 0, kb = 0;
    const show = (i) => { k = (i + chap.length) % chap.length; const c = chap[k];
      CH.forEach((el, j) => { el.classList.toggle("on", j === k); const v = $("video", el); if (v && j !== k) v.pause(); });
      BR.forEach((b, j) => b.classList.toggle("done", j < k)); LI.forEach((l, j) => l.classList.toggle("on", j === k));
      const v = $("video", CH[k]); t0 = performance.now(); kb = 0;
      if (v) { v.preload = "auto"; v.currentTime = 0; v.play().catch(() => {}); dur = 9000; const set = () => { if (isFinite(v.duration) && v.duration > 1) dur = Math.min(15000, v.duration * 1000); }; set(); v.onloadedmetadata = set; }
      else { dur = 2600 * Math.max(1, c.ph.length); $$(".mx-kb", CH[k]).forEach((s, j) => s.classList.toggle("on", j === 0)); } };
    const tick = (now) => { if (!pg.isConnected) return; raf = requestAnimationFrame(tick); if (held) return;
      const p = Math.min(1, (now - t0) / dur); const b = $("b", BR[k]); if (b) b.style.transform = `scaleX(${p})`;
      const c = chap[k]; if (!c.f && c.ph.length > 1) { const n = Math.min(c.ph.length - 1, Math.floor(p * c.ph.length)); if (n !== kb) { kb = n; $$(".mx-kb", CH[k]).forEach((s, j) => s.classList.toggle("on", j === n)); } }
      if (p >= 1) { $("b", BR[k]).style.transform = ""; show(k + 1); } };
    const jump = (i) => { $$(".mx-bars b", pg).forEach((b) => (b.style.transform = "")); show(i); };
    $$("[data-sk]", pg).forEach((b) => b.addEventListener("click", () => jump(k + +b.dataset.sk)));
    $$("[data-ci]", pg).forEach((b) => b.addEventListener("click", () => jump(+b.dataset.ci)));
    st.addEventListener("pointerdown", () => { held = true; heldAt = performance.now(); const v = $("video", CH[k]); if (v) v.pause(); });
    const release = () => { if (!held) return; held = false; t0 += performance.now() - heldAt; const v = $("video", CH[k]); if (v) v.play().catch(() => {}); };
    st.addEventListener("pointerup", release); st.addEventListener("pointerleave", release);
    pg._keys = (e) => { if (e.key === "ArrowRight") jump(k + 1); if (e.key === "ArrowLeft") jump(k - 1); };
    show(0); raf = requestAnimationFrame(tick);
    return pg; }

  /* ---------- choose a topic ---------- */
  function mxTopics(sec) { const T = inSec(sec);
    const pg = page(mxBar(sec, [["By topic"]], { toggle: false }) + `<div class="mx-tp n${T.length}">${T.map((d, i) => { const c = cover(d), f = mxFilm(d);
      return `<button type="button" class="mx-tc" data-go="#/${sec}/${d.id}">${c ? img(c, { lazy: false }) : ""}${f ? vid(f) : ""}<span class="mx-tn">${pad2(i + 1)}</span>
        <span class="mx-tt"><b>${esc(d.label)}</b><small>${mxIn(d)}</small><em>${esc(notes(d)[0] || "")}</em></span></button>`; }).join("")}</div>`, "mx-page mx-tpg");
    $$(".mx-tc", pg).forEach(hoverFilm); return pg; }

  function mxSection(sec, r) {
    const a = r.a, T = inSec(sec);
    if (!a) return mxHome(sec);
    if (a === "topics") return mxTopics(sec);
    if (a === "all") { const L = mxAll(sec); return mxContent(sec, L, mxBar(sec, [["Explore all"]], { n: L.length }), "mx-all"); }
    const d = T.find((x) => x.id === a); if (!d) return mxHome(sec);
    const L = media(d).map((m) => ({ m, d }));
    const intro = mxView() === "grid" ? `<header class="mx-intro"><span class="eyebrow">${pad2(T.indexOf(d) + 1)} / ${pad2(T.length)} · ${mxIn(d)}</span><h1>${esc(d.label)}</h1><div>${notes(d).map((n) => `<p>${esc(n)}</p>`).join("")}</div></header>` : "";
    return mxContent(sec, L, mxBar(sec, [["By topic", `#/${sec}/topics`], [d.label]], { chips: mxTopicChips(sec, d), n: L.length }) + intro, "mx-topic"); }
  P.production = (r) => mxSection("production", r); P.office = (r) => mxSection("office", r);
  /* the places' own pages now lead to their topic page */
  P.place = (r) => { const d = D[r.a] || PLACES[0]; history.replaceState(history.state, "", `#/${d.sec}/${d.id}`); return mxSection(d.sec, { name: d.sec, a: d.id }); };
  OPEN.push("production", "office", "place");
