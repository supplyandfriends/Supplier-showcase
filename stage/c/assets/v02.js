/* 02 Ring — the collection on a rainbow arc that spreads left and right. The piece at the top of the arc is shown
   large in the middle. Scroll, drag or use the arrow keys to move along; there is no count to set. */
(() => {
  const { LIST, h, img, Inspector, brand, ready, clamp, RM, SM } = P;
  brand("Ring");
  const N = LIST.length, md = (k) => ((k % N) + N) % N;
  const stage = h("main", { class: "s2", "aria-label": "Products on an arc. Scroll or drag to move through them." });
  const hero = h("button", { class: "s2-h", type: "button" }), heroIm = h("img", { alt: "", draggable: "false", decoding: "async" }); hero.append(heroIm);
  const lab = h("div", { class: "s2-lab", "aria-live": "polite" });
  const hint = h("p", { class: "s2-hint" }, "Scroll or drag to see more");
  stage.append(hero); document.body.append(stage, lab, hint);
  const SL = SM.matches ? 11 : 15, A = Math.PI / (SL - 1), HALF = (SL - 1) / 2 + 1;
  const pool = Array.from({ length: HALF * 2 + 1 }, () => { const b = h("button", { class: "s2-c", type: "button" }), im = h("img", { alt: "", draggable: "false", decoding: "async" }); b.append(im); stage.append(b); b.addEventListener("click", () => { if (performance.now() - dragT < 220) return; tgt = +b.dataset.k; kick(); idle = performance.now(); }); return { b, im, k: null }; });
  let cur = 0, tgt = 0, raf = 0, R = 400, cx = 0, cy = 0, W = 100, dragT = 0, idle = 0, shown = -1;
  function size() { const vw = innerWidth, vh = innerHeight;
    R = SM.matches ? vw * 0.66 : Math.min(vw * 0.45, vh * 0.6); const top = SM.matches ? vh * 0.16 : vh * 0.2; cx = vw / 2; cy = top + R;
    W = 2 * R * Math.sin(A / 2) * 0.9; pool.forEach(({ b }) => { b.style.width = `${W}px`; b.style.height = `${W * 1.2}px`; });
    const hh = Math.min(R * 0.86, cy - top - W * 1.1), hw = hh * 0.86; Object.assign(hero.style, { width: `${hw}px`, height: `${hh}px`, left: `${cx - hw / 2}px`, top: `${cy - hh - (SM.matches ? 0 : 6)}px` });
    lab.style.top = `${cy + 22}px`; draw(); }
  function draw() { const base = Math.round(cur);
    pool.forEach((s, j) => { const k = base - HALF + j, d = k - cur, th = d * A, i = md(k), p = LIST[i];
      if (s.k !== k) { s.k = k; s.b.dataset.k = k; if (s.im.dataset.i !== String(i)) { s.im.src = p.thumb; s.im.dataset.i = i; } s.b.setAttribute("aria-label", `Bring ${p.name} to the top`); }
      const vis = Math.abs(th) <= Math.PI / 2 + A * 0.6, e = clamp(1 - Math.abs(th) / (Math.PI / 2 + A * 0.6), 0, 1);
      s.b.style.visibility = vis ? "" : "hidden"; if (!vis) return;
      const x = cx + R * Math.sin(th), y = cy - R * Math.cos(th);
      s.b.style.transform = `translate(${(x - W / 2).toFixed(1)}px,${(y - W * 0.6).toFixed(1)}px) rotate(${(th * 180 / Math.PI).toFixed(2)}deg) scale(${(0.82 + 0.3 * Math.max(0, 1 - Math.abs(d) * 1.2)).toFixed(3)})`;
      s.b.style.opacity = (0.25 + 0.75 * Math.pow(e, 0.6)).toFixed(3); s.b.classList.toggle("on", Math.abs(d) < 0.5); });
    const i = md(base); if (i !== shown) { shown = i; const p = LIST[i]; heroIm.src = p.src; heroIm.alt = p.name; hero.setAttribute("aria-label", `Open ${p.name}`);
      if (!RM.matches) heroIm.animate([{ opacity: 0, transform: "translateY(10px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 340, easing: "cubic-bezier(.2,.8,.2,1)" });
      lab.textContent = ""; lab.append(h("small", {}, p.note.replace("Womens", "Women").replace("Mens", "Men")), h("b", {}, p.name)); } }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; cur += (tgt - cur) * (RM.matches ? 1 : 0.12); if (Math.abs(tgt - cur) < 0.0008) cur = tgt; draw(); if (cur !== tgt) raf = requestAnimationFrame(loop); }
  hero.addEventListener("click", () => { if (performance.now() - dragT < 220) return; Inspector.open(LIST, md(Math.round(cur)), hero); });
  let snapT; addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1);
    tgt += clamp(d, -120, 120) * 0.012; kick(); hint.classList.add("off"); clearTimeout(snapT); snapT = setTimeout(() => { tgt = Math.round(tgt); kick(); }, 160); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => { dn = { x: e.clientX, t: tgt, moved: false, h: [[performance.now(), e.clientX]] }; });
  addEventListener("pointermove", (e) => { if (!dn) return; const dx = e.clientX - dn.x; if (Math.abs(dx) > 6) dn.moved = true; if (dn.moved) { tgt = dn.t - dx / (R * A); cur = tgt; draw(); dn.h.push([performance.now(), e.clientX]); if (dn.h.length > 5) dn.h.shift(); } });
  addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); hint.classList.add("off"); const a = dn.h[0], b = dn.h[dn.h.length - 1], v = (b[1] - a[1]) / Math.max(16, b[0] - a[0]); tgt = Math.round(tgt - v * 5); kick(); } dn = null; });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "ArrowRight") { tgt = Math.round(tgt) + 1; kick(); } if (e.key === "ArrowLeft") { tgt = Math.round(tgt) - 1; kick(); } if (e.key === "Enter") hero.click(); });
  addEventListener("resize", size); size(); ready();
})();
