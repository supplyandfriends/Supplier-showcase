/* 01 Stage — the collection stands on a lit stage, five across. Scroll down for more; each piece rises into place,
   leans toward the cursor, and the room takes the colour of what you point at. */
(() => {
  const { LIST, h, img, tilt, Inspector, brand, ready, RM } = P;
  brand("Stage");
  const glow = h("div", { class: "s1-glow", "aria-hidden": "true" });
  const stage = h("main", { class: "s1", "aria-label": "Product stage. Scroll for more." });
  document.body.append(glow, stage);
  const tint = (p) => glow.style.setProperty("--c", p.color);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in"); }), { root: stage, rootMargin: "0px 0px -6% 0px" });
  LIST.forEach((p, k) => { const im = img(p, false); im.loading = "lazy";
    const b = h("button", { class: "s1-c", type: "button", "aria-label": `Open ${p.name}` }, im, h("span", { class: "s1-n" }, p.name));
    if (!RM.matches) tilt(b, { max: 8 }); else b.classList.add("in");
    b.addEventListener("click", () => Inspector.open(LIST, k, b)); b.addEventListener("pointerenter", () => tint(p));
    stage.append(b); io.observe(b); });
  if (LIST[0]) tint(LIST[0]);
  ready();
})();
