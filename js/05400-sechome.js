  /* =================== Production and Offices, full screen ===================
     The section home works like the product home: full-screen parts, edge to edge, one after another as you
     scroll — the opening, the topics, the films, sneak peeks and the way on. Each part has its own variants;
     a bar at the top names the part in view and steps through them, and the corner sheet lists them all.
     The inner pages (everything, choose a topic, one topic) have their own variants, the earlier ones included. */
  const SXS = [["hero", "Opening"], ["topics", "Topics"], ["films", "Films"], ["peeks", "Sneak peeks"], ["next", "Explore"]];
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
  const SXH = [
    ["Story", "The topics told one after another, full screen; the name and the chapters over them", (X) => `<div class="sx-story" data-sxstory>${sxLayers(X)}${sxBars(X)}<div class="sx-shade"></div>
      <div class="sx-st-t">${sxHead(X)}<ol class="sx-st-l">${X.chap.map((c, i) => `<li data-ci="${i}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><i><em></em></i></li>`).join("")}</ol>${sxCtas(X, "inv")}</div>
      <button type="button" class="sx-sp" data-sk="-1" aria-label="Previous"></button><button type="button" class="sx-sp nx" data-sk="1" aria-label="Next"></button></div>`],
    ["Tabs", "One topic at a time behind; large tabs along the bottom, point to change", (X) => `<div class="sx-tabs" data-sxstory data-sxhover data-fixed="7000">${sxLayers(X, true)}<div class="sx-shade"></div>
      <div class="sx-tb-t"><span class="sx-eb">${X.no} / ${X.name}</span>${X.chap.map((c, i) => `<div class="sx-tb-c" data-i="${i}"><h2>${esc(c.d.label)}</h2><p>${esc(notes(c.d)[0] || "")}</p><button type="button" class="sx-link" data-go="${sxGo(X, c.d)}">Open ${esc(c.d.label.toLowerCase())} ${ico("arrow")}</button></div>`).join("")}</div>
      <div class="sx-tb-r">${X.chap.map((c, i) => `<button type="button" data-ci="${i}">${img(c.c, { small: true })}<span><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b></span><i><em></em></i></button>`).join("")}</div></div>`],
    ["Rooms", "The name in one room, every topic in the others; point at a room to play its film", (X) => `<div class="sx-rooms n${X.T.length + 1}"><div class="sx-rm sx-rm-t">${sxHead(X)}${sxCtas(X, "inv")}</div>
      ${X.chap.map((c, i) => `<button type="button" class="sx-rm" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}<span class="sx-rm-c"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><em>${mxIn(c.d)}</em></span><span class="sx-go">${ico("arrow")}</span></button>`).join("")}</div>`],
    ["Film row", "Every film playing side by side, the name across them", (X) => { const F = X.films.length ? X.films : X.chap.map((c) => ({ m: c.c, d: c.d }));
      return `<div class="sx-fr">${F.map(({ m, d }) => `<button type="button" class="sx-fr-i" data-go="${sxGo(X, d)}">${sxM(m, true)}<span class="sx-fr-c"><b>${esc(d.label)}</b><small>${esc(m.caption)}</small></span></button>`).join("")}
      <div class="sx-fr-t"><span class="sx-eb">${X.no} / ${X.name}</span><h1 class="sx-h1">${X.name}</h1><p class="sx-sub">${esc(X.sub)}</p>${sxCtas(X, "inv")}</div></div>`; }],
    ["Split", "Words and chapters on a light half; the topic you point at plays on the other", (X) => `<div class="sx-split" data-sxstory data-sxhover><div class="sx-sl">${sxHead(X)}
      <ol class="sx-sl-l">${X.chap.map((c, i) => `<li data-ci="${i}"><button type="button" data-go="${sxGo(X, c.d)}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><span>${mxIn(c.d)}</span></button><p>${esc(notes(c.d)[0] || "")}</p></li>`).join("")}</ol>${sxCtas(X)}</div>
      <div class="sx-sr">${sxLayers(X)}${sxBars(X)}</div></div>`],
    ["Big type", "The name in giant type, photos drifting slowly above it", (X) => { const P = sxPick(X.photos, 12);
      return `<div class="sx-big"><div class="sx-big-m"><div class="sx-mq">${[...P, ...P].map(({ m, d }, i) => `<button type="button" data-go="${sxGo(X, d)}" style="--ar:${m.w}/${m.h}" tabindex="${i < P.length ? 0 : -1}">${img(m)}<span>${esc(d.label)}</span></button>`).join("")}</div></div>
      <div class="sx-big-t"><h1>${X.name}</h1><div><span class="sx-eb">${X.no} / ${X.name}</span><p class="sx-sub">${esc(X.sub)}</p>${sxCtas(X)}</div></div></div>`; }]];

  /* ---------- the topics ---------- */
  const SXT = [
    ["Tall cards", "Every topic as a tall card; its film plays and its note slides in when you point", (X) => `<div class="sx-tc">${X.chap.map((c, i) => `<button type="button" class="sx-tc-i" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}
      <span class="sx-n">${pad2(i + 1)}</span><span class="sx-tc-c"><b>${esc(c.d.label)}</b><small>${mxIn(c.d)}</small><em>${esc(notes(c.d)[0] || "")}</em></span></button>`).join("")}</div>`],
    ["Accordion", "Tall slices side by side; the one you point at opens", (X) => `<div class="sx-ac">${X.chap.map((c, i) => `<button type="button" class="sx-ac-i${i ? "" : " on"}" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}
      <span class="sx-ac-v">${esc(c.d.label)}</span><span class="sx-ac-c"><small>${pad2(i + 1)} · ${mxIn(c.d)}</small><b>${esc(c.d.label)}</b><em>${esc(notes(c.d)[0] || "")}</em></span></button>`).join("")}</div>`],
    ["Names", "The topics in large type; point at one to see it behind", (X) => `<div class="sx-nm">${X.chap.map((c, i) => `<span class="sx-nm-b" data-nb="${i}">${img(c.c)}</span>`).join("")}
      <div class="sx-nm-l"><span class="sx-eb">Topics · ${X.T.length}</span>${X.chap.map((c, i) => `<button type="button" data-nm="${i}" data-go="${sxGo(X, c.d)}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><span>${mxIn(c.d)}</span></button>`).join("")}</div></div>`],
    ["Side by side", "Each topic on half the screen, its words on the other half", (X) => `<div class="sx-sb">${X.chap.map((c, i) => `<div class="sx-sb-r${i % 2 ? " flip" : ""}"><button type="button" class="sx-sb-m" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}</button>
      <div class="sx-sb-t"><span class="sx-eb">${pad2(i + 1)} / ${pad2(X.T.length)} · ${mxIn(c.d)}</span><h2>${esc(c.d.label)}</h2>${notes(c.d).map((n) => `<p>${esc(n)}</p>`).join("")}<button type="button" class="sx-link" data-go="${sxGo(X, c.d)}">Open ${esc(c.d.label.toLowerCase())} ${ico("arrow")}</button></div></div>`).join("")}</div>`],
    ["Bento", "One board that fits the screen: the first topic large, the rest around it", (X) => `<div class="sx-bt n${X.T.length}">${X.chap.map((c, i) => `<button type="button" class="sx-bt-i" data-go="${sxGo(X, c.d)}" data-hf>${img(c.c)}${c.f ? sxV(c.f) : ""}
      <span class="sx-bt-c"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><em>${mxIn(c.d)}</em></span></button>`).join("")}</div>`],
    ["Index", "A numbered list; a picture follows the pointer", (X) => `<div class="sx-ix"><div class="sx-ix-h"><span class="sx-eb">${X.name} · Topics</span><button type="button" class="sx-link" data-go="#/${X.sec}/topics">All topics ${ico("arrow")}</button></div>
      ${X.chap.map((c, i) => `<button type="button" class="sx-ix-r" data-go="${sxGo(X, c.d)}" data-ix="${i}"><small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><em>${esc(notes(c.d)[0] || "")}</em><span>${mxIn(c.d)}</span></button>`).join("")}
      <span class="sx-ix-p">${X.chap.map((c, i) => `<span data-ixp="${i}">${img(c.c)}</span>`).join("")}</span></div>`]];

  /* ---------- the films ---------- */
  const sxFilms = (X) => X.films.length ? X.films : X.chap.map((c) => ({ m: c.c, d: c.d }));
  const SXF = [
    ["Reel strip", "The films in one row at full height; drag sideways", (X) => `<div class="sx-rs" data-drag>${sxFilms(X).map(({ m, d }, i) => `<button type="button" class="sx-rs-i" data-sxlb="f${i}" style="--ar:${m.w}/${m.h}">${sxM(m, true)}
      <span class="sx-rs-c"><small>${esc(d.label)}</small><b>${esc(m.caption)}</b></span></button>`).join("")}<div class="sx-rs-t"><span class="sx-eb">Films · ${sxFilms(X).length}</span><h2>${X.name}<br>on film</h2></div></div>`],
    ["Feature", "One film full screen; point at the small ones to change it", (X) => { const F = sxFilms(X);
      return `<div class="sx-ft" data-sxft>${F.map(({ m }, i) => `<div class="sx-ft-b${i ? "" : " on"}" data-fb="${i}">${sxM(m, false, i > 0)}</div>`).join("")}<div class="sx-shade"></div>
      <div class="sx-ft-c">${F.map(({ m, d }, i) => `<div class="sx-ft-t${i ? "" : " on"}" data-ft="${i}"><span class="sx-eb">${pad2(i + 1)} / ${pad2(F.length)} · ${esc(d.label)}</span><h2>${esc(m.caption)}</h2><button type="button" class="sx-link" data-sxlb="f${i}">Watch larger ${ico("arrow")}</button></div>`).join("")}</div>
      <div class="sx-ft-s">${F.map(({ m }, i) => `<button type="button" data-fs="${i}" class="${i ? "" : "on"}">${img(m, { small: true })}</button>`).join("")}</div></div>`; }],
    ["Side by side", "Every film in one row, playing as you scroll to them", (X) => `<div class="sx-fg n${sxFilms(X).length}">${sxFilms(X).map(({ m, d }, i) => `<button type="button" class="sx-fg-i" data-sxlb="f${i}">${sxM(m, true)}<span class="sx-fg-c"><small>${esc(d.label)}</small><b>${esc(m.caption)}</b></span></button>`).join("")}</div>`],
    ["Theatre", "A dark room, one film large in the middle; step through them", (X) => { const F = sxFilms(X);
      return `<div class="sx-th" data-sxth><div class="sx-th-s">${F.map(({ m }, i) => `<div class="sx-th-f${i ? "" : " on"}" data-tf="${i}" style="--ar:${m.w}/${m.h};--r:${(m.h / m.w).toFixed(4)}">${sxM(m, false, i > 0)}</div>`).join("")}</div>
      <div class="sx-th-c">${F.map(({ m, d }, i) => `<div class="sx-th-t${i ? "" : " on"}" data-tt="${i}"><span class="sx-eb">${pad2(i + 1)} / ${pad2(F.length)}</span><h2>${esc(d.label)}</h2><p>${esc(m.caption)}</p></div>`).join("")}
      <div class="sx-th-n"><button type="button" data-tn="-1" aria-label="Previous film">${ico("l")}</button><button type="button" data-tn="1" aria-label="Next film">${ico("r")}</button></div></div></div>`; }],
    ["Deck", "The films fanned out like cards; point at one to bring it forward", (X) => { const F = sxFilms(X), n = F.length;
      return `<div class="sx-dk"><div class="sx-dk-h"><span class="sx-eb">Films · ${n}</span><h2>${X.name} on film</h2></div><div class="sx-dk-s">${F.map(({ m, d }, i) => { const o = i - (n - 1) / 2;
        return `<button type="button" class="sx-dk-i" data-sxlb="f${i}" data-hf style="--o:${o.toFixed(2)};--ar:${m.w}/${m.h}">${sxM(m)}<span class="sx-dk-c"><small>${esc(d.label)}</small><b>${esc(m.caption)}</b></span></button>`; }).join("")}</div></div>`; }]];

  /* ---------- sneak peeks ---------- */
  const sxPeek = (X, n) => sxPick(X.photos, n).map((x) => ({ ...x, j: X.photos.indexOf(x) }));
  const sxPk = (x, cls = "", extra = "") => `<button type="button" class="${cls}" data-sxlb="p${x.j}" ${extra}>${img(x.m)}<span class="sx-pc"><small>${esc(x.d.label)}</small><b>${esc(x.m.caption)}</b></span></button>`;
  const SXP = [
    ["Mosaic", "Twelve photos in one screen, edge to edge", (X) => `<div class="sx-mo">${sxPeek(X, 12).map((x, i) => sxPk(x, "sx-mo-i m" + i)).join("")}</div>`],
    ["Moving rows", "Two rows of photos drifting in opposite directions", (X) => { const P = sxPeek(X, 20), a = P.slice(0, 10), b = P.slice(10);
      return `<div class="sx-mr">${[a, b].map((R, k) => `<div class="sx-mr-r${k ? " rev" : ""}"><div class="sx-mr-t">${[...R, ...R].map((x) => sxPk(x, "sx-mr-i", `style="--ar:${x.m.w}/${x.m.h}"`)).join("")}</div></div>`).join("")}</div>`; }],
    ["Contact sheet", "Small squares in three rows, the whole section at a glance", (X) => `<div class="sx-cs">${sxPeek(X, 24).map((x) => sxPk(x, "sx-cs-i")).join("")}</div>`],
    ["Moodboard", "Photos of different sizes pinned up together", (X) => `<div class="sx-mb"><div class="sx-mb-h"><span class="sx-eb">Sneak peeks</span><h2>Inside ${X.name.toLowerCase()}</h2></div>${sxPeek(X, 9).map((x, i) => sxPk(x, "sx-mb-i b" + i)).join("")}</div>`],
    ["Strip", "Tall photos in one row at full height; drag sideways", (X) => `<div class="sx-ps" data-drag>${sxPeek(X, 14).map((x) => sxPk(x, "sx-ps-i", `style="--ar:${x.m.w}/${x.m.h}"`)).join("")}</div>`],
    ["Spotlight", "One photo large; point at the small ones to change it", (X) => { const P = sxPeek(X, 12);
      return `<div class="sx-sp2" data-sxsp>${P.map((x, i) => `<div class="sx-sp2-b${i ? "" : " on"}" data-sb="${i}">${img(x.m, { lazy: i > 0 })}</div>`).join("")}
      <div class="sx-sp2-r"><span class="sx-eb">Sneak peeks · ${X.photos.length} photos</span>${P.map((x, i) => `<div class="sx-sp2-t${i ? "" : " on"}" data-st="${i}"><h2>${esc(x.d.label)}</h2><p>${esc(x.m.caption)}</p></div>`).join("")}
        <div class="sx-sp2-g">${P.map((x, i) => `<button type="button" data-ss="${i}" data-sxlb="p${x.j}" class="${i ? "" : "on"}">${img(x.m, { small: true })}</button>`).join("")}</div></div></div>`; }]];

  /* ---------- the way on ---------- */
  const SXN = [
    ["Halves", "Explore all on one half, by topic on the other, each on its own pictures", (X) => { const P = sxPeek(X, 4);
      return `<div class="sx-hv"><button type="button" class="sx-hv-i" data-go="#/${X.sec}/all"><span class="sx-hv-g">${P.map((x) => img(x.m)).join("")}</span><span class="sx-hv-c"><small>${mxCount(X.all)}</small><b>Explore all</b>${ico("arrow")}</span></button>
      <button type="button" class="sx-hv-i" data-go="#/${X.sec}/topics">${img(X.chap[0].c)}<span class="sx-hv-c"><small>${X.T.length} topics</small><b>By topic</b>${ico("arrow")}</span></button></div>`; }],
    ["Big words", "Two lines in large type; a picture appears beside the one you point at", (X) => `<div class="sx-bw"><span class="sx-eb">${X.no} / ${X.name}</span>
      <button type="button" data-go="#/${X.sec}/all"><b>Explore all</b><small>${mxCount(X.all)}</small><span class="sx-bw-p">${img(sxPeek(X, 3)[1].m)}</span></button>
      <button type="button" data-go="#/${X.sec}/topics"><b>By topic</b><small>${X.T.length} topics</small><span class="sx-bw-p">${img(X.chap[1 % X.chap.length].c)}</span></button></div>`],
    ["Topic list", "Explore all on the left; every topic as a row on the right", (X) => `<div class="sx-tl"><div class="sx-tl-l">${sxHead(X)}${sxCtas(X)}</div><div class="sx-tl-r">${X.chap.map((c, i) => `<button type="button" data-go="${sxGo(X, c.d)}">${img(c.c, { small: true })}<small>${pad2(i + 1)}</small><b>${esc(c.d.label)}</b><span>${mxIn(c.d)}</span>${ico("arrow")}</button>`).join("")}</div></div>`],
    ["Film", "A film full screen behind, the two ways on over it", (X) => { const f = sxFilms(X)[0];
      return `<div class="sx-nf">${sxM(f.m, true)}<div class="sx-shade"></div><div class="sx-nf-t"><span class="sx-eb">${X.no} / ${X.name}</span><h2>See every photo and film</h2>${sxCtas(X, "inv")}</div></div>`; }],
    ["Two cards", "Two large cards, four pictures in each", (X) => `<div class="sx-2c">${[["all", "Explore all", mxCount(X.all), sxPeek(X, 4).map((x) => x.m)], ["topics", "By topic", `${X.T.length} topics`, X.chap.slice(0, 4).map((c) => c.c)]].map(([h, t, s, ms]) =>
      `<button type="button" class="sx-2c-i" data-go="#/${X.sec}/${h}"><span class="sx-2c-g">${ms.map((m) => img(m)).join("")}</span><span class="sx-2c-c"><b>${t}</b><small>${s}</small>${ico("arrow")}</span></button>`).join("")}</div>`]];

  const SXL = { hero: SXH, topics: SXT, films: SXF, peeks: SXP, next: SXN };
  const sxGet = (k) => { const n = +((S.L.sx || {})[k] || 1); return n >= 1 && n <= SXL[k].length ? n : 1; };
  const sxSet = (k, n) => { const N = SXL[k].length; S.L.sx = { ...(S.L.sx || {}), [k]: ((n - 1 + N) % N) + 1 }; save(); route();
    requestAnimationFrame(() => requestAnimationFrame(() => { const p2 = $("#main .page"), el = p2 && $("#sx-" + k, p2); if (p2 && el) p2.scrollTop = el.offsetTop; })); };

  /* ---------- the section home ---------- */
  function sxHome(sec) {
    const X = sxCtx(sec);
    const pg = page(SXS.map(([k]) => { const n = sxGet(k); return `<section class="sx-sec sx-${k} sx-${k}${n}" id="sx-${k}" data-sx="${k}">${SXL[k][n - 1][2](X)}</section>`; }).join(""), "sx-page");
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
    /* names: the topic you point at shows behind */
    $$(".sx-nm", pg).forEach((w) => { const bg = $$("[data-nb]", w); $$("[data-nm]", w).forEach((b) => { b.addEventListener("pointerenter", () => { w.classList.add("hov"); bg.forEach((x) => x.classList.toggle("on", x.dataset.nb === b.dataset.nm)); $$("[data-nm]", w).forEach((x) => x.classList.toggle("on", x === b)); });
      b.addEventListener("pointerleave", () => { w.classList.remove("hov"); bg.forEach((x) => x.classList.remove("on")); $$("[data-nm]", w).forEach((x) => x.classList.remove("on")); }); }); });
    /* index: a picture follows the pointer */
    $$(".sx-ix", pg).forEach((w) => { const p = $(".sx-ix-p", w), ps = $$("[data-ixp]", w);
      $$("[data-ix]", w).forEach((r) => r.addEventListener("pointerenter", () => { w.classList.add("hov"); ps.forEach((x) => x.classList.toggle("on", x.dataset.ixp === r.dataset.ix)); }));
      w.addEventListener("pointermove", (e) => { const b = w.getBoundingClientRect(); p.style.transform = `translate(${e.clientX - b.left + 28}px, ${e.clientY - b.top - 120}px)`; });
      w.addEventListener("pointerleave", () => w.classList.remove("hov")); });
    /* feature film: point at a small one */
    $$("[data-sxft]", pg).forEach((w) => { const to = (i) => { $$("[data-fb]", w).forEach((b) => { const on = b.dataset.fb === i, v = $("video", b); b.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.play().catch(() => {})) : v.pause(); });
        $$("[data-ft]", w).forEach((b) => b.classList.toggle("on", b.dataset.ft === i)); $$("[data-fs]", w).forEach((b) => b.classList.toggle("on", b.dataset.fs === i)); };
      $$("[data-fs]", w).forEach((b) => b.addEventListener("pointerenter", () => to(b.dataset.fs)));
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
  const SXV = [["grid", "Grid", "Every photo and film at its own shape"], ["reels", "Reels", "One at a time at full height, snapping as you scroll"], ["squares", "Squares", "An even grid of squares, edge to edge"],
    ["bleed", "Full bleed", "One photo per screen, the caption over it"], ["strip", "Film strip", "One at a time, large, with a strip to choose from"], ["rows", "Rows", "Tight rows of even height, edge to edge"]];
  const SXV_T = [...SXV, ["notes", "Wall with notes", "The topic's notes on the left, its photos on the right"]];
  const SXC = [["cards", "Tall cards", "Every topic as a tall card, side by side"], ["rooms", "Rooms", "Every topic fills the screen"], ["cards3d", "Tilting cards", "Cards that tilt toward the pointer"],
    ["full", "Full screen", "One topic at a time; large tabs along the bottom"], ["editorial", "Editorial", "Wide margins, one topic per row"], ["wall", "Wall", "Explainer on the left, photos on the right"],
    ["morph", "Morph", "The photos rearrange as you choose a topic"], ["atlas", "Atlas", "Every photo on one plane; zoom and pan"], ["carousel", "Carousel", "A curved carousel; the colour follows the photo in front"], ["library", "Library", "Every photo in a masonry index"]];
  const sxPV = (k, L) => { const v = (S.L.sxp || {})[k]; return L.some((x) => x[0] === v) ? v : L[0][0]; };
  const sxPS = (k) => (v) => { S.L.sxp = { ...(S.L.sxp || {}), [k]: v }; save(); route(); };

  const sxSquares = (L) => `<div class="sx-sq">${L.map(({ m, d }, j) => `<button type="button" class="mx-t sx-sq-i" data-j="${j}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video><span class="mx-film">${ico("play")}</span>` : ""}<span class="mx-cap"><i>${esc(d.label)}</i><b>${esc(m.caption)}</b></span></button>`).join("")}</div>`;
  const sxRows = (L) => `<div class="sx-rw">${L.map(({ m, d }, j) => `<button type="button" class="mx-t sx-rw-i" data-j="${j}" style="--w:${(m.w / m.h).toFixed(3)}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video><span class="mx-film">${ico("play")}</span>` : ""}<span class="mx-cap"><i>${esc(d.label)}</i><b>${esc(m.caption)}</b></span></button>`).join("")}<i class="sx-rw-end"></i></div>`;
  const sxBleed = (L) => `<div class="sx-bl">${L.map(({ m, d }, j) => `<section class="sx-bl-s">${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` : img(m, { lazy: j > 1 })}
      <div class="sx-bl-t"><small>${pad2(j + 1)} / ${pad2(L.length)} · ${esc(d.label)}</small><b>${esc(m.caption)}</b><button type="button" class="mx-ro" data-j="${j}">${m.type === "video" ? "Watch larger" : "View larger"} ${ico("arrow")}</button></div></section>`).join("")}</div>`;
  const sxStrip = (L) => `<div class="sx-fs"><div class="sx-fs-st"></div><div class="sx-fs-c"><small></small><b></b></div><div class="sx-fs-s">${L.map(({ m }, j) => `<button type="button" data-fj="${j}">${img(m, { small: true })}${m.type === "video" ? `<i>${ico("play")}</i>` : ""}</button>`).join("")}</div></div>`;
  function sxStripWire(pg, L) { const st = $(".sx-fs", pg); if (!st) return; let k = 0;
    const show = (j) => { k = (j + L.length) % L.length; const { m, d } = L[k];
      $(".sx-fs-st", pg).innerHTML = m.type === "video" ? `<video controls autoplay muted loop playsinline poster="${m.poster}" src="${m.src}"></video>` : `<img src="${m.src}" alt="${esc(m.caption)}">`;
      $(".sx-fs-c small", pg).textContent = `${pad2(k + 1)} / ${pad2(L.length)} · ${d.label}`; $(".sx-fs-c b", pg).textContent = m.caption;
      $$("[data-fj]", pg).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.fj === k))); $(`[data-fj="${k}"]`, pg)?.scrollIntoView({ block: "nearest", inline: "center", behavior: RM ? "auto" : "smooth" }); };
    $$("[data-fj]", pg).forEach((b) => b.addEventListener("click", () => show(+b.dataset.fj)));
    $(".sx-fs-st", pg).addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); if (e.target.tagName === "IMG") show(k + (e.clientX - r.left > r.width / 2 ? 1 : -1)); });
    pg._keys = (e) => { if (e.key === "ArrowRight") show(k + 1); if (e.key === "ArrowLeft") show(k - 1); }; show(0); }

  function sxContent(sec, L, barHtml, key, d) {
    const VL = d ? SXV_T : SXV, v = sxPV(key, VL);
    if (v === "notes" && d) { const h = barHtml; const pg = IN.wall(d, h); pg.classList.add("mx-page", "sx-in"); $$(".mt", pg).forEach((b) => b.addEventListener("click", () => lightbox(media(d), +b.dataset.j, media(d).map(() => d)))); watchFilms(pg); sxBar(pg, [key, d.label, VL, () => v, sxPS(key)]); return pg; }
    let pg;
    if (v === "grid" || v === "reels") { S.L.mxv = v; pg = mxContent(sec, L, barHtml, key === "all" ? "mx-all" : "mx-topic"); }
    else { const body = v === "squares" ? sxSquares(L) : v === "rows" ? sxRows(L) : v === "bleed" ? sxBleed(L) : sxStrip(L);
      pg = page(barHtml + body, `mx-page sx-in sx-v-${v}${v === "strip" ? " mx-on-reels" : ""}`);
      pg.addEventListener("click", (e) => { const t = e.target.closest(".mx-t, .mx-ro"); if (t) lightbox(L.map((x) => x.m), +t.dataset.j, L.map((x) => x.d)); });
      watchFilms(pg); if (v === "strip") sxStripWire(pg, L); }
    sxBar(pg, [key, key === "all" ? "Explore all" : d.label, VL, () => v, sxPS(key)]); return pg; }

  function sxTopics(sec) { const v = sxPV("topics", SXC);
    if (v === "cards") { const pg = mxTopics(sec); sxBar(pg, ["topics", "By topic", SXC, () => v, sxPS("topics")]); return pg; }
    const h = mxBar(sec, [["By topic"]], { toggle: false }), fn = v === "cards3d" ? SL.cards : SL[v];
    const pg = fn(sec, h); pg.classList.add("mx-page", "sx-old", "sx-old-" + v);
    $$('[data-go^="#/place/"]', pg).forEach((b) => (b.dataset.go = b.dataset.go.replace("#/place/", `#/${sec}/`)));
    sxBar(pg, ["topics", "By topic", SXC, () => v, sxPS("topics")]); return pg; }

  /* ---------- the corner sheet ---------- */
  function sxSheet() { const r = parse(), a = r.a, home = !a, sec = r.name === "place" ? (D[r.a] || PLACES[0]).sec : r.name;
    const lo = (on, attr, nm, d, i) => `<button type="button" class="lo${on ? " on" : ""}" ${attr} aria-pressed="${on}"><b>${i ? fzT(i) + " · " : ""}${esc(nm)}</b><small>${esc(d)}</small></button>`;
    const grp = (t, inner) => `<section class="hs-g"><h3>${t}</h3><div class="los">${inner}</div></section>`;
    const pgGrp = (t, k, L) => grp(t, L.map(([v, nm, d], i) => lo(sxPV(k, L) === v, `data-sxpv="${k}|${v}"`, nm, d, i + 1)).join(""));
    const body = (home ? SXS.map(([k, t]) => grp(t, SXL[k].map(([nm, d], i) => lo(sxGet(k) === i + 1, `data-sxo="${k}|${i + 1}"`, nm, d, i + 1)).join(""))).join("") : "")
      + pgGrp("Explore all", "all", SXV) + pgGrp("By topic", "topics", SXC) + pgGrp("A topic", "topic", SXV_T)
      + `<section class="hs-g"><h3>Display</h3><button type="button" class="hs-sw${!NAV_OFF.on ? " on" : ""}" data-hs="nav" aria-pressed="${!NAV_OFF.on}"><span><b>Menu</b><small>Off: the cutandsold mark, top left, brings it back</small></span><i aria-hidden="true"></i></button></section>`;
    sheet({ title: MX_NAME[sec] || "Layout", body, onClick: (e, w) => { const b = e.target.closest("button"); if (!b) return;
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
    const intro = v === "grid" ? `<header class="mx-intro"><span class="eyebrow">${pad2(T.indexOf(d) + 1)} / ${pad2(T.length)} · ${mxIn(d)}</span><h1>${esc(d.label)}</h1><div>${notes(d).map((n) => `<p>${esc(n)}</p>`).join("")}</div></header>` : "";
    return sxContent(sec, L, mxBar(sec, [["By topic", `#/${sec}/topics`], [d.label]], { chips: mxTopicChips(sec, d), n: L.length, toggle: false }) + intro, "topic", d); }
  P.production = (r) => sxSection("production", r); P.office = (r) => sxSection("office", r);
  P.place = (r) => { const d = D[r.a] || PLACES[0]; history.replaceState(history.state, "", `#/${d.sec}/${d.id}`); return sxSection(d.sec, { name: d.sec, a: d.id }); };
  /* the corner button and the menu: as on People, the menu starts tucked away here */
  const SX_R = ["production", "office", "place"];
  addEventListener("hashchange", () => requestAnimationFrame(() => root.classList.toggle("sxs-on", SX_R.includes(parse().name))));
  requestAnimationFrame(() => root.classList.toggle("sxs-on", SX_R.includes(parse().name)));
