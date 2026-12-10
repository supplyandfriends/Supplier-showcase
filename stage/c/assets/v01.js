/* 01 Stage — the collection on a lit stage, two rows that slide sideways. Scroll, drag or use the arrow keys;
   pieces swing in from the right as they arrive and the room takes the colour of the piece in the middle. */
(() => {
  const { LIST, h, img, Inspector, brand, ready, RM, clamp } = P;
  brand("Stage");
  const glow = h("div", { class: "s1-glow", "aria-hidden": "true" });
  const stage = h("main", { class: "s1", "aria-label": "Product stage. Scroll or drag sideways." });
  const track = h("div", { class: "s1-t" }); stage.append(track);
  const bar = h("i", { class: "s1-bar" });
  /* light guidance: the stage moves sideways; arrows, where you are, and how to move it */
  const prev = h("button", { class: "s1-a", type: "button", "aria-label": "Move back" }, "←"), next = h("button", { class: "s1-a", type: "button", "aria-label": "Move along" }, "→"), num = h("span", { class: "s1-num" });
  const gd = h("div", { class: "s1-g" }, prev, num, h("i", { class: "s1-pr", "aria-hidden": "true" }, bar), next, h("small", { class: "s1-hint" }, "The stage moves sideways: scroll, drag or use the arrows"));
  document.body.append(glow, stage, gd);
  let dragT = 0;
  const cards = LIST.map((p, k) => { const im = img(p, false); im.loading = "lazy";
    const b = h("button", { class: "s1-c", type: "button", "aria-label": `Open ${p.name}` }, h("span", { class: "s1-in" }, im), h("span", { class: "s1-n" }, p.name));
    b.addEventListener("click", () => { if (performance.now() - dragT > 200) Inspector.open(LIST, k, b); }); track.append(b); return b; });
  let x = 0, tx = 0, max = 0, raf = 0, W = innerWidth, CX = [], tint = -1;
  const size = () => { W = innerWidth; max = Math.max(0, track.scrollWidth - W); tx = clamp(tx, 0, max); x = clamp(x, 0, max); CX = cards.map((c) => c.offsetLeft + c.offsetWidth / 2); kick(); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  function loop() { raf = 0; x += (tx - x) * (RM.matches ? 1 : 0.2); if (Math.abs(tx - x) < 0.5) x = tx;
    track.style.transform = `translate3d(${-x}px,0,0)`;
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const cx = CX[i] - x, q = (cx - W / 2) / (W / 2), aq = Math.abs(q);
      if (aq < bd) { bd = aq; best = i; }
      if (aq > 1.6) return;
      const e = RM.matches ? 0 : Math.max(0, aq - .55), s = Math.sign(q);
      c.style.transform = `perspective(1100px) translateX(${(s * e * 40).toFixed(1)}px) rotateY(${(-s * e * 26).toFixed(2)}deg) scale(${(1 - e * .14).toFixed(4)})`;
      c.style.opacity = (1 - Math.min(1, e * .9)).toFixed(3); });
    if (best !== tint && LIST[best]) { tint = best; glow.style.setProperty("--c", LIST[best].color); num.textContent = `${String(best + 1).padStart(String(LIST.length).length, "0")} / ${LIST.length}`; }
    prev.disabled = x <= 1; next.disabled = x >= max - 1;
    bar.style.transform = `scaleX(${max ? (x / max).toFixed(4) : 1})`;
    if (x !== tx) raf = requestAnimationFrame(loop); }
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); tx = clamp(tx + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.6, 0, max); kick(); }, { passive: false });
  let dn = null; stage.addEventListener("pointerdown", (e) => (dn = { x: e.clientX, t: tx, moved: false, h: [[performance.now(), e.clientX]] }));
  addEventListener("pointermove", (e) => { if (!dn) return; const d = e.clientX - dn.x; if (Math.abs(d) > 5) dn.moved = true; if (dn.moved) { tx = clamp(dn.t - d, 0, max); kick(); dn.h.push([performance.now(), e.clientX]); if (dn.h.length > 5) dn.h.shift(); } });
  addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); const a = dn.h[0], b = dn.h[dn.h.length - 1]; tx = clamp(tx - ((b[1] - a[1]) / Math.max(16, b[0] - a[0])) * 320, 0, max); kick(); } dn = null; });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; const st = cards[0] ? cards[0].offsetWidth + 20 : 300;
    if (e.key === "ArrowRight") { tx = clamp(tx + st, 0, max); kick(); } if (e.key === "ArrowLeft") { tx = clamp(tx - st, 0, max); kick(); } });
  const stepBy = (d) => { const st = cards[0] ? (cards[0].offsetWidth + 20) * Math.max(1, Math.floor(W / (cards[0].offsetWidth + 20)) - 1) : W * .7; tx = clamp(tx + d * st, 0, max); kick(); };
  prev.addEventListener("click", () => stepBy(-1)); next.addEventListener("click", () => stepBy(1));
  addEventListener("resize", size); addEventListener("load", size); requestAnimationFrame(size);
  ready();
})();
