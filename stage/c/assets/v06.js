/* 06 Drift — every garment on view at once, in columns that glide endlessly (neighbouring columns move in
   opposite directions). Scrolling either way pushes the motion; hovering a piece pauses its column and lifts it.
   Count = how big the pieces are (1 = one wide column, 5, 10, All = finest). */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp, RM } = P;
  brand("Drift");
  const stage = h("main", { class: "dr", "aria-label": "All products drifting in columns. Scroll to move them." }); document.body.append(stage);
  let cols = [], boost = 0, lastT = performance.now();
  function build(st) {
    const n = st.n, C = n === 1 ? 1 : n === 5 ? 3 : n === 10 ? 5 : 7, W = innerWidth, sm = P.SM.matches, nc = sm ? Math.min(C, 2) : C;
    stage.textContent = ""; stage.style.setProperty("--cols", nc); cols = [];
    for (let c = 0; c < nc; c++) {
      const seq = LIST.filter((_, k) => k % nc === c); while (seq.length < 6) seq.push(...seq);
      const col = h("div", { class: "dr-col" }), inner = h("div", { class: "dr-in" });
      [...seq, ...seq].forEach((p) => { const b = h("button", { class: "dr-c", type: "button", "aria-label": `Open ${p.name}` }, img(p, nc <= 3), h("span", {}, p.name));
        b.addEventListener("click", () => Inspector.open(LIST, LIST.indexOf(p), b)); inner.append(b); });
      col.append(inner); stage.append(col);
      const o = { inner, y: Math.random() * 400, dir: c % 2 ? 1 : -1, speed: 0.022 + (c % 3) * 0.005, hold: 0, half: 0 };
      col.addEventListener("pointerenter", () => (o.hold = 1)); col.addEventListener("pointerleave", () => (o.hold = 0));
      cols.push(o);
    }
    requestAnimationFrame(() => cols.forEach((o) => (o.half = o.inner.scrollHeight / 2)));
    stage.animate([{ opacity: 0, transform: "scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
  (function loop(t) { requestAnimationFrame(loop); const dt = Math.min(50, t - lastT); lastT = t; if (Inspector.isOpen() || document.hidden) return;
    boost *= Math.pow(0.92, dt / 16.7);
    cols.forEach((o) => { if (!o.half) return; const base = RM.matches ? 0 : o.speed * (1 - o.hold * 0.92); o.y += (base * dt + boost * dt * 0.06) * o.dir;
      o.y = ((o.y % o.half) + o.half) % o.half; o.inner.style.transform = `translate3d(0,${(-o.y).toFixed(1)}px,0)`; }); })(lastT);
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; boost = clamp(boost + d * 0.12, -60, 60); }, { passive: false });
  let ty = null; addEventListener("touchmove", (e) => { const y = e.touches[0].clientY; if (ty != null) boost = clamp(boost + (ty - y) * 0.5, -60, 60); ty = y; }, { passive: true }); addEventListener("touchend", () => (ty = null));
  counter((st) => build(st), { start: 10 }); document.querySelector(".cnt__pg").hidden = true; document.querySelectorAll(".cnt__arr").forEach((b) => (b.hidden = true));
  addEventListener("resize", () => document.querySelector(".cnt__seg [aria-checked=true]")?.click()); ready();
})();
