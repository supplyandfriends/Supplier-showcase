/* 11 Showroom — a slowly turning display platform seen from slightly above, like a real rotating stand in a
   showroom. Garments stay upright and face you as they pass the front. Scroll or drag to turn it yourself.
   Count = how many garments stand on the platform (1 = a single piece on a pedestal). */
(() => {
  const { LIST, h, img, Inspector, counter, slice, brand, ready, clamp, RM } = P;
  brand("Showroom");
  const stage = h("main", { class: "sr", "aria-label": "Rotating showroom platform. Scroll or drag to turn." });
  const scene = h("div", { class: "sr-scene" }); const floor = h("div", { class: "sr-floor", "aria-hidden": "true" }); const ring = h("div", { class: "sr-ring" });
  scene.append(floor, ring); stage.append(scene);
  const label = h("p", { class: "sr-lab", "aria-live": "polite" }); document.body.append(stage, label);
  let items = [], cards = [], R = 400, W = 240, auto = 0, lastT = performance.now();
  function build(st) {
    items = slice(st); const n = items.length; ring.textContent = "";
    W = n === 1 ? Math.min(innerHeight * 0.52, innerWidth * 0.5) : clamp(innerWidth / (n > 10 ? 9 : n <= 5 ? 4.2 : 6.2), 120, 300);
    R = n === 1 ? 0 : Math.max(W * 0.9, (W * 1.15 * n) / (2 * Math.PI)); const fr = Math.max(R * 2 + W * 1.3, W * 2.2);
    Object.assign(floor.style, { width: `${fr}px`, height: `${fr}px`, margin: `${-fr / 2}px 0 0 ${-fr / 2}px` });
    stage.style.perspective = `${Math.max(1400, R * 3.2)}px`;
    cards = items.map((p, k) => { const b = h("button", { class: "sr-c", type: "button", "aria-label": `Open ${p.name}`, style: `width:${W}px;height:${W * 1.25}px;margin:${-W * 1.25}px 0 0 ${-W / 2}px` }, img(p, n < 6), h("span", { class: "sr-sh", "aria-hidden": "true" }));
      b.addEventListener("click", () => { if (sp.dragged()) return; Inspector.open(LIST, LIST.indexOf(p), b); }); ring.append(b); return b; });
    ring.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
    sp.refresh();
  }
  function frame(cur) {
    const n = items.length, a = (cur + auto) * (360 / Math.max(1, n)); ring.style.transform = `rotateY(${(-a).toFixed(2)}deg)`; floor.style.transform = `rotateX(90deg) rotateZ(${a.toFixed(2)}deg)`;
    cards.forEach((c, k) => { const ang = k * (360 / n), rel = ((ang - a) % 360 + 540) % 360 - 180;
      // stand on the platform, but turn back toward the viewer so the garment is always seen from the front
      const face = n === 1 ? clamp(Math.sin(a * Math.PI / 180) * 22, -22, 22) : -rel * 0.9;
      c.style.transform = `rotateY(${ang}deg) translateZ(${R}px) rotateY(${(-ang + a + face * 0 + (n === 1 ? face : 0)).toFixed(2)}deg)`;
      const front = Math.cos(rel * Math.PI / 180); c.style.opacity = String(clamp(0.35 + front * 0.75, 0.15, 1)); c.style.zIndex = String(Math.round(front * 100) + 100); c.classList.toggle("is-front", Math.abs(rel) < 180 / n); });
    const k = ((Math.round(cur + auto) % Math.max(1, n)) + n) % Math.max(1, n); const p = items[k]; if (p && label._p !== p) { label._p = p; label.textContent = n === 1 ? p.name : `${p.name} · ${p.note}`; }
  }
  const sp = Spin.make({ el: stage, onFrame: frame, snap: false, ease: 0.07 });
  (function turn(t) { requestAnimationFrame(turn); const dt = Math.min(50, t - lastT); lastT = t; if (RM.matches || Inspector.isOpen() || document.hidden) return; auto += dt * 0.00012 * Math.max(1, items.length > 10 ? 2 : 1); frame(sp.get()); })(lastT);
  counter((st, d) => { if (d) { sp.by(d); return; } build(st); }, { start: 10 });
  addEventListener("resize", () => document.querySelector(".cnt__seg [aria-checked=true]")?.click()); ready();
})();
