/* 07 Hanger — products hang on a rail. They sway on their hangers when you scroll or brush past them, like
   real garments; the count sets how many hang in view. */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp, RM } = P;
  brand("Hanger");
  const stage = h("main", { class: "s7", "aria-label": "Products on a hanging rail. Scroll or drag sideways." });
  const rail = h("div", { class: "s7-rail", "aria-hidden": "true" }); const track = h("div", { class: "s7-t" }); stage.append(rail, track);
  document.body.append(stage);
  const HG = '<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M60 2a7 7 0 1 1 7 7c-4 0-7 3-7 6v3M60 18 4 36h112L60 18" fill="none" stroke="#b9b9b9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const items = LIST.map((p, k) => { const b = h("button", { class: "s7-c", type: "button", "aria-label": `Open ${p.name}` }, h("span", { class: "s7-hg", html: HG }), h("span", { class: "s7-g" }, img(p, false)), h("span", { class: "s7-n" }, p.name));
    const it = { b, a: 0, v: 0 }; b.addEventListener("pointermove", (e) => { it.v += clamp(e.movementX, -30, 30) * 0.05; kick(); });
    b.addEventListener("click", () => { if (performance.now() - dragT > 200) Inspector.open(LIST, k, b); }); track.append(b); return it; });
  let x = 0, tx = 0, max = 0, raf = 0, n = 5, dragT = 0, CW = 0;
  function size() { CW = n === 1 ? Math.min(innerWidth * 0.5, (innerHeight - 220) * 0.8) : (innerWidth - 80) / (P.SM.matches ? Math.min(n, 2) : n); items.forEach((it) => (it.b.style.width = `${CW}px`)); stage.dataset.n = n >= LIST.length ? "all" : n;
    track.style.paddingLeft = track.style.paddingRight = `${n === 1 ? (innerWidth - CW) / 2 : 40}px`; max = Math.max(0, track.scrollWidth - innerWidth); tx = clamp(tx, 0, max); kick(); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; const px = x; x += (tx - x) * (RM.matches ? 1 : 0.1); if (Math.abs(tx - x) < 0.1) x = tx; const v = x - px; track.style.transform = `translate3d(${-x}px,0,0)`;
    let moving = x !== tx;
    items.forEach((it) => { if (RM.matches) return; it.v += -v * 0.012 - it.a * 0.035; it.v *= 0.93; it.a += it.v; if (Math.abs(it.a) + Math.abs(it.v) > 0.01) moving = true; else it.a = it.v = 0;
      it.b.style.transform = `rotate(${it.a.toFixed(3)}deg)`; it.b.querySelector(".s7-g").style.transform = `perspective(800px) rotateY(${(it.a * 2.5).toFixed(2)}deg)`; });
    if (moving) raf = requestAnimationFrame(loop); }
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); tx = clamp(tx + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY), 0, max); kick(); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => (dn = { x: e.clientX, t: tx, moved: false }));
  addEventListener("pointermove", (e) => { if (!dn) return; const d = e.clientX - dn.x; if (Math.abs(d) > 5) dn.moved = true; if (dn.moved) { tx = clamp(dn.t - d * 1.2, 0, max); kick(); } });
  addEventListener("pointerup", () => { if (dn?.moved) dragT = performance.now(); dn = null; });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "ArrowRight") { tx = clamp(tx + CW, 0, max); kick(); } if (e.key === "ArrowLeft") { tx = clamp(tx - CW, 0, max); kick(); } });
  counter((st, d) => { if (d) { tx = clamp(tx + d * CW * n, 0, max); kick(); return; } n = Math.min(st.n, LIST.length); size(); items.forEach((it, k) => (it.v += (k % 2 ? 1 : -1) * 0.6)); kick(); }, { start: 5 });
  addEventListener("resize", size); ready();
})();
