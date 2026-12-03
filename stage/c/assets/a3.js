/* A3 Panorama — the collection hangs on the inside of a gently curving gallery wall that turns slowly past you,
   like standing in the middle of a round room. Three large pieces are in view at once; the curve gives depth
   without hiding anything. */
(() => {
  const { LIST, h, img, clamp } = P; const N = LIST.length;
  const stage = h("main", { class: "a3", "aria-label": "Panorama: a slowly turning curved wall of garments" });
  const ring = h("div", { class: "a3-r" }); stage.append(ring);
  const cap = h("div", { class: "a3-cap", "aria-live": "polite" }); document.body.append(stage, cap);
  const cards = LIST.map((p, k) => { const b = h("button", { class: "a3-c", type: "button", "aria-label": `Look closer: ${p.name}` }, img(p, true), h("span", {}, p.name));
    b.addEventListener("pointerenter", () => pl.hover(true)); b.addEventListener("pointerleave", () => pl.hover(false)); b.addEventListener("click", () => pl.open(LIST, k, b)); ring.append(b); return b; });
  let a = 0, R = 1000, W = 400, cur = -1; const step = 360 / N;
  const pl = Play.start({ name: "Panorama", onTick, step: 1 / 0.16 });
  function size() { const vis = P.SM.matches ? 1.4 : 3.1; W = Math.min((innerHeight - 160) * 0.8, innerWidth / vis * 0.86); R = (W * 1.18 * N) / (2 * Math.PI);
    stage.style.perspective = `${R * 0.9}px`;
    cards.forEach((c, k) => { Object.assign(c.style, { width: `${W}px`, height: `${W * 1.22}px`, margin: `${-W * 0.61}px 0 0 ${-W / 2}px`, transform: `rotateY(${-k * step}deg) translateZ(${-R}px)` }); }); }
  function onTick(d) {
    a += d * step * 0.16; // one garment every ~6 s at 1×
    ring.style.transform = `translateZ(${R}px) rotateY(${a.toFixed(3)}deg)`;
    let best = 1e9, bk = 0;
    cards.forEach((c, k) => { let rel = ((k * step - a) % 360 + 540) % 360 - 180; const ad = Math.abs(rel); if (ad < best) { best = ad; bk = k; }
      c.style.visibility = ad > 80 ? "hidden" : ""; c.style.opacity = clamp(1.25 - ad / 55, 0.2, 1).toFixed(3); });
    if (bk !== cur) { cur = bk; const p = LIST[bk]; cap.textContent = ""; cap.append(h("small", {}, p.note), h("b", {}, p.name)); pl.setCount(bk, N); }
  }
  size(); addEventListener("resize", size); Play.ready();
})();
