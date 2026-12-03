/* 05 Helix — every product on a spiral staircase in 3D. Scroll up/down or sideways and the spiral turns and
   climbs, bringing each garment to the front. Count = how many sit on each turn (1 = a single tall column). */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp } = P;
  brand("Helix");
  const N = LIST.length;
  const stage = h("main", { class: "hx", "aria-label": "Products on a 3D spiral. Scroll to turn." });
  const world = h("div", { class: "hx-w" }); stage.append(world);
  const label = h("p", { class: "hx-lab", "aria-live": "polite" }); document.body.append(stage, label);
  let sp;
  const cards = LIST.map((p, k) => { const b = h("button", { class: "hx-c", type: "button", "aria-label": `Open ${p.name}` }, img(p, false));
    b.addEventListener("click", () => { if (sp.dragged()) return; const f = ((Math.round(sp.get()) % N) + N) % N; if (f !== k) { let d = k - f; if (d > N / 2) d -= N; if (d < -N / 2) d += N; sp.by(d); return; } Inspector.open(LIST, k, b); }); world.append(b); return b; });
  let per = 5, W = 260, R = 500, rise = 90;
  function size() { const vh = innerHeight; W = per === 1 ? Math.min(vh * 0.5, innerWidth * 0.6) : Math.min(vh * (per > 10 ? 0.26 : 0.34), innerWidth / 4.2);
    R = per === 1 ? 0 : (W * 1.05) / (2 * Math.sin(Math.PI / per)); rise = per === 1 ? W * 1.35 : (W * 1.3 / per) * 1.15;
    cards.forEach((c) => { c.style.width = `${W}px`; c.style.height = `${W * 1.25}px`; c.style.margin = `${-W * 0.625}px 0 0 ${-W / 2}px`; }); sp.refresh(); }
  function frame(cur) {
    const step = 360 / per;
    world.style.transform = `rotateX(-9deg) translateZ(${-R}px) translateY(${(cur * rise).toFixed(1)}px) rotateY(${(-cur * step).toFixed(2)}deg)`;
    cards.forEach((c, k) => { const d = k - cur, ad = Math.abs(d);
      c.style.transform = `rotateY(${(k * step).toFixed(2)}deg) translateZ(${R}px) translateY(${(-k * rise).toFixed(1)}px)`;
      c.style.opacity = String(clamp(1.1 - ad / (per * 0.55 + 0.6), 0, 1)); c.style.visibility = ad > per * 1.3 + 2 ? "hidden" : ""; c.classList.toggle("is-front", ad < 0.5); });
    const k = clamp(Math.round(cur), 0, N - 1); if (label._k !== k) { label._k = k; label.textContent = `${String(k + 1).padStart(2, "0")} / ${N} · ${LIST[k].name}`; }
  }
  sp = Spin.make({ el: stage, onFrame: (c) => { if (c < 0 || c > N - 1) { const v = clamp(c, 0, N - 1); sp && sp.to(v); c = v; } frame(c); } });
  counter((st, d) => { if (d) { sp.to(clamp(Math.round(sp.get()) + d * Math.min(st.n, N), 0, N - 1)); return; } per = st.n === 1 ? 1 : st.n === 5 ? 8 : st.n === 10 ? 11 : 14; size(); }, { start: 5 });
  addEventListener("resize", size); size(); ready();
})();
