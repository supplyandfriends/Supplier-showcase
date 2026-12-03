/* 08 Lookbook — one hero, the rest as a contact sheet. 1 = the hero alone, 5 = hero + 4, 10 = hero + 9.
   Pick any thumbnail and it flies into the hero spot while the hero takes its place (shared-element morph). */
(() => {
  const { LIST, h, img, tilt, Inspector, counter, slice, brand, ready, RM } = P;
  brand("Lookbook");
  const stage = h("main", { class: "s8", "aria-label": "Lookbook: one large piece and a contact sheet" });
  const hero = h("section", { class: "s8-hero" }); const sheet = h("section", { class: "s8-sheet", "aria-label": "More pieces" });
  const info = h("div", { class: "s8-info", "aria-live": "polite" });
  stage.append(hero, sheet, info); document.body.append(stage);
  let items = [], hi = 0;
  function morph(from, to) { if (RM.matches || !from || !to) return; const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(); if (!a.width || !b.width) return;
    const ghost = from.cloneNode(true); ghost.className = "s8-ghost"; Object.assign(ghost.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` }); document.body.append(ghost);
    to.style.opacity = "0"; ghost.animate([{ transform: "none" }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width},${b.height / a.height})` }], { duration: 620, easing: "cubic-bezier(.65,0,.2,1)", fill: "forwards" }).onfinish = () => { ghost.remove(); to.style.opacity = ""; }; }
  function draw(fromEl) {
    const p = items[hi]; const prevHeroImg = hero.querySelector("img");
    hero.textContent = ""; const hb = h("button", { class: "s8-hb", type: "button", "aria-label": `Inspect ${p.name}` }, img(p, true)); tilt(hb, { max: 6, scale: 1 }); hb.addEventListener("click", () => Inspector.open(LIST, LIST.indexOf(p), hb)); hero.append(hb);
    info.textContent = ""; info.append(h("small", {}, `${String(LIST.indexOf(p) + 1).padStart(2, "0")} · ${p.note}`), h("b", {}, p.name));
    info.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.2,.8,.2,1)" });
    sheet.textContent = ""; let swapped = null;
    items.forEach((q, k) => { if (k === hi) return; const t = h("button", { class: "s8-t", type: "button", "aria-label": `Show ${q.name}` }, img(q, false)); t.addEventListener("click", () => { const from = t.querySelector("img"); hi = k; draw(from); }); sheet.append(t); if (prevHeroImg && q === prevHeroImg._p) swapped = t.querySelector("img"); });
    hero.querySelector("img")._p = p;
    if (fromEl) { morph(fromEl, hero.querySelector("img")); if (swapped && prevHeroImg) { const g = prevHeroImg; morph(Object.assign(g, {}), swapped); } }
    stage.dataset.n = items.length > 10 ? "all" : items.length;
  }
  const C = counter((st) => { items = slice(st); hi = 0; draw(); [...sheet.children].forEach((t, k) => t.animate([{ opacity: 0, transform: "translateY(16px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: k * 30, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" })); }, { start: 10 });
  P.scrollPager((d) => { if (items.length === 1 || (d > 0 && hi === items.length - 1) || (d < 0 && hi === 0)) { C.page(d); if (d < 0) { hi = items.length - 1; draw(); } return; }
    const from = sheet.children[d > 0 ? hi : hi - 1]?.querySelector("img"); hi += d; draw(from); }, { cool: 420 });
  ready();
})();
