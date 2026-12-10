  /* =================== Production & Office: section layouts (only that section's places and photos) =================== */
  const dI = (d, i) => ({ d, i, n: pad2(i + 1), c: cover(d), v: d.video && M[d.video], cnt: media(d).length + " photos", ppl: crew(d) });
  const peopleDots = (ppl) => ppl.length ? `<span class="dots">${ppl.slice(0, 3).map((p) => face(p, "dot")).join("")}${ppl.length > 3 ? `<span class="dot more">+${ppl.length - 3}</span>` : ""}</span>` : "";
  const hoverFilm = (el) => { const v = $("video", el); if (!v || !HOVER) return; el.addEventListener("pointerenter", () => { v.preload = "auto"; v.play().then(() => el.classList.add("playing")).catch(() => {}); }); el.addEventListener("pointerleave", () => { v.pause(); el.classList.remove("playing"); }); };
  const SL = {};

  /* Rooms — the places fill the whole screen */
  SL.rooms = (sec, h) => { const X = inSec(sec).map(dI);
    const pg = page(h + `<div class="rooms n${X.length}">${X.map((x) => `<button class="room" type="button" data-go="#/place/${x.d.id}">${img(x.c, { lazy: false })}${x.v ? vid(x.v) : ""}
      <span class="room-t"><span class="eyebrow">${x.n}</span><b>${esc(x.d.label)}</b><small>${x.cnt}</small></span>${peopleDots(x.ppl)}${hasFilm(x.d) ? filmTag : ""}<span class="go">${ico("arrow")}</span></button>`).join("")}</div>`, "fit");
    $$(".room", pg).forEach(hoverFilm); return pg; };

  /* Cards — 3D cards that tilt toward the pointer */
  SL.cards = (sec, h) => { const X = inSec(sec).map(dI);
    const pg = page(h + `<div class="cards3d n${X.length}">${X.map((x) => `<button class="c3" type="button" data-go="#/place/${x.d.id}"><span class="c3-m">${img(x.c)}${x.v ? vid(x.v) : ""}</span><span class="c3-g"></span>
      <span class="c3-n">${x.n}</span>${hasFilm(x.d) ? filmTag : ""}<span class="c3-t"><b>${esc(x.d.label)}</b><small>${x.cnt}</small></span><span class="go">${ico("arrow")}</span></button>`).join("")}</div>`);
    $$(".c3", pg).forEach((c) => { hoverFilm(c); if (!HOVER || RM) return;
      c.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
        c.classList.add("live"); c.style.setProperty("--ry", (x * 10).toFixed(2) + "deg"); c.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg"); c.style.setProperty("--gx", (x + .5) * 100 + "%"); c.style.setProperty("--gy", (y + .5) * 100 + "%"); });
      c.addEventListener("pointerleave", () => { c.classList.remove("live"); ["--rx", "--ry"].forEach((k) => c.style.removeProperty(k)); }); });
    return pg; };

  /* Full screen — one place at a time; large navigation tabs along the bottom */
  SL.full = (sec, h) => { const X = inSec(sec).map(dI);
    const pg = page(`<div class="fs-bg">${X.map((x) => `<div class="fs-l" data-i="${x.i}">${img(x.c, { lazy: false })}${x.v ? vid(x.v) : ""}</div>`).join("")}</div>` + h +
      `<div class="fs-c"><span class="eyebrow" id="fs-n"></span><h2 id="fs-h"></h2><p id="fs-p"></p><button class="btn pri inv" type="button" id="fs-go">Enter ${ico("arrow")}</button></div>
       <div class="fs-tabs">${X.map((x) => `<button type="button" data-i="${x.i}">${img(x.c, { small: true })}<span><small>${x.n}</small><b>${esc(x.d.label)}</b></span><i></i></button>`).join("")}</div>`, "fs");
    let k = 0, t = 0;
    const show = (i) => { k = i; const x = X[i]; $$(".fs-l", pg).forEach((l) => { const on = +l.dataset.i === i, v = $("video", l); l.classList.toggle("on", on); if (v) on ? (v.preload = "auto", v.play().catch(() => {})) : v.pause(); });
      $$(".fs-tabs button", pg).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.i === i)));
      $("#fs-n", pg).textContent = `${x.n} of ${pad2(X.length)} · ${x.cnt}`; $("#fs-h", pg).textContent = x.d.label; $("#fs-p", pg).textContent = notes(x.d)[0]; $("#fs-go", pg).dataset.go = "#/place/" + x.d.id; };
    const auto = () => { clearInterval(t); t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if (!pg.matches(":hover") || !HOVER) show((k + 1) % X.length); }, 7000); };
    $$(".fs-tabs button", pg).forEach((b) => { b.addEventListener("pointerenter", () => { show(+b.dataset.i); auto(); }); b.addEventListener("focus", () => show(+b.dataset.i)); b.addEventListener("click", () => go("#/place/" + X[+b.dataset.i].d.id)); });
    pg._keys = (e) => { if (e.key === "ArrowRight") { show((k + 1) % X.length); auto(); } if (e.key === "ArrowLeft") { show((k - 1 + X.length) % X.length); auto(); } };
    show(0); auto(); return pg; };

  /* Editorial — wide margins, one place per row */
  SL.editorial = (sec, h) => page(h + `<div class="narrow">${inSec(sec).map(dI).map((x) => `<button class="ed${x.i % 2 ? " flip" : ""}" type="button" data-go="#/place/${x.d.id}"><span class="ed-m">${img(x.c)}</span>
      <span class="ed-t"><span class="eyebrow">${x.n} · ${x.cnt}</span><b>${esc(x.d.label)}</b><em>${esc(notes(x.d)[0])}</em>${peopleDots(x.ppl)}<span class="link">Enter ${ico("arrow")}</span></span></button>`).join("")}</div>`);

  /* Library — every photo of the section in one tight grid, filtered by place */
  SL.library = (sec, h) => { const all = secMedia(sec);
    const pg = page(h + `<div class="chips" role="tablist"><button type="button" data-f="" aria-pressed="true">All <small>${all.length}</small></button>${inSec(sec).map((d) => `<button type="button" data-f="${d.id}" aria-pressed="false">${esc(d.label)} <small>${media(d).length}</small></button>`).join("")}</div>
      <div class="lib"></div>`);
    const box = $(".lib", pg);
    const draw = (f) => { const L = f ? all.filter((x) => x.d.id === f) : all; box.innerHTML = L.map((x, i) => `<button class="lib-i" type="button" data-i="${i}" style="--ar:${x.m.w}/${x.m.h}">${img(x.m)}${x.m.type === "video" ? vid(x.m) + filmTag : ""}<span class="lib-c"><b>${esc(x.d.label)}</b>${esc(x.m.caption)}</span></button>`).join("");
      $$(".lib-i", box).forEach((b) => { hoverFilm(b); b.addEventListener("click", () => lightbox(L.map((x) => x.m), +b.dataset.i, L.map((x) => x.d))); }); };
    $$(".chips button", pg).forEach((b) => b.addEventListener("click", () => { $$(".chips button", pg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(b.dataset.f); }));
    draw(""); return pg; };

  /* Wall — the explainer stays in a narrow rail on the left while the photos scroll on the right */
  const wallRail = (d, L, i) => `<span class="eyebrow">${pad2(i + 1)} of ${pad2(L.length)}</span><h2>${esc(d.label)}</h2>${notes(d).map((n, k) => `<p class="${k ? "" : "lead"}">${esc(n)}</p>`).join("")}
      ${crew(d).length ? `<div class="rail-ppl">${crew(d).map((p) => `<button type="button" data-go="#/person/${p.id}">${face(p)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>` : ""}`;
  SL.wall = (sec, h) => { const L = inSec(sec);
    const pg = page(h + `<div class="wall"><aside class="wall-rail"><div class="wall-info"></div><div class="wall-steps">${L.map((d, i) => `<button type="button" data-i="${i}"><small>${pad2(i + 1)}</small>${esc(d.label)}</button>`).join("")}</div>
        <button class="btn" type="button" id="wall-go">Open place ${ico("arrow")}</button></aside>
      <div class="wall-main">${L.map((d, i) => `<section class="wall-sec" data-i="${i}"><header><span class="eyebrow">${pad2(i + 1)}</span><h3>${esc(d.label)}</h3></header><div class="tight">${media(d).map((m, j) => `<button type="button" data-p="${d.id}" data-j="${j}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` + filmTag : ""}</button>`).join("")}</div></section>`).join("")}</div></div>`);
    const setI = (i) => { $(".wall-info", pg).innerHTML = wallRail(L[i], L, i); $$(".wall-steps button", pg).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.i === i))); $("#wall-go", pg).dataset.go = "#/place/" + L[i].id; };
    setI(0); watchFilms(pg);
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setI(+v.target.dataset.i); }, { root: pg, rootMargin: "-30% 0px -60% 0px" });
    $$(".wall-sec", pg).forEach((s) => io.observe(s));
    $$(".wall-steps button", pg).forEach((b) => b.addEventListener("click", () => { const s = $(`.wall-sec[data-i="${b.dataset.i}"]`, pg); pg.scrollTo({ top: s.offsetTop - 80, behavior: RM ? "auto" : "smooth" }); }));
    $$(".tight button", pg).forEach((b) => b.addEventListener("click", () => { const d = D[b.dataset.p]; lightbox(media(d), +b.dataset.j, media(d).map(() => d)); }));
    return pg; };

  /* Sequence — every photo of the section regroups around the step you pick; play walks through the process */
  SL.morph = (sec, h) => { const L = inSec(sec), all = secMedia(sec);
    const pg = page(h + `<div class="mo"><div class="mo-bar"><button class="mo-play" type="button" aria-label="Play the sequence">${ico("play")}</button><div class="mo-steps"><button type="button" data-s="-1">Overview</button>${L.map((d, i) => `<button type="button" data-s="${i}"><small>${pad2(i + 1)}</small>${esc(d.label)}</button>`).join("")}</div></div>
      <div class="mo-stage"><div class="mo-cap"></div>${all.map((x, i) => `<button class="mo-i" type="button" data-i="${i}" data-p="${L.indexOf(x.d)}">${img(x.m, { small: true })}</button>`).join("")}</div></div>`, "fit");
    const stage = $(".mo-stage", pg), tiles = $$(".mo-i", pg); let step = -1, timer = 0;
    const place = (el, x, y, w, hh, o = 1) => { el.style.transform = `translate(${x}px, ${y}px)`; el.style.width = w + "px"; el.style.height = hh + "px"; el.style.opacity = o; };
    const layout = () => { const W = stage.clientWidth, H = stage.clientHeight, g = 6; if (!W) return;
      if (step < 0) { const n = all.length, cols = Math.max(4, Math.round(Math.sqrt(n * W / H))), rows = Math.ceil(n / cols), tw = (W - g * (cols - 1)) / cols, th = Math.min((H - g * (rows - 1)) / rows, tw * .8);
        const y0 = (H - (rows * th + (rows - 1) * g)) / 2; tiles.forEach((t, i) => { t.classList.remove("big"); place(t, (i % cols) * (tw + g), y0 + Math.floor(i / cols) * (th + g), tw, th); }); $(".mo-cap", pg).innerHTML = ""; return; }
      /* the chosen topic fills the stage (twelve at most, at an easy shape); the others step out of the way, no strip below */
      const mine = tiles.filter((t) => +t.dataset.p === step), on = mine.slice(0, 12), off = tiles.filter((t) => !on.includes(t));
      const capW = W > 900 ? 300 : 0, AW = W - capW - (capW ? 24 : 0), n = on.length;
      let cols = 1, bestD = 1e9; for (let c = 1; c <= Math.min(6, n); c++) { const r = Math.ceil(n / c), tw = (AW - g * (c - 1)) / c, th = (H - g * (r - 1)) / r, d = Math.abs(Math.log((tw / th) / 1.25)); if (d < bestD) { bestD = d; cols = c; } }
      const rows = Math.ceil(n / cols), tw = (AW - g * (cols - 1)) / cols, th = (H - g * (rows - 1)) / rows;
      on.forEach((t, i) => { t.classList.add("big"); place(t, capW + (capW ? 24 : 0) + (i % cols) * (tw + g), Math.floor(i / cols) * (th + g), tw, th); });
      off.forEach((t) => { t.classList.remove("big"); const x = parseFloat((t.style.transform.match(/translate\(([-\d.]+)px/) || [0, W / 2])[1]); place(t, x, H + 40, tw * .4, th * .4, 0); });
      pg.dataset.more = mine.length > on.length ? mine.length - on.length : "";
      const d = L[step]; $(".mo-cap", pg).innerHTML = `<span class="eyebrow">Step ${pad2(step + 1)} of ${pad2(L.length)}</span><h2>${esc(d.label)}</h2><p>${esc(notes(d)[0])}</p>${pg.dataset.more ? `<p class="mo-more">${on.length} of ${mine.length} shown</p>` : ""}<button class="link" type="button" data-go="#/place/${d.id}">Open ${esc(d.label.toLowerCase())} ${ico("arrow")}</button>`;
      $(".mo-cap", pg).style.width = capW ? capW + "px" : ""; };
    const setStep = (s) => { step = s; $$(".mo-steps button", pg).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.s === s))); layout(); };
    const stop = () => { clearInterval(timer); timer = 0; $(".mo-play", pg).innerHTML = ico("play"); };
    $(".mo-play", pg).addEventListener("click", () => { if (timer) return stop(); $(".mo-play", pg).innerHTML = ico("pause"); setStep((step + 1) % L.length); timer = setInterval(() => { if (!pg.isConnected) return stop(); setStep((step + 1) % L.length); }, 3600); });
    $$(".mo-steps button", pg).forEach((b) => b.addEventListener("click", () => { stop(); setStep(+b.dataset.s); }));
    tiles.forEach((t) => t.addEventListener("click", () => { const p = +t.dataset.p; if (p !== step) { stop(); return setStep(p); } const d = L[p], ms = media(d); lightbox(ms, ms.indexOf(all[+t.dataset.i].m), ms.map(() => d)); }));
    new ResizeObserver(layout).observe(stage); pg._keys = (e) => { if (e.key === "ArrowRight") { stop(); setStep(Math.min(L.length - 1, step + 1)); } if (e.key === "ArrowLeft") { stop(); setStep(Math.max(-1, step - 1)); } };
    requestAnimationFrame(() => setStep(-1)); return pg; };

  /* Atlas — a map of every photo. One transformed plane (GPU), small thumbnails while zoomed out,
     full images only for what is on screen once you zoom in; drag or two-finger scroll to pan, pinch / ctrl+scroll or +/− to zoom. */
  SL.atlas = (sec, h) => { const L = inSec(sec), CW = 760, G = 8;
    let html = "", X = 0, Y = 0, rowH = 0; const cl = [];
    L.forEach((d, i) => { const ms = media(d), cols = ms.length > 6 ? 4 : 3, tw = (CW - G * (cols - 1)) / cols, th = tw * .72, rows = Math.ceil(ms.length / cols), hh = 64 + rows * (th + G);
      if (i && i % 3 === 0) { X = 0; Y += rowH + 140; rowH = 0; } cl.push({ x: X, y: Y, w: CW, h: hh, d });
      html += `<section class="at-c" style="left:${X}px;top:${Y}px;width:${CW}px"><header><span class="eyebrow">${pad2(i + 1)}</span><b>${esc(d.label)}</b><button class="link" type="button" data-go="#/place/${d.id}">Open ${ico("arrow")}</button></header>
        <div class="at-g" style="grid-template-columns:repeat(${cols},1fr)">${ms.map((m, j) => `<button type="button" data-p="${d.id}" data-j="${j}" style="height:${th}px"><img src="${thumb(m)}" data-full="${still(m)}" alt="${esc(m.caption)}" decoding="async">${m.type === "video" ? filmTag : ""}</button>`).join("")}</div></section>`;
      X += CW + 140; rowH = Math.max(rowH, hh); });
    const WW = Math.max(...cl.map((c) => c.x + c.w)), WH = Math.max(...cl.map((c) => c.y + c.h));
    const pg = page(h + `<div class="atlas"><div class="at-plane" style="width:${WW}px;height:${WH}px">${html}</div>
      <div class="at-ui"><div class="at-places">${L.map((d, i) => `<button type="button" data-i="${i}">${esc(d.label)}</button>`).join("")}</div>
        <div class="at-zoom"><button type="button" data-z="-1" aria-label="Zoom out">${ico("minus")}</button><span id="at-pc">100%</span><button type="button" data-z="1" aria-label="Zoom in">${ico("plus")}</button><button type="button" data-z="0" aria-label="Fit everything">${ico("fit")}</button></div></div></div>`, "fit");
    const vp = $(".atlas", pg), plane = $(".at-plane", pg); let s = 1, tx = 0, ty = 0, raf = 0, anim = null;
    const apply = () => { plane.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`; $("#at-pc", pg).textContent = Math.round(s * 100) + "%"; vp.classList.toggle("near", s > .85); sharpen(); };
    let sh = 0; const sharpen = () => { clearTimeout(sh); if (s < .85) return; sh = setTimeout(() => { const r = vp.getBoundingClientRect(); $$("img[data-full]", plane).forEach((im) => { const b = im.getBoundingClientRect(); if (b.right > r.left && b.left < r.right && b.bottom > r.top && b.top < r.bottom) { im.src = im.dataset.full; im.removeAttribute("data-full"); } }); }, 140); };
    const clampS = (v) => Math.min(2.4, Math.max(.12, v));
    const fitTo = (bx, by, bw, bh, padd = 48) => { const W = vp.clientWidth, H = vp.clientHeight, ns = clampS(Math.min((W - padd * 2) / bw, (H - padd * 2 - 60) / bh)); return { s: ns, x: (W - bw * ns) / 2 - bx * ns, y: (H - 60 - bh * ns) / 2 - by * ns }; };
    const tween = (to, ms = 650) => { cancelAnimationFrame(raf); const from = { s, x: tx, y: ty }, t0 = performance.now(); if (RM) ms = 1;
      const tick = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); s = from.s + (to.s - from.s) * e; tx = from.x + (to.x - from.x) * e; ty = from.y + (to.y - from.y) * e; apply(); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); };
    const zoomAt = (f, cx, cy) => { const ns = clampS(s * f); tx = cx - (cx - tx) * (ns / s); ty = cy - (cy - ty) * (ns / s); s = ns; apply(); };
    vp.addEventListener("wheel", (e) => { e.preventDefault(); cancelAnimationFrame(raf); const r = vp.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * .01), e.clientX - r.left, e.clientY - r.top); else { tx -= e.deltaX; ty -= e.deltaY; apply(); } }, { passive: false });
    let drag = null, vx = 0, vy = 0, lt = 0, moved = false;
    vp.addEventListener("pointerdown", (e) => { if (e.target.closest(".at-ui")) return; cancelAnimationFrame(raf); drag = { x: e.clientX, y: e.clientY, tx, ty }; moved = false; vx = vy = 0; lt = performance.now(); drag.id = e.pointerId; });
    vp.addEventListener("pointermove", (e) => { if (!drag) return; const nx = drag.tx + e.clientX - drag.x, ny = drag.ty + e.clientY - drag.y, now = performance.now(), dt = Math.max(1, now - lt);
      vx = (nx - tx) / dt; vy = (ny - ty) / dt; lt = now; if (!moved && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 5) { moved = true; try { vp.setPointerCapture(drag.id); } catch (x) {} vp.classList.add("drag"); } tx = nx; ty = ny; apply(); });
    const up = () => { if (!drag) return; drag = null; vp.classList.remove("drag"); let ivx = vx * 16, ivy = vy * 16; const glide = () => { ivx *= .92; ivy *= .92; tx += ivx; ty += ivy; apply(); if (Math.abs(ivx) + Math.abs(ivy) > .4) raf = requestAnimationFrame(glide); }; if (!RM) raf = requestAnimationFrame(glide); };
    vp.addEventListener("pointerup", up); vp.addEventListener("pointercancel", up);
    plane.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); return; } const b = e.target.closest("[data-j]"); if (!b) return; const d = D[b.dataset.p]; lightbox(media(d), +b.dataset.j, media(d).map(() => d)); }, true);
    $$(".at-zoom button", pg).forEach((b) => b.addEventListener("click", () => { const z = +b.dataset.z; if (!z) return tween(fitTo(0, 0, WW, WH)); const W = vp.clientWidth / 2, H = vp.clientHeight / 2, ns = clampS(s * (z > 0 ? 1.4 : 1 / 1.4)); tween({ s: ns, x: W - (W - tx) * (ns / s), y: H - (H - ty) * (ns / s) }, 320); }));
    $$(".at-places button", pg).forEach((b) => b.addEventListener("click", () => { const c = cl[+b.dataset.i]; tween(fitTo(c.x, c.y, c.w, c.h, 64)); $$(".at-places button", pg).forEach((x) => x.setAttribute("aria-current", String(x === b))); }));
    requestAnimationFrame(() => { const f = fitTo(0, 0, WW, WH); s = f.s; tx = f.x; ty = f.y; apply(); });
    pg._keys = (e) => { const W = vp.clientWidth / 2, H = vp.clientHeight / 2; if (e.key === "+" || e.key === "=") zoomAt(1.25, W, H); if (e.key === "-") zoomAt(.8, W, H); if (e.key === "0") tween(fitTo(0, 0, WW, WH)); };
    return pg; };

  const sectionHome = (sec) => { const t = SEC[sec], v = curLayout("sec");
    const h = head({ crumb: [["Home", "#/home"], [t.title]], title: t.title, meta: `${inSec(sec).length} places`, right: layoutBtn("sec") });
    return SL[v](sec, h); };
  P.production = () => sectionHome("production"); P.office = () => sectionHome("office");
