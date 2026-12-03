/* A1 Runway — one row of large garments walking past, right to left, at an easy pace. Scroll, swipe or drag to move
   along yourself; it picks up its own walk again when you stop. The piece at the centre is lit and slightly larger. */
(() => {
  const { LIST, h, img, Inspector, brand, ready, clamp, RM, SM } = P; const N = LIST.length, md = (k) => ((k % N) + N) % N;
  brand("Runway");
  const stage = h("main", { class: "a1", "aria-label": "Runway. Scroll or drag to move along." });
  const cap = h("div", { class: "a1-cap", "aria-live": "polite" }); const hint = h("p", { class: "a1-hint" }, "Scroll or drag to move along");
  document.body.append(stage, cap, hint);
  let W = 300, G = 30, x = 0, v = 0, pool = [], cur = -1, held = 0, hov = false, last = performance.now();
  function build() { const H = innerHeight - 170; W = Math.min(H * 0.8, innerWidth * (SM.matches ? 0.72 : 0.36)); G = W * 0.14;
    stage.textContent = ""; const n = Math.ceil(innerWidth / (W + G)) + 3;
    pool = Array.from({ length: n }, () => { const b = h("button", { class: "a1-c", type: "button", style: `width:${W}px;height:${W * 1.18}px` }), im = h("img", { alt: "", draggable: "false", decoding: "async" }); b.append(im);
      b.addEventListener("pointerenter", () => (hov = true)); b.addEventListener("pointerleave", () => (hov = false));
      b.addEventListener("click", () => { if (performance.now() - dragT < 220) return; Inspector.open(LIST, +b.dataset.i, b); }); stage.append(b); return { b, im, k: null }; });
    draw(); }
  function draw() { const step = W + G, cx = innerWidth / 2, first = Math.floor((x - cx) / step) - 1;
    let best = 1e9, bk = 0;
    pool.forEach((s, j) => { const k = first + j, i = md(k), left = k * step - x + cx - W / 2, c = left + W / 2 - cx, f = clamp(1 - Math.abs(c) / (W * 1.6), 0, 1), e = f * f * (3 - 2 * f);
      if (s.k !== k) { s.k = k; s.b.dataset.i = i; s.b.setAttribute("aria-label", `Open ${LIST[i].name}`); if (s.im.dataset.i !== String(i)) { s.im.src = LIST[i].src; s.im.dataset.i = i; } }
      s.b.style.transform = `translate3d(${left.toFixed(1)}px,-50%,0) scale(${(0.86 + e * 0.14).toFixed(4)})`; s.b.style.opacity = (0.42 + e * 0.58).toFixed(3);
      if (Math.abs(c) < best) { best = Math.abs(c); bk = i; } });
    if (bk !== cur) { cur = bk; const p = LIST[bk]; cap.textContent = ""; cap.append(h("small", {}, p.note.replace("Womens", "Women").replace("Mens", "Men")), h("b", {}, p.name)); } }
  function tick(now) { const dt = Math.min(64, now - last) / 1000; last = now;
    const walk = !RM.matches && !hov && !dn && now - held > 2500 && !Inspector.isOpen() && !document.hidden ? W * 0.11 : 0;
    v += (walk - v) * Math.min(1, dt * 2.5); x += v * dt; draw(); requestAnimationFrame(tick); }
  let dragT = 0; addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1);
    x += clamp(d, -160, 160) * 1.4; v = 0; held = performance.now(); hint.classList.add("off"); draw(); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => { dn = { x: e.clientX, x0: x, moved: false }; });
  addEventListener("pointermove", (e) => { if (!dn) return; const dx = e.clientX - dn.x; if (Math.abs(dx) > 6) dn.moved = true; if (dn.moved) { x = dn.x0 - dx; v = 0; draw(); } });
  addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); held = dragT; hint.classList.add("off"); } dn = null; });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "ArrowRight") { x += W + G; held = performance.now(); } if (e.key === "ArrowLeft") { x -= W + G; held = performance.now(); } });
  build(); addEventListener("resize", build); requestAnimationFrame(tick); ready();
})();
