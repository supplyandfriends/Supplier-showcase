/* 10 Atelier — a smooth vertical scroll, one garment after another. Each piece arrives with a gentle 3D reveal;
   move over it and a round magnifier follows your cursor so the fabric reads up close, while three close-ups
   (neck, body, hem) slide past at their own pace. Count = pieces per row (1 = one per screen). */
(() => {
  const { LIST, h, img, Inspector, counter, brand, ready, clamp, RM } = P;
  brand("Atelier");
  const stage = h("main", { class: "at", tabindex: "0", "aria-label": "Atelier. Scroll to move through the garments." });
  const track = h("div", { class: "at-t" }); stage.append(track); document.body.append(stage);
  const prog = h("i", { class: "at-p" }); document.body.append(h("div", { class: "at-pg", "aria-hidden": "true" }, prog));
  let y = 0, ty = 0, max = 0, raf = 0, rows = [], per = 1;
  const CROPS = [["50%", "12%", "Neck"], ["50%", "48%", "Body"], ["50%", "88%", "Hem"]];
  function build(st) {
    per = st.n === 1 ? 1 : st.n === 5 ? 2 : st.n === 10 ? 3 : 4; if (P.SM.matches) per = Math.min(per, 2);
    track.textContent = ""; track.dataset.per = per; rows = [];
    LIST.forEach((p, k) => {
      const lens = h("span", { class: "at-lens", "aria-hidden": "true", style: `background-image:url("${p.src}")` });
      const fig = h("button", { class: "at-f", type: "button", "aria-label": `Inspect ${p.name}` }, img(p, per <= 2), lens);
      fig.addEventListener("pointermove", (e) => { const r = fig.getBoundingClientRect(), fx = clamp((e.clientX - r.left) / r.width, 0, 1), fy = clamp((e.clientY - r.top) / r.height, 0, 1);
        lens.style.left = `${e.clientX - r.left}px`; lens.style.top = `${e.clientY - r.top}px`; lens.style.backgroundSize = `${r.width * 2.6}px auto`; lens.style.backgroundPosition = `${fx * 100}% ${fy * 100}%`; fig.classList.add("is-lens"); });
      fig.addEventListener("pointerleave", () => fig.classList.remove("is-lens"));
      fig.addEventListener("click", () => Inspector.open(LIST, k, fig));
      const crops = h("div", { class: "at-cr" }, CROPS.map(([x, yy, l]) => h("figure", {}, h("span", { style: `background-image:url("${p.src}");background-position:${x} ${yy}` }), h("figcaption", {}, l))));
      const sec = h("section", { class: "at-s" }, fig, h("div", { class: "at-m" }, h("small", {}, `${String(k + 1).padStart(2, "0")} / ${LIST.length} · ${p.note}`), h("h2", {}, p.name), crops));
      track.append(sec); rows.push({ sec, fig, crops, top: 0, hh: 0 });
    });
    requestAnimationFrame(() => { measure(); y = ty = 0; draw(); });
  }
  function measure() { rows.forEach((r) => { r.top = r.sec.offsetTop; r.hh = r.sec.offsetHeight; }); max = Math.max(0, track.scrollHeight - innerHeight + 90); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; y += (ty - y) * (RM.matches ? 1 : 0.09); if (Math.abs(ty - y) < 0.1) y = ty; draw(); if (y !== ty) raf = requestAnimationFrame(loop); }
  function draw() {
    track.style.transform = `translate3d(0,${(-y).toFixed(1)}px,0)`; prog.style.transform = `scaleY(${max ? (y / max).toFixed(4) : 0})`;
    const H = innerHeight;
    rows.forEach((r) => { const top = r.top - y, c = (top + r.hh / 2 - H / 2) / H; // -1 above … 0 centre … +1 below
      if (top > H + 200 || top + r.hh < -200) return;
      const e = clamp(1 - Math.abs(c) * 1.1, 0, 1);
      r.fig.style.transform = RM.matches ? "" : `perspective(1200px) rotateX(${(c * 14).toFixed(2)}deg) scale(${(0.9 + e * 0.1).toFixed(3)})`;
      r.fig.style.opacity = (0.35 + e * 0.65).toFixed(3);
      [...r.crops.children].forEach((f, j) => (f.style.transform = RM.matches ? "" : `translateY(${(c * (40 + j * 40)).toFixed(1)}px)`)); });
  }
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); ty = clamp(ty + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1), 0, max); kick(); }, { passive: false });
  let sy = null; stage.addEventListener("touchstart", (e) => (sy = e.touches[0].clientY), { passive: true }); stage.addEventListener("touchmove", (e) => { if (sy == null) return; const yy = e.touches[0].clientY; ty = clamp(ty + (sy - yy) * 1.3, 0, max); sy = yy; kick(); }, { passive: true });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; const st = innerHeight * 0.8; if (["ArrowDown", "PageDown", " ", "ArrowRight"].includes(e.key)) { e.preventDefault(); ty = clamp(ty + st, 0, max); kick(); } if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); ty = clamp(ty - st, 0, max); kick(); } });
  counter((st) => build(st), { start: 1, label: "Size" }); document.querySelector(".cnt__pg").hidden = true; document.querySelectorAll(".cnt__arr").forEach((b) => (b.hidden = true));
  addEventListener("resize", () => { measure(); draw(); }); ready();
})();
