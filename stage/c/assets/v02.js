/* 02 Ring — all products on a 3D ring. The count sets how many face you: 1 fills the view, 10 shows a wide arc.
   Drag, scroll or use arrows; it snaps to the nearest piece and gently drifts when idle. */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp, RM, SM } = P;
  brand("Ring");
  const N = LIST.length;
  const stage = h("main", { class: "s2", "aria-label": "Product ring. Drag or scroll to turn." });
  const ring = h("div", { class: "s2-ring" }); stage.append(ring);
  const label = h("p", { class: "s2-lab", "aria-live": "polite" }); document.body.append(stage, label);
  const cards = LIST.map((p, k) => { const b = h("button", { class: "s2-c", type: "button", "aria-label": `Open ${p.name}` }, img(p, false), h("span", { class: "s2-r", "aria-hidden": "true" }, img(p, false)));
    b.addEventListener("click", () => { if (performance.now() - dragT < 200) return; if (Math.round(cur) % N !== k && ((Math.round(cur) % N) + N) % N !== k) { go(k); return; } Inspector.open(LIST, k, b); }); ring.append(b); return b; });
  let vis = 5, W = 300, R = 800, cur = 0, tgt = 0, raf = 0, dragT = 0, idle = 0;
  const step = 360 / N;
  function size() { const vw = innerWidth, vh = innerHeight - 200; W = vis === 1 ? Math.min(vh * 0.78, vw * 0.7) : Math.min(vw / (vis * (vis > 8 ? 0.62 : 0.8)), vh * 0.75); R = (W * 1.1) / (2 * Math.tan(Math.PI / N));
    cards.forEach((c) => { c.style.width = `${W}px`; c.style.height = `${W * 1.25}px`; c.style.margin = `${-W * 0.625}px 0 0 ${-W / 2}px`; }); stage.style.perspective = `${Math.max(1200, R * (vis === 1 ? 1.2 : 2.2))}px`; draw(); }
  function draw() {
    ring.style.transform = `translateZ(${-R}px) rotateY(${-cur * step}deg)`;
    cards.forEach((c, k) => { let d = ((k - cur) % N + N) % N; if (d > N / 2) d -= N; const ad = Math.abs(d);
      c.style.transform = `rotateY(${k * step}deg) translateZ(${R}px)`; c.style.opacity = String(clamp(1.2 - ad / (vis / 2 + 1.2), 0.06, 1)); c.classList.toggle("is-front", ad < 0.5); c.style.pointerEvents = ad > vis / 2 + 1 ? "none" : ""; });
    const k = ((Math.round(cur) % N) + N) % N; label.textContent = `${String(k + 1).padStart(2, "0")} · ${LIST[k].name}`;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; cur += (tgt - cur) * (RM.matches ? 1 : 0.09); if (Math.abs(tgt - cur) < 0.0005) cur = tgt; draw(); if (cur !== tgt) raf = requestAnimationFrame(loop); }
  function go(k) { let d = k - (((Math.round(tgt) % N) + N) % N); if (d > N / 2) d -= N; if (d < -N / 2) d += N; tgt = Math.round(tgt) + d; kick(); }
  let wl = 0, snapT; addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; tgt += d * 0.004; kick(); clearTimeout(snapT); snapT = setTimeout(() => { tgt = Math.round(tgt); kick(); }, 140); idle = performance.now(); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => { dn = { x: e.clientX, t: tgt, moved: false, h: [[performance.now(), e.clientX]] }; });
  addEventListener("pointermove", (e) => { if (!dn) return; const dx = e.clientX - dn.x; if (Math.abs(dx) > 5) dn.moved = true; if (dn.moved) { tgt = dn.t - dx / (W * 1.1); cur = tgt; draw(); dn.h.push([performance.now(), e.clientX]); if (dn.h.length > 5) dn.h.shift(); } });
  addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); const a = dn.h[0], b = dn.h[dn.h.length - 1], v = (b[1] - a[1]) / Math.max(16, b[0] - a[0]); tgt = Math.round(tgt - v * 6); kick(); } dn = null; idle = performance.now(); });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "ArrowRight") { tgt = Math.round(tgt) + 1; kick(); } if (e.key === "ArrowLeft") { tgt = Math.round(tgt) - 1; kick(); } if (e.key === "Enter") cards[((Math.round(cur) % N) + N) % N].click(); });
  counter((st, d) => { if (d) { tgt = Math.round(tgt) + d * Math.min(st.n, N); kick(); return; } vis = Math.min(st.n, N); stage.dataset.n = vis; size(); }, { start: 5 });
  setInterval(() => { if (!dn && !Inspector.isOpen() && !RM.matches && performance.now() - idle > 5000 && !document.hidden) { tgt = Math.round(tgt) + 1; kick(); idle = performance.now() - 2500; } }, 400);
  addEventListener("resize", size); size(); ready();
})();
