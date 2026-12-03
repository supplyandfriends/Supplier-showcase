/* 03 Compare — products side by side with linked zoom. Scroll on any of them and all zoom into the same spot;
   move and they all pan together, so fabrics, necklines and trims compare like-for-like. */
(() => {
  const { LIST, h, img, Inspector, counter, slice, brand, ready, flip, clamp } = P;
  brand("Compare");
  const stage = h("main", { class: "s3", "aria-label": "Compare products with linked zoom" });
  const tip = h("p", { class: "s3-tip" }, "Scroll to see more · double-click or pinch to zoom all together · + / − keys · click to open");
  const zl = h("span", { class: "s3-z" }, "1×");
  document.body.append(stage, tip);
  let Z = 1, fx = 0.5, fy = 0.4, panes = [];
  function apply() { panes.forEach((im) => { im.style.transformOrigin = `${fx * 100}% ${fy * 100}%`; im.style.transform = `scale(${Z})`; }); zl.textContent = `${Z.toFixed(1)}×`; stage.classList.toggle("is-z", Z > 1.01); }
  function render(st) {
    const items = slice(st); stage.dataset.n = items.length > 10 ? "all" : items.length;
    flip(() => [...stage.children], () => {
      stage.textContent = ""; panes = [];
      items.forEach((p) => { const im = img(p, true, "s3-i"); panes.push(im);
        const col = h("figure", { class: "s3-c" }, h("div", { class: "s3-f" }, im), h("figcaption", {}, p.name));
        const f = col.firstChild;
        f.addEventListener("pointermove", (e) => { const r = f.getBoundingClientRect(); fx = clamp((e.clientX - r.left) / r.width, 0, 1); fy = clamp((e.clientY - r.top) / r.height, 0, 1); apply(); panes.forEach((x) => x.parentNode.classList.toggle("is-src", x === im)); });
        f.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.altKey) return; e.preventDefault(); e.stopImmediatePropagation(); Z = clamp(Z * Math.exp(-e.deltaY * 0.01), 1, 5); apply(); }, { passive: false });
        f.addEventListener("dblclick", (e) => { e.preventDefault(); Z = Z > 1.2 ? 1 : 2.6; apply(); });
        let ct; f.addEventListener("click", () => { clearTimeout(ct); ct = setTimeout(() => Inspector.open(LIST, LIST.indexOf(p), f), 240); }); f.addEventListener("dblclick", () => clearTimeout(ct));
        stage.append(col); });
    }, { dur: 550 });
    apply();
  }
  addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (e.key === "+" || e.key === "=") { Z = clamp(Z * 1.4, 1, 5); apply(); } if (e.key === "-") { Z = clamp(Z / 1.4, 1, 5); apply(); } });
  const zb = (f) => h("button", { class: "s3-zb", type: "button", "aria-label": f > 1 ? "Zoom all in" : "Zoom all out", onclick: () => { Z = clamp(Z * f, 1, 5); apply(); } }, f > 1 ? "+" : "−");
  document.body.append(h("div", { class: "s3-zs" }, zb(1 / 1.4), zl, zb(1.4)));
  const C = counter(render, { options: [1, 2, 5, 10], start: 5, all: false, label: "Compare" });
  P.scrollPager((d) => C.page(d), { cool: 600 });
  ready();
})();
