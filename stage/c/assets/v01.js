/* 01 Stage — products stand on a lit stage. 1 = a single hero, 5 = a line-up, 10 = two rows. Layout morphs (FLIP),
   pages slide, every piece tilts toward the cursor, and the room takes the colour of what you look at. */
(() => {
  const { LIST, h, img, tilt, Inspector, counter, slice, brand, ready, flip, SM } = P;
  brand("Stage");
  document.body.append(h("p", { class: "s1-hint" }, "Scroll up, down or sideways to see more"));
  const glow = h("div", { class: "s1-glow", "aria-hidden": "true" });
  const stage = h("main", { class: "s1", "aria-label": "Product stage" });
  document.body.append(glow, stage);
  const cards = new Map();
  const card = (p) => { if (cards.has(p.id)) { const c = cards.get(p.id); c.getAnimations().forEach((x) => x.cancel()); return c; } const b = h("button", { class: "s1-c", type: "button", "aria-label": `Open ${p.name}` }, img(p, false), h("span", { class: "s1-n" }, p.name));
    tilt(b, { max: 9 }); b.addEventListener("click", () => Inspector.open(LIST, LIST.indexOf(p), b));
    b.addEventListener("pointerenter", () => tint(p)); cards.set(p.id, b); return b; };
  const tint = (p) => glow.style.setProperty("--c", p.color);
  function render(st, dir) {
    const items = slice(st), n = items.length;
    stage.dataset.n = n > 10 ? "all" : n; stage.style.setProperty("--n", n);
    const els = () => [...stage.children];
    if (dir) { // slide the old page out, new one in
      const old = els(); old.forEach((e, k) => e.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 120}px) rotateY(${dir * 25}deg)`, opacity: 0 }], { duration: 300, easing: "cubic-bezier(.6,0,.4,1)", delay: k * 15, fill: "forwards" }));
      setTimeout(() => { stage.textContent = ""; items.forEach((p) => stage.append(card(p))); stage.querySelectorAll(".s1-c").forEach((e, k) => e.animate([{ transform: `translateX(${dir * 140}px) rotateY(${-dir * 25}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)", delay: k * 35, fill: "backwards" })); }, 240 + old.length * 8);
    } else flip(els, () => { stage.textContent = ""; items.forEach((p) => stage.append(card(p))); });
    tint(items[0]);
  }
  const C = counter(render, { start: 5 });
  let busy = 0; P.scrollPager((d) => { if (C.st.n >= LIST.length) return; const now = performance.now(); if (now < busy) return; busy = now + 650; C.page(d); }, { cool: 650 });
  ready();
})();
