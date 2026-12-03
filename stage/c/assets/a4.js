/* A4 Showcase — a large feature on the left and the rest of the collection queued in a calm conveyor on the right.
   The queue glides left continuously; as each piece reaches the feature spot it grows smoothly into it, while
   the previous feature fades away. Names and category sit beside the feature. */
(() => {
  const { LIST, h, img, clamp } = P; const N = LIST.length;
  const stage = h("main", { class: "a4", "aria-label": "Showcase: a featured garment with the collection queued beside it" });
  const lane = h("div", { class: "a4-lane" }); const info = h("div", { class: "a4-info", "aria-live": "polite" });
  stage.append(lane, info); document.body.append(stage);
  const els = LIST.map((p, k) => { const b = h("button", { class: "a4-c", type: "button", "aria-label": `Look closer: ${p.name}` }, img(p, true));
    b.addEventListener("pointerenter", () => pl.hover(true)); b.addEventListener("pointerleave", () => pl.hover(false)); b.addEventListener("click", () => pl.open(LIST, k, b)); lane.append(b); return b; });
  let x = 0, cur = -1, L = {};
  const pl = Play.start({ name: "Showcase", onTick, onFocusSlow: 0.12, step: 1 / 0.16 });
  function size() { const W = innerWidth, H = innerHeight - 52, sm = P.SM.matches;
    L = sm ? { fx: 14, fy: 70, fw: W - 28, fh: H * 0.56, qx: 14, qy: 70 + H * 0.56 + 78, qw: (W - 28) / 3.2, gap: 10 }
           : { fx: 32, fy: 70, fw: Math.min(W * 0.46, (H - 70) * 0.82), fh: H - 110, qx: 0, qy: 0, qw: Math.min(W * 0.15, H * 0.3), gap: 18 };
    if (!sm) { L.qx = L.fx + L.fw + 40; L.qy = 70 + (H - 110) - L.qw * 1.25; }
    info.style.cssText = sm ? `left:16px;right:16px;top:${70 + H * 0.56 + 8}px` : `left:${L.fx + 8}px;bottom:32px`; }
  function onTick(d) {
    x += d * 0.16; // queue moves one place every ~6 s at 1×
    const base = Math.floor(x), f = x - base, ease = f * f * (3 - 2 * f);
    els.forEach((el, k) => {
      let pos = ((k - base) % N + N) % N - ease; // 0 = feature, 1.. = queue
      if (pos > N - 1.5) pos -= N;
      let cx, cy, w, hh, o = 1;
      if (pos <= 0) { const t = clamp(-pos, 0, 1); cx = L.fx; cy = L.fy; w = L.fw; hh = L.fh; o = 1 - t; if (pos < -1) o = 0; }
      else if (pos < 1) { const t = pos, qx = L.qx, qy = L.qy, qw = L.qw, qh = L.qw * 1.25; cx = L.fx + (qx - L.fx) * t; cy = L.fy + (qy - L.fy) * t; w = L.fw + (qw - L.fw) * t; hh = L.fh + (qh - L.fh) * t; }
      else { const qh = L.qw * 1.25; cx = L.qx + (pos - 1) * (L.qw + L.gap); cy = L.qy; w = L.qw; hh = qh; o = clamp(1.2 - (cx - innerWidth + L.qw) / L.qw, 0, 1); }
      el.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`; el.style.width = `${w.toFixed(1)}px`; el.style.height = `${hh.toFixed(1)}px`; el.style.opacity = o.toFixed(3);
      el.classList.toggle("is-feat", pos < 0.5); el.style.zIndex = pos < 0.5 ? "3" : "2";
    });
    const k = ((base + (ease > 0.5 ? 1 : 0)) % N + N) % N;
    if (k !== cur) { cur = k; const p = LIST[k]; info.textContent = ""; info.append(h("small", {}, p.note), h("b", {}, p.name)); info.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" }); pl.setCount(k, N); }
  }
  size(); addEventListener("resize", size); Play.ready();
})();
