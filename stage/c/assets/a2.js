/* A2 Gallery — one garment at a time, almost full screen. Each piece drifts slowly across while it is on show,
   then hands over to the next with a soft horizontal glide and cross-fade. A thin timeline shows the whole
   collection; clicking a segment jumps there. */
(() => {
  const { LIST, h, img } = P; const N = LIST.length, HOLD = 7; // seconds per piece at 1×
  const stage = h("main", { class: "a2", "aria-label": "Gallery: one garment at a time, changing automatically" });
  const info = h("div", { class: "a2-info", "aria-live": "polite" });
  const line = h("nav", { class: "a2-line", "aria-label": "Collection timeline" }, LIST.map((p, k) => h("button", { type: "button", "aria-label": `Show ${p.name}`, onclick: () => go(k) }, h("i"))));
  document.body.append(stage, info, line);
  const slides = LIST.map((p, k) => { const s = h("button", { class: "a2-s", type: "button", "aria-label": `Look closer: ${p.name}` }, h("span", { class: "a2-bg", style: `--c:${p.color}` }), img(p, true));
    s.addEventListener("pointerenter", () => pl.hover(true)); s.addEventListener("pointerleave", () => pl.hover(false)); s.addEventListener("click", () => pl.open(LIST, k, s)); stage.append(s); return s; });
  let cur = 0, t = 0;
  const pl = Play.start({ name: "Gallery", onTick, onFocusSlow: 0, step: HOLD });
  function show(k, dir = 1) {
    const prev = slides[cur]; cur = (k + N) % N; const s = slides[cur];
    if (prev !== s) { prev.classList.remove("is-on"); prev.classList.add("is-out"); prev.style.setProperty("--dir", dir); setTimeout(() => prev.classList.remove("is-out"), 1400); }
    s.style.setProperty("--dir", dir); s.classList.remove("is-out"); s.classList.add("is-on");
    const p = LIST[cur]; info.textContent = ""; info.append(h("small", {}, p.note), h("b", {}, p.name));
    info.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 250, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    [...line.children].forEach((b, j) => { b.classList.toggle("is-done", j < cur); b.classList.toggle("is-on", j === cur); b.firstChild.style.transform = j < cur ? "scaleX(1)" : "scaleX(0)"; });
    pl.setCount(cur, N);
  }
  function go(k) { t = 0; show(k, k >= cur ? 1 : -1); }
  function onTick(d) {
    t += d; const f = Math.min(1, t / HOLD);
    line.children[cur].firstChild.style.transform = `scaleX(${f.toFixed(4)})`;
    slides[cur].style.setProperty("--p", f.toFixed(4)); // drives the slow drift while on show
    if (t >= HOLD) { t -= HOLD; show(cur + 1, 1); } else if (t < 0) { t += HOLD; show(cur - 1, -1); }
    t = Math.max(0, Math.min(HOLD, t));
  }
  show(0); Play.ready();
})();
