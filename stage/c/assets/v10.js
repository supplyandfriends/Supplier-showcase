/* 10 Atelier — a smooth vertical scroll, one garment after another. Each piece arrives with a gentle 3D reveal;
   move over it and a round magnifier follows your cursor so the fabric reads up close. Beside it, the piece's own
   detail photos and film sit in square tiles (films play while the piece is in view). Pieces without detail shots
   show three close-ups of the garment picture instead. Pictures load only as they come near the screen. */
(() => {
  const { LIST, h, Inspector, brand, ready, clamp, RM } = P;
  brand("Atelier");
  const stage = h("main", { class: "at", tabindex: "0", "aria-label": "Atelier. Scroll to move through the garments." });
  const track = h("div", { class: "at-t" }); stage.append(track); document.body.append(stage);
  const prog = h("i", { class: "at-p" }); document.body.append(h("div", { class: "at-pg", "aria-hidden": "true" }, prog));
  let y = 0, ty = 0, max = 0, raf = 0, rows = [];
  const CROPS = [["50%", "12%", "Neck"], ["50%", "48%", "Body"], ["50%", "88%", "Hem"]];
  const tile = (s) => s.type === "video"
    ? h("figure", { class: "at-v" }, h("video", { muted: "", loop: "", playsinline: "", preload: "none", "data-src": s.src, poster: s.poster || "" }), h("figcaption", {}, s.label || "Film"))
    : h("figure", {}, h("img", { alt: "", decoding: "async", draggable: "false", "data-src": s.src }), h("figcaption", {}, s.label || "Detail"));
  function build() {
    track.textContent = ""; track.dataset.per = 1; rows = [];
    LIST.forEach((p, k) => {
      const main = h("img", { alt: p.name, decoding: "async", draggable: "false", "data-src": p.src });
      const lens = h("span", { class: "at-lens", "aria-hidden": "true" });
      const fig = h("button", { class: "at-f", type: "button", "aria-label": `Inspect ${p.name}` }, main, lens);
      fig.addEventListener("pointermove", (e) => { const r = fig.getBoundingClientRect(), fx = clamp((e.clientX - r.left) / r.width, 0, 1), fy = clamp((e.clientY - r.top) / r.height, 0, 1);
        if (!lens.style.backgroundImage) lens.style.backgroundImage = `url("${p.src}")`;
        lens.style.left = `${e.clientX - r.left}px`; lens.style.top = `${e.clientY - r.top}px`; lens.style.backgroundSize = `${r.width * 2.6}px auto`; lens.style.backgroundPosition = `${fx * 100}% ${fy * 100}%`; fig.classList.add("is-lens"); });
      fig.addEventListener("pointerleave", () => fig.classList.remove("is-lens"));
      fig.addEventListener("click", () => Inspector.open(LIST, k, fig));
      const shots = (p.shots || []).slice().sort((a, b) => (a.type === "video") - (b.type === "video")).slice(0, 3);
      const crops = h("div", { class: "at-cr" + (shots.length ? " at-sh" : "") }, shots.length ? shots.map(tile)
        : CROPS.map(([x, yy, l]) => h("figure", {}, h("span", { "data-bg": p.src, style: `background-position:${x} ${yy}` }), h("figcaption", {}, l))));
      const sec = h("section", { class: "at-s" }, fig, h("div", { class: "at-m" }, h("small", {}, `${String(k + 1).padStart(2, "0")} / ${LIST.length} · ${p.note.replace("Womens", "Women").replace("Mens", "Men")}`), h("h2", {}, p.name), crops));
      track.append(sec); rows.push({ sec, fig, crops, top: 0, hh: 0, on: false, loaded: false, vids: [...crops.querySelectorAll("video")] });
    });
    requestAnimationFrame(() => { measure(); y = ty = 0; draw(); });
  }
  function load(r) { if (r.loaded) return; r.loaded = true; r.vids.forEach((v) => { v.muted = true; v.defaultMuted = true; });
    r.sec.querySelectorAll("[data-src]").forEach((el) => { el.src = el.dataset.src; el.removeAttribute("data-src"); });
    r.sec.querySelectorAll("[data-bg]").forEach((el) => { el.style.backgroundImage = `url("${el.dataset.bg}")`; el.removeAttribute("data-bg"); }); }
  function measure() { rows.forEach((r) => { r.top = r.sec.offsetTop; r.hh = r.sec.offsetHeight; }); max = Math.max(0, track.scrollHeight - innerHeight + 90); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop() { raf = 0; y += (ty - y) * (RM.matches ? 1 : 0.22); if (Math.abs(ty - y) < 0.5) y = ty; draw(); if (y !== ty) raf = requestAnimationFrame(loop); }
  function draw() {
    track.style.transform = `translate3d(0,${(-y).toFixed(1)}px,0)`; prog.style.transform = `scaleY(${max ? (y / max).toFixed(4) : 0})`;
    const H = innerHeight;
    rows.forEach((r) => { const top = r.top - y, near = top < H * 2.2 && top + r.hh > -H;
      if (near) load(r);
      const inView = top < H * .85 && top + r.hh > H * .15;
      if (inView !== r.on) { r.on = inView; r.vids.forEach((v) => { if (inView) { const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause(); }); }
      if (top > H + 200 || top + r.hh < -200) return;
      const c = (top + r.hh / 2 - H / 2) / H, e = clamp(1 - Math.abs(c) * 1.1, 0, 1);
      r.fig.style.transform = RM.matches ? "" : `perspective(1200px) rotateX(${(c * 10).toFixed(2)}deg) scale(${(0.93 + e * 0.07).toFixed(3)})`;
      r.fig.style.opacity = (0.45 + e * 0.55).toFixed(3);
      r.crops.style.transform = RM.matches ? "" : `translateY(${(c * 36).toFixed(1)}px)`; });
  }
  addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); ty = clamp(ty + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1.15), 0, max); kick(); }, { passive: false });
  let sy = null; stage.addEventListener("touchstart", (e) => (sy = e.touches[0].clientY), { passive: true }); stage.addEventListener("touchmove", (e) => { if (sy == null) return; const yy = e.touches[0].clientY; ty = clamp(ty + (sy - yy) * 1.4, 0, max); sy = yy; kick(); }, { passive: true });
  document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; const st = innerHeight * 0.8; if (["ArrowDown", "PageDown", " ", "ArrowRight"].includes(e.key)) { e.preventDefault(); ty = clamp(ty + st, 0, max); kick(); } if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); ty = clamp(ty - st, 0, max); kick(); } });
  build();
  addEventListener("resize", () => { measure(); draw(); }); ready();
})();
