/* 04 Rail — one smooth horizontal rail of big images, two to a screen (1, 2 or 5 with the counter; one on phones).
   While you scroll, pieces lean in 3D with the speed and spring back when you stop. */
(() => {
  const { LIST, h, img, tilt, Inspector, counter, brand, ready, clamp, RM } = P;
  brand("Rail");
  const stage = h("main", { class: "s4", "aria-label": "Product rail. Scroll or drag sideways." });
  const track = h("div", { class: "s4-t" }); stage.append(track);
  const bar = h("i", { class: "s4-bar" }); document.body.append(stage, h("div", { class: "s4-prog", "aria-hidden": "true" }, bar));
  const cards = LIST.map((p, k) => { const b = h("button", { class: "s4-c", type: "button", "aria-label": `Open ${p.name}` }, h("span", { class: "s4-in" }, img(p, true)), h("span", { class: "s4-cap" }, h("small", {}, `${String(k + 1).padStart(2, "0")} · ${p.note}`), p.name));
    tilt(b, { max: 6, scale: 1 }); b.addEventListener("click", () => { if (performance.now() - dragT > 200) Inspector.open(LIST, k, b); }); track.append(b); return b; });
  let x = 0, tx = 0, max = 0, CW = 0, raf = 0, vel = 0, dragT = 0, n = 2;
  function size() { const W = innerWidth, g = n >= 10 ? 8 : 16; const m = P.SM.matches ? 1 : Math.min(n, LIST.length); CW = n === 1 ? W : (W - 48 - g * (m - 1)) / m;
    track.style.gap = `${n === 1 ? 0 : g}px`; track.style.padding = n === 1 ? "0" : "0 24px"; stage.dataset.n = n >= LIST.length ? "all" : n;
    cards.forEach((c) => (c.style.width = `${CW}px`)); max = Math.max(0, track.scrollWidth - W); tx = clamp(tx, 0, max); kick(); }
  const step = () => CW + (n === 1 ? 0 : n >= 10 ? 8 : 16);
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; const px = x; x += (tx - x) * (RM.matches ? 1 : 0.1); if (Math.abs(tx - x) < 0.1) x = tx; vel += (x - px - vel) * 0.25;
    track.style.transform = `translate3d(${-x}px,0,0)`; const sk = RM.matches ? 0 : clamp(vel * 0.25, -14, 14);
    cards.forEach((c) => { c.firstChild.style.transform = `perspective(900px) rotateY(${(-sk).toFixed(2)}deg) scale(${(1 - Math.abs(sk) / 140).toFixed(4)})`; });
    bar.style.transform = `scaleX(${max ? (x / max).toFixed(4) : 1})`; if (x !== tx || Math.abs(vel) > 0.05) raf = requestAnimationFrame(loop); }
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); tx = clamp(tx + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY), 0, max); kick(); clearTimeout(loop.s); loop.s = setTimeout(() => { if (n === 1) { tx = clamp(Math.round(tx / step()) * step(), 0, max); kick(); } }, 160); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => (dn = { x: e.clientX, t: tx, moved: false, h: [[performance.now(), e.clientX]] }));
  addEventListener("pointermove", (e) => { if (!dn) return; const d = e.clientX - dn.x; if (Math.abs(d) > 5) dn.moved = true; if (dn.moved) { tx = clamp(dn.t - d, 0, max); x = tx; kick(); dn.h.push([performance.now(), e.clientX]); if (dn.h.length > 5) dn.h.shift(); } });
  addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); const a = dn.h[0], b = dn.h[dn.h.length - 1]; tx = clamp(tx - ((b[1] - a[1]) / Math.max(16, b[0] - a[0])) * 300, 0, max); if (n === 1) tx = clamp(Math.round(tx / step()) * step(), 0, max); kick(); } dn = null; });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "ArrowRight") { tx = clamp(tx + step(), 0, max); kick(); } if (e.key === "ArrowLeft") { tx = clamp(tx - step(), 0, max); kick(); } });
  counter((st, d) => { if (d) { tx = clamp(tx + d * step() * n, 0, max); kick(); return; } n = Math.min(st.n, LIST.length); const k = Math.round(tx / Math.max(1, step())); size(); tx = clamp(k * step(), 0, max); x = tx; kick(); }, { options: [1, 2, 5], start: 2 });
  addEventListener("resize", size); ready();
})();
