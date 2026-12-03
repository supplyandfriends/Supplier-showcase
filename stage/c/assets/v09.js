/* 09 Float — products drift in open space at different depths. Move the pointer and the whole scene turns in 3D
   (near pieces move more than far ones). The count sets how many float at once. */
(() => {
  const { LIST, h, img, Inspector, counter, slice, brand, ready, RM } = P;
  brand("Float");
  const stage = h("main", { class: "s9", "aria-label": "Floating products" }); const world = h("div", { class: "s9-w" }); stage.append(world); document.body.append(stage);
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  let dir = 1, nodes = [], tx = 0, ty = 0, cx = 0, cy = 0, t0 = performance.now();
  addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
  function render(st) {
    const items = slice(st), n = items.length;
    nodes.forEach((o) => { o.el.animate([{ opacity: 1 }, { opacity: 0, transform: o.el.style.transform + ` translateZ(${dir * 700}px)` }], { duration: 550, easing: "cubic-bezier(.5,0,.7,.4)", fill: "forwards" }); setTimeout(() => o.el.remove(), 550); });
    const W = innerWidth, H = innerHeight - 140, cols = n === 1 ? 1 : Math.ceil(Math.sqrt(n * W / H)), rows = Math.ceil(n / cols);
    nodes = items.map((p, k) => { const c = k % cols, r = Math.floor(k / cols);
      const size = n === 1 ? Math.min(H * 0.7, W * 0.5) : Math.min(W / cols, H / rows) * (0.72 + rnd(k) * 0.25);
      const x = n === 1 ? 0 : ((c + 0.5) / cols - 0.5) * W * 0.86 + (rnd(k + 7) - 0.5) * 40, y = n === 1 ? 0 : ((r + 0.5) / rows - 0.5) * H * 0.8 + (rnd(k + 3) - 0.5) * 40, z = n === 1 ? 0 : (rnd(k + 11) - 0.5) * 320;
      const el = h("button", { class: "s9-c", type: "button", "aria-label": `Open ${p.name}`, style: `width:${size}px;height:${size * 1.2}px;margin:${-size * 0.6}px 0 0 ${-size / 2}px` }, img(p, n < 6), h("span", {}, p.name));
      el.addEventListener("click", () => Inspector.open(LIST, LIST.indexOf(p), el)); world.append(el);
      el.animate([{ opacity: 0, transform: `translate3d(${x}px,${y}px,${z - dir * 900}px)` }, { opacity: 1, transform: `translate3d(${x}px,${y}px,${z}px)` }], { duration: 800, delay: k * 40, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
      return { el, x, y, z, ph: rnd(k + 5) * 6.28 }; });
  }
  (function loop(t) { requestAnimationFrame(loop); if (Inspector.isOpen() || document.hidden) return; const k = RM.matches ? 1 : 0.05; cx += (tx - cx) * k; cy += (ty - cy) * k; const s = (t - t0) / 1000;
    world.style.transform = `rotateY(${(cx * 10).toFixed(2)}deg) rotateX(${(-cy * 7).toFixed(2)}deg)`;
    nodes.forEach((o) => { const bob = RM.matches ? 0 : Math.sin(s * 0.8 + o.ph) * 10; o.el.style.transform = `translate3d(${o.x}px,${(o.y + bob).toFixed(1)}px,${o.z}px) rotateZ(${(Math.sin(s * 0.5 + o.ph) * 1.5).toFixed(2)}deg)`; }); })(t0);
  const C = counter(render, { start: 10 });
  P.scrollPager((d) => { if (C.st.n < LIST.length) { dir = d; C.page(d); } }, { cool: 800 }); ready();
})();
