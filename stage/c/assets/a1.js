/* A1 Runway — one endless row of large garments gliding right-to-left at an easy walking pace. The piece passing
   the centre is fully lit and slightly larger; the others soften around it. */
(() => {
  const { LIST, h, img, clamp } = P; const N = LIST.length;
  const stage = h("main", { class: "a1", "aria-label": "Runway: the collection glides past automatically" });
  const track = h("div", { class: "a1-t" }); stage.append(track);
  const cap = h("div", { class: "a1-cap", "aria-live": "polite" }); document.body.append(stage, cap);
  let items = [], W = 0, G = 0, span = 0, x = 0, cur = -1;
  const pl = Play.start({ name: "Runway", onTick, step: 1 / 0.11 * 1.12 });
  function build() {
    const H = innerHeight - 150; W = Math.min(H * 0.82, innerWidth * (P.SM.matches ? 0.78 : 0.42)); G = W * 0.12; span = (W + G) * N;
    track.textContent = ""; items = []; track.style.gap = `${G}px`;
    for (let r = 0; r < 3; r++) LIST.forEach((p, k) => { const b = h("button", { class: "a1-c", type: "button", "aria-label": `Look closer: ${p.name}`, style: `width:${W}px;height:${W * 1.18}px` }, img(p, true));
      b.addEventListener("pointerenter", () => pl.hover(true)); b.addEventListener("pointerleave", () => pl.hover(false)); b.addEventListener("click", () => pl.open(LIST, k, b));
      track.append(b); items.push({ b, k, i: r * N + k }); });
  }
  function onTick(d) {
    x += d * W * 0.11; // ~ a tenth of a garment per second at 1×
    const off = ((x % span) + span) % span, cx = innerWidth / 2;
    track.style.transform = `translate3d(${(-off - span + cx - W / 2).toFixed(1)}px,0,0)`;
    let best = 1e9, bk = 0;
    items.forEach((it) => { const left = it.i * (W + G) - off - span + cx - W / 2, c = left + W / 2 - cx, f = clamp(1 - Math.abs(c) / (W * 1.6), 0, 1), e = f * f * (3 - 2 * f);
      if (left > innerWidth + W || left < -W * 2) return;
      it.b.style.transform = `scale(${(0.86 + e * 0.14).toFixed(4)})`; it.b.style.opacity = (0.42 + e * 0.58).toFixed(3);
      if (Math.abs(c) < best) { best = Math.abs(c); bk = it.k; } });
    if (bk !== cur) { cur = bk; const p = LIST[bk]; cap.textContent = ""; cap.append(h("small", {}, p.note), h("b", {}, p.name)); cap.animate([{ opacity: 0, transform: "translate(-50%,6px)" }, { opacity: 1, transform: "translate(-50%,0)" }], { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" }); pl.setCount(bk, N); }
  }
  build(); addEventListener("resize", build); Play.ready();
})();
