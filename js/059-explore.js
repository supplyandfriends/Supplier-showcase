  /* =================== motion helpers shared by Library, Carousel and Explore =================== */
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
  const placeOfM = {}; PLACES.forEach((d) => media(d).forEach((m) => (placeOfM[m.id] = placeOfM[m.id] || d)));
  /* silky wheel: the page eases towards where the wheel points instead of jumping */
  const silk = (el) => { if (RM) return; let tgt = 0, cur = 0, raf = 0;
    const loop = () => { raf = 0; if (!el.isConnected) return; tgt = clampN(tgt, 0, el.scrollHeight - el.clientHeight); cur += (tgt - cur) * .11; if (Math.abs(tgt - cur) < .5) cur = tgt; el.scrollTop = cur; if (cur !== tgt) raf = requestAnimationFrame(loop); };
    el.addEventListener("wheel", (e) => { if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest(".tray-r,.cr,.pop")) return; e.preventDefault();
      if (!raf) tgt = cur = el.scrollTop; tgt = clampN(tgt + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? el.clientHeight : 1), 0, el.scrollHeight - el.clientHeight); if (!raf) raf = requestAnimationFrame(loop); }, { passive: false }); };
  /* columns trail a little behind fast scrolling, the outer ones more, then settle */
  const trail = (scroller, getCols) => { if (RM) return; let last = scroller.scrollTop, vel = 0, raf = 0, lag = [];
    const tick = () => { raf = 0; if (!scroller.isConnected) return; const y = scroller.scrollTop, cols = getCols(), mid = (cols.length - 1) / 2; vel += (y - last - vel) * .22; last = y;
      let moving = Math.abs(vel) > .02;
      cols.forEach((c, i) => { const t = clampN(vel * (.8 + Math.abs(i - mid) * .5), -28, 28); lag[i] = (lag[i] || 0) + (t - (lag[i] || 0)) * .16; if (Math.abs(lag[i]) > .05) moving = true; else lag[i] = 0; c.style.transform = lag[i] ? `translate3d(0,${lag[i].toFixed(2)}px,0)` : ""; });
      if (moving) raf = requestAnimationFrame(tick); };
    scroller.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true }); };

  /* =================== Library — the dark visual index: masonry, 14px gaps, silky trailing columns =================== */
  SL.library = (sec, h) => { const all = secMedia(sec);
    const pg = page(h + `<div class="chips" role="tablist"><button type="button" data-f="" aria-pressed="true">All <small>${all.length}</small></button>${inSec(sec).map((d) => `<button type="button" data-f="${d.id}" aria-pressed="false">${esc(d.label)} <small>${media(d).length}</small></button>`).join("")}</div>
      <div class="lx"></div>`, "lx-page");
    const box = $(".lx", pg); let L = all, n = 0;
    const colsFor = (W) => W >= 1600 ? 6 : W >= 1250 ? 5 : W >= 900 ? 4 : W >= 560 ? 3 : 2;
    const draw = () => { const W = box.clientWidth || pg.clientWidth; n = colsFor(W); box.style.setProperty("--g", (n >= 6 ? 10 : n >= 4 ? 14 : 10) + "px");
      const cols = Array.from({ length: n }, () => []), hs = new Array(n).fill(0);
      L.forEach((x, k) => { const i = hs.indexOf(Math.min(...hs)); hs[i] += x.m.h / x.m.w;
        cols[i].push(`<div class="lx-c${x.m.type === "video" ? " is-v" : ""}" style="--k:${k}"><button class="lx-i" type="button" data-i="${k}" style="--ar:${x.m.w}/${x.m.h}">${img(x.m)}${x.m.type === "video" ? vid(x.m) + `<span class="lx-film">Video</span>` : ""}</button><span class="lx-sh"></span><p class="lx-cap"><small>${esc(x.d.label)}</small>${esc(x.m.caption)}</p></div>`); });
      box.innerHTML = cols.map((c) => `<div class="lx-col">${c.join("")}</div>`).join("");
      $$(".lx-i", box).forEach((b) => { hoverFilm(b.parentNode); b.addEventListener("click", () => lightbox(L.map((x) => x.m), +b.dataset.i, L.map((x) => x.d))); }); };
    $$(".chips button", pg).forEach((b) => b.addEventListener("click", () => { $$(".chips button", pg).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); const f = b.dataset.f; L = f ? all.filter((x) => x.d.id === f) : all; draw(); }));
    requestAnimationFrame(draw);
    let rw = 0; new ResizeObserver(() => { const W = box.clientWidth; if (W && W !== rw) { const had = rw; rw = W; if (had && colsFor(W) !== n) draw(); } }).observe(box);
    silk(pg); trail(pg, () => $$(".lx-col", box));
    return pg; };

  /* =================== Carousel — an endless curved carousel; the panel takes its colours from the photo in front =================== */
  SL.carousel = (sec, h) => { const all = secMedia(sec), N = all.length, firsts = inSec(sec).map((d) => all.findIndex((x) => x.d === d));
    const pg = page(h + `<section class="cr" tabindex="0" aria-label="Carousel of ${esc(SEC[sec].title)} photos and films. Scroll, drag or use the arrow keys.">
        <canvas class="cr-bg" width="96" height="60" aria-hidden="true"></canvas><div class="cr-ring">${all.map((x, i) => `<button class="cr-card" type="button" data-i="${i}" aria-label="${esc(x.d.label)}: ${esc(x.m.caption)}">${img(x.m, { lazy: i > 6 && i < N - 6 })}${x.m.type === "video" ? vid(x.m) + filmTag : ""}</button>`).join("")}</div>
        <div class="cr-cap"><span class="eyebrow"></span><p></p></div>
        <div class="cr-bar"><button class="ib" type="button" data-d="-1" aria-label="Previous">${ico("l")}</button><div class="cr-pl">${inSec(sec).map((d, k) => `<button type="button" data-k="${k}">${esc(d.label)}</button>`).join("")}</div><span class="cr-n"></span><button class="ib" type="button" data-d="1" aria-label="Next">${ico("r")}</button></div></section>`, "fit cr-page");
    const st = $(".cr", pg), cards = $$(".cr-card", pg), bg = $(".cr-bg", pg), cx = bg.getContext("2d");
    let CW = 300, STEP = 320, W = 0, tgt = 0, cur = 0, raf = 0, k = -1, snapT = 0;
    /* palette per photo: three bands of the thumbnail, a little richer than the photo */
    const pal = new Array(N).fill(null), sc = document.createElement("canvas"); sc.width = sc.height = 24; const sx = sc.getContext("2d", { willReadFrequently: true });
    const hex = (c) => { const v = parseInt((c || "#666666").slice(1), 16); return [v >> 16, (v >> 8) & 255, v & 255]; };
    all.forEach((x, i) => { const im = new Image(); im.onload = () => { try { sx.drawImage(im, 0, 0, 24, 24); const dd = sx.getImageData(0, 0, 24, 24).data;
      const band = (y0, y1) => { let r = 0, g = 0, b = 0, c = 0; for (let y = y0; y < y1; y++) for (let q = 0; q < 24; q++) { const o = (y * 24 + q) * 4; r += dd[o]; g += dd[o + 1]; b += dd[o + 2]; c++; } const l = (r + g + b) / 3 / c; return [r / c, g / c, b / c].map((v) => clampN(l + (v - l) * 1.6, 0, 255)); };
      pal[i] = [band(0, 8), band(8, 16), band(16, 24)]; } catch (e) {} }; im.src = thumb(x.m); });
    let col = [[60, 60, 60], [40, 40, 40], [80, 80, 80]], goal = col, gRaf = 0;
    const paint = () => { gRaf = 0; let mv = false; col = col.map((c, j) => c.map((v, q) => { const nv = v + (goal[j][q] - v) * .06; if (Math.abs(goal[j][q] - nv) > .4) mv = true; return nv; }));
      const w = 96, hh = 60, rgb = (c, a) => `rgba(${c.map(Math.round).join(",")},${a})`; cx.fillStyle = rgb(col[1].map((v) => v * .35), 1); cx.fillRect(0, 0, w, hh);
      [[.22, .25, col[0]], [.8, .35, col[2]], [.5, .95, col[1]]].forEach(([px, py, c]) => { const g = cx.createRadialGradient(px * w, py * hh, 0, px * w, py * hh, w * .62); g.addColorStop(0, rgb(c, .95)); g.addColorStop(1, rgb(c, 0)); cx.fillStyle = g; cx.fillRect(0, 0, w, hh); });
      if (mv && pg.isConnected) gRaf = requestAnimationFrame(paint); };
    const tint = (pos) => { const a = ((Math.floor(pos) % N) + N) % N, b = (a + 1) % N, f = pos - Math.floor(pos), P2 = (i) => pal[i] || [0, 0, 0].map(() => hex(all[i].m.color));
      const pa = P2(a), pb = P2(b); goal = pa.map((c, j) => c.map((v, q) => v + (pb[j][q] - v) * f)); if (!gRaf) gRaf = requestAnimationFrame(paint); };
    const frame = () => { const pos = cur / STEP, half = N / 2;
      cards.forEach((c, i) => { let d = i - pos; d = ((d + half) % N + N) % N - half; const ad = Math.abs(d);
        if (ad > 7) { c.style.visibility = "hidden"; return; } c.style.visibility = "";
        const a = clampN(d, -6, 6), rot = RM ? 0 : -a * 14, z = RM ? 0 : -Math.pow(ad, 1.35) * CW * .32, tx = Math.sign(d) * (1 - Math.exp(-ad / 2.6)) * W * .5 + d * CW * .05;
        c.style.transform = `translate3d(${tx.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`; c.style.zIndex = String(100 - Math.round(ad * 10)); c.style.opacity = clampN(1.15 - ad * .17, 0, 1).toFixed(2); c.classList.toggle("is-front", ad < .5); });
      const nk = ((Math.round(pos) % N) + N) % N;
      if (nk !== k) { k = nk; const x = all[k]; $(".cr-cap .eyebrow", pg).textContent = x.d.label; $(".cr-cap p", pg).textContent = x.m.caption; $(".cr-n", pg).textContent = `${pad2(k + 1)} / ${pad2(N)}`;
        $$(".cr-pl button", pg).forEach((b) => b.setAttribute("aria-current", String(D[inSec(sec)[+b.dataset.k].id] === x.d)));
        cards.forEach((c, i) => { const v = $("video", c); if (!v) return; if (i === k) { v.preload = "auto"; v.play().then(() => c.classList.add("playing")).catch(() => {}); } else { v.pause(); c.classList.remove("playing"); } }); }
      tint(pos); };
    const loop = () => { raf = 0; if (!pg.isConnected) return; cur += (tgt - cur) * (RM ? 1 : .085); if (Math.abs(tgt - cur) < .05) cur = tgt; frame(); if (cur !== tgt || drag) raf = requestAnimationFrame(loop); };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); clearTimeout(snapT); snapT = setTimeout(() => { if (!drag) { tgt = Math.round(tgt / STEP) * STEP; kick2(); } }, 160); };
    const kick2 = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const goTo = (i) => { const pos = Math.round(tgt / STEP), cI = ((pos % N) + N) % N; let d = i - cI; if (d > N / 2) d -= N; if (d < -N / 2) d += N; tgt = (pos + d) * STEP; kick2(); };
    const layout = () => { W = st.clientWidth; const H = st.clientHeight; CW = clampN(Math.min(W * .22, (H - 170) / 1.3), 180, 340); STEP = CW * 1.08;
      cards.forEach((c) => { c.style.width = CW + "px"; c.style.height = CW * 1.3 + "px"; c.style.margin = `${-CW * .65}px 0 0 ${-CW / 2}px`; }); cur = tgt = Math.round(cur / (STEP || 1)) * STEP; frame(); };
    st.addEventListener("wheel", (e) => { e.preventDefault(); tgt += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : 1) * 1.1; kick(); }, { passive: false });
    let drag = null, moved = 0;
    st.addEventListener("pointerdown", (e) => { if (e.button !== 0 || e.target.closest(".cr-bar")) return; drag = { x: e.clientX, t: tgt, h: [[performance.now(), e.clientX]], mv: false }; });
    addEventListener("pointermove", (e) => { if (!drag || !pg.isConnected) return; const d = e.clientX - drag.x; if (!drag.mv && Math.abs(d) > 6) { drag.mv = true; st.classList.add("is-drag"); } if (drag.mv) { tgt = drag.t - d * 1.2; drag.h.push([performance.now(), e.clientX]); if (drag.h.length > 6) drag.h.shift(); kick2(); } });
    addEventListener("pointerup", () => { if (!drag) return; const d = drag; drag = null; st.classList.remove("is-drag"); if (d.mv) { moved = performance.now(); const [a, b] = [d.h[0], d.h[d.h.length - 1]]; tgt -= (b[1] - a[1]) / Math.max(16, b[0] - a[0]) * 420; kick(); } });
    cards.forEach((c, i) => c.addEventListener("click", () => { if (performance.now() - moved < 200) return; if (i !== k) return goTo(i); lightbox(all.map((x) => x.m), i, all.map((x) => x.d)); }));
    $$(".cr-bar [data-d]", pg).forEach((b) => b.addEventListener("click", () => { tgt = (Math.round(tgt / STEP) + +b.dataset.d) * STEP; kick2(); }));
    $$(".cr-pl button", pg).forEach((b) => b.addEventListener("click", () => goTo(firsts[+b.dataset.k])));
    pg._keys = (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { tgt = (Math.round(tgt / STEP) + (e.key === "ArrowRight" ? 1 : -1)) * STEP; kick2(); } if (e.key === "Enter" && document.activeElement === st) cards[k]?.click(); };
    new ResizeObserver(() => { if (st.clientWidth && st.clientWidth !== W) layout(); }).observe(st);
    requestAnimationFrame(() => { layout(); if (!RM) { cur = -STEP * 3; tgt = 0; kick2(); } });
    return pg; };

  /* =================== Explore — every photo and film, full screen, in its own tab (elastic columns) =================== */
  const exMix = (() => { const cats = [...new Set(MEDIA.map((m) => m.cat))], q = cats.map((c) => MEDIA.filter((m) => m.cat === c)), out = []; while (q.some((a) => a.length)) q.forEach((a) => a.length && out.push(a.shift())); return out; })();
  P.explore = () => { const EXDEF = { cols: 0, mode: "uneven", gap: 12 }, EX = S.ex = Object.assign({}, EXDEF, S.ex || {}); if (EX.cols && (EX.cols < 3 || EX.cols > 6)) EX.cols = 0;
    const pg = page(`<div class="ex-stage" tabindex="0" aria-label="Every photo and film from the factory. Scroll or drag; click any picture to open it."><div class="ex-grid"></div></div>
      <div class="ex-tl"><a class="ex-btn" href="#/home" aria-label="Home" title="Home">${ico("home")}</a><span class="ex-t"><b>Explore</b></span></div>
      <div class="ex-tr"><button class="ex-btn" type="button" data-ex="ctl" aria-label="Adjust the grid" aria-expanded="false" title="Adjust the grid">${ico("sliders")}</button>
        <div class="ex-panel" hidden><div class="ex-ph"><b>Grid</b><button class="ex-auto" type="button" data-ex="reset">Reset to default</button></div>
          <span class="eyebrow">Layout</span><div class="ex-seg"><button type="button" data-ex="even">${ico("even")}Even</button><button type="button" data-ex="uneven">${ico("uneven")}Uneven</button></div>
          <span class="eyebrow">Columns</span><div class="ex-cols">${["auto", 3, 4, 5, 6].map((c) => `<button type="button" data-ex="col" data-c="${c === "auto" ? 0 : c}">${c === "auto" ? "Auto" : c}</button>`).join("")}</div>
          <span class="eyebrow ex-gl">Gutter <b class="ex-gv"></b></span><input class="ex-gap" type="range" min="2" max="32" step="1" aria-label="Gutter size"></div></div>`, "ex");
    const stage = $(".ex-stage", pg), grid = $(".ex-grid", pg), panel = $(".ex-panel", pg), list = exMix;
    const autoCols = (w) => w >= 1700 ? 6 : w >= 1250 ? 5 : w >= 900 ? 4 : 3;
    const S2 = { y: 0, cols: [], last: performance.now() }; let tgt = 0, cur = 0, raf = 0, n = 0;
    const lagOf = (i, nn) => .45 + Math.abs(i - (nn - 1) / 2) * .2;
    function layout() { const W = innerWidth, H = innerHeight; n = EX.cols || autoCols(W); const g = EX.gap, p = 0, cw = (W - 2 * p - g * (n - 1)) / n, even = EX.mode === "even";
      grid.textContent = ""; S2.cols = [];
      for (let c = 0; c < n; c++) { let seq = list.filter((_, k) => k % n === c); const hOf = (m) => even ? cw * 5 / 4 : cw * m.h / m.w;
        let period = seq.reduce((s, m) => s + hOf(m) + g, 0); while (period < H + 400) { seq = seq.concat(seq); period *= 2; }
        const copies = Math.ceil((H + 400) / period) + 1, el = document.createElement("div"); el.className = "ex-col"; el.style.cssText = `left:${p + c * (cw + g)}px;width:${cw}px`;
        let html = ""; for (let r = 0; r < copies; r++) seq.forEach((m) => { html += `<button class="ex-i" type="button" data-id="${m.id}" style="height:${hOf(m).toFixed(1)}px;margin-bottom:${g}px"${r ? ' tabindex="-1" aria-hidden="true"' : ""}>${img(m, { small: cw < 340 })}${m.type === "video" ? filmTag : ""}</button>`; });
        el.innerHTML = html; grid.append(el); S2.cols.push({ el, period, lag: lagOf(c, n), y: S2.y, off: even ? (c % 2) * (cw * 5 / 4 + g) * .5 : c * 37 % 140 }); }
      $$("[data-ex=col]", pg).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.c === EX.cols))); $(".ex-gap", pg).value = EX.gap; $(".ex-gv", pg).textContent = EX.gap + " px";
      $$("[data-ex=even],[data-ex=uneven]", pg).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ex === EX.mode)));
      apply(); }
    function apply() { S2.cols.forEach((c) => { const yy = c.y + c.off, o = ((yy % c.period) + c.period) % c.period; c.el.style.transform = `translate3d(0,${(-o).toFixed(2)}px,0)`; }); }
    function loop(t) { raf = 0; if (!pg.isConnected) return; const dt = Math.min(.05, (t - S2.last) / 1000) || .016; S2.last = t;
      cur += (tgt - cur) * (RM ? 1 : 1 - Math.pow(1 - (drag ? .3 : .11), dt * 60)); if (Math.abs(tgt - cur) < .05) cur = tgt; S2.y = cur;
      let moving = cur !== tgt; S2.cols.forEach((c) => { const k = RM ? 1 : 1 - Math.exp(-dt / Math.max(.001, c.lag / 2.6)); c.y += (cur - c.y) * k; if (Math.abs(cur - c.y) < .05) c.y = cur; else moving = true; });
      apply(); if (moving || drag) raf = requestAnimationFrame(loop); }
    const kick = () => { if (!raf) { S2.last = performance.now(); raf = requestAnimationFrame(loop); } };
    stage.addEventListener("wheel", (e) => { e.preventDefault(); tgt += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1); kick(); }, { passive: false });
    let drag = null, moved = 0;
    stage.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; drag = { y: e.clientY, t: tgt, h: [[performance.now(), e.clientY]], mv: false }; });
    addEventListener("pointermove", (e) => { if (!drag || !pg.isConnected) return; const d = e.clientY - drag.y; if (!drag.mv && Math.abs(d) > 6) { drag.mv = true; stage.classList.add("is-drag"); } if (drag.mv) { tgt = drag.t - d * (e.pointerType === "touch" ? 1.2 : 1); drag.h.push([performance.now(), e.clientY]); if (drag.h.length > 6) drag.h.shift(); kick(); } });
    addEventListener("pointerup", () => { if (!drag) return; const d = drag; drag = null; setTimeout(() => stage.classList.remove("is-drag"), 0); if (d.mv) { moved = performance.now(); const [a, b] = [d.h[0], d.h[d.h.length - 1]]; tgt -= (b[1] - a[1]) / Math.max(16, b[0] - a[0]) * 420; kick(); } });
    grid.addEventListener("click", (e) => { const b = e.target.closest(".ex-i"); if (!b || performance.now() - moved < 200) return; const i = list.findIndex((m) => m.id === b.dataset.id); lightbox(list, i, list.map((m) => placeOfM[m.id] || null)); });
    const setEx = (o) => { Object.assign(EX, o); save(); layout(); };
    pg.addEventListener("click", (e) => { const b = e.target.closest("[data-ex]"); if (!b) { if (!e.target.closest(".ex-panel")) { panel.hidden = true; $("[data-ex=ctl]", pg).setAttribute("aria-expanded", "false"); } return; } const a = b.dataset.ex;
      if (a === "ctl") { panel.hidden = !panel.hidden; b.setAttribute("aria-expanded", String(!panel.hidden)); return; }
      if (a === "col") setEx({ cols: +b.dataset.c }); if (a === "reset") setEx({ ...EXDEF }); if (a === "even" || a === "uneven") setEx({ mode: a }); });
    let gT; $(".ex-gap", pg).addEventListener("input", (e) => { EX.gap = +e.target.value; $(".ex-gv", pg).textContent = EX.gap + " px"; clearTimeout(gT); gT = setTimeout(() => { save(); layout(); }, 50); });
    pg._keys = (e) => { const s = innerHeight * .6; if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); tgt += e.shiftKey ? -s : s; kick(); } if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); tgt -= s; kick(); } if (e.key === "Escape") { panel.hidden = true; } };
    let rt; const onR = () => { if (!pg.isConnected) return removeEventListener("resize", onR); clearTimeout(rt); rt = setTimeout(layout, 140); }; addEventListener("resize", onR);
    requestAnimationFrame(() => { layout(); stage.focus({ preventScroll: true }); if (!RM) setTimeout(() => { tgt += innerHeight * .35; kick(); }, 500); });
    return pg; };

  LAYOUTS.sec = [["rooms", "Rooms", "Every place fills the screen"], ["library", "Library", "Every photo in a silky masonry index"], ["carousel", "Carousel", "A curved carousel; the colour follows the photo in front"]];
