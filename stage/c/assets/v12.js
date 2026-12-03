/* 12 Coverflow — the front garment faces you flat and large; the others stand angled to either side like
   records on a shelf, with a soft floor reflection. Scroll either way to flip through. Count = how many
   stand on each side. */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp } = P;
  brand("Coverflow");
  const N = LIST.length;
  const stage = h("main", { class: "cf", "aria-label": "Coverflow. Scroll to flip through." }); const row = h("div", { class: "cf-row" }); stage.append(row);
  const label = h("div", { class: "cf-lab", "aria-live": "polite" }); const dots = h("div", { class: "cf-dots", "aria-hidden": "true" }, LIST.map(() => h("i")));
  document.body.append(stage, label, dots);
  const cards = LIST.map((p, k) => { const b = h("button", { class: "cf-c", type: "button", "aria-label": `Open ${p.name}` }, img(p, false));
    b.addEventListener("click", () => { if (sp.dragged()) return; const f = Math.round(sp.get()); if (f !== k) { sp.to(k); return; } Inspector.open(LIST, k, b); }); row.append(b); return b; });
  let side = 4, W = 320;
  function size() { W = Math.min(innerHeight * 0.5, innerWidth * (side === 0 ? 0.6 : 0.34)); cards.forEach((c) => { c.style.width = `${W}px`; c.style.height = `${W * 1.25}px`; c.style.margin = `${-W * 0.625}px 0 0 ${-W / 2}px`; }); sp.refresh(); }
  function frame(cur) {
    cur = clamp(cur, 0, N - 1);
    const gap = side === 0 ? W * 1.2 : clamp((innerWidth / 2 - W * 0.6) / Math.max(1, side), W * 0.18, W * 0.42);
    cards.forEach((c, k) => { const d = k - cur, ad = Math.abs(d), s = Math.sign(d), t = clamp(ad, 0, 1);
      const x = ad < 1 ? d * (W * 0.62) : s * (W * 0.62 + (ad - 1) * gap), rot = -s * 62 * t, z = -t * W * 0.55 - Math.max(0, ad - 1) * 6;
      c.style.transform = `translateX(${x.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
      c.style.zIndex = String(200 - Math.round(ad * 10)); c.style.opacity = String(ad > side + 0.6 ? 0 : clamp(side + 1.2 - ad, 0, 1)); c.style.pointerEvents = ad > side + 0.5 ? "none" : ""; });
    const k = Math.round(cur); if (label._k !== k) { label._k = k; const p = LIST[k]; label.textContent = ""; label.append(h("small", {}, `${String(k + 1).padStart(2, "0")} / ${N} · ${p.note}`), h("b", {}, p.name)); [...dots.children].forEach((d, j) => d.classList.toggle("on", j === k)); }
  }
  const sp = Spin.make({ el: stage, onFrame: (c) => frame(c), ease: 0.11 });
  // keep the value inside the shelf
  const _to = sp.to; sp.to = (v) => _to(clamp(v, 0, N - 1)); const _by = sp.by; sp.by = (d) => _to(clamp(Math.round(sp.get()) + d, 0, N - 1));
  addEventListener("wheel", () => setTimeout(() => { if (sp.get() < -0.3 || sp.get() > N - 0.7) sp.to(clamp(Math.round(sp.get()), 0, N - 1)); }, 200), { passive: true });
  counter((st, d) => { if (d) { sp.by(d * Math.max(1, Math.min(st.n, 10))); return; } side = st.n === 1 ? 0 : st.n >= N ? 9 : st.n === 5 ? 2 : 4; size(); }, { start: 5 });
  addEventListener("resize", size); size(); ready();
})();
