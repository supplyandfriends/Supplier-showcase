  /* =================== Product home: Menswear & Womenswear without the moodboards; more for Categories ===================
     The moodboard variant for the two departments is gone. Categories gets six more: three card ideas
     (Fan, Close-up, Turn) and three new ways to lay the whole set out (Index, Columns, Shelf). */
  { const i = HVL.gen.findIndex((x) => /moodboard/i.test(x[0])); if (i >= 0) { HVL.gen.splice(i, 1); HVG.splice(i, 1); } }

  const cxHead = () => { const all = hxCats(); return hvMT("#/hub/categories", "Categories", `${all.length} categories`); };
  const cxMore = () => `<div class="hv-more">${hvVA("#/hub/categories", `All ${hxCats().length} categories`)}</div>`;
  const cxSec = (body, kind) => hvNH("cats", cxHead() + body + cxMore(), `hv-fit hv-cats hv-cats-${kind}`);
  const cxTint = (x) => ((fzGs(x, 1)[0] || {}).color || "#ddd");

  HVC.push(hvCatsK("fan"), hvCatsK("close"), hvCatsK("turn"),
    /* index: the names large down the left; the garments of the one you point at stand on its colour, right */
    () => { const I = hvCI(10);
      return cxSec(`<div class="cx-ix" data-cxw><ol class="cx-ix-l">${I.map((x, i) => `<li><button type="button" data-go="${x.h}" data-cxi="${i}" class="${i ? "" : "on"}"><small>${pad2(i + 1)}</small><b>${esc(x.t)}</b><em>${x.L.length} styles</em>${hvAr}</button></li>`).join("")}</ol>
        <div class="cx-ix-r">${I.map((x, i) => `<button type="button" class="cx-ix-p${i ? "" : " on"}" data-go="${x.h}" data-cxp="${i}" style="--c:${cxTint(x)}" tabindex="-1" aria-hidden="true">${fzGs(x, 3).map((p, k) => `<span style="--k:${k}">${fzG(p)}</span>`).join("")}</button>`).join("")}</div></div>`, "index"); },
    /* columns: every category as a tall tinted column across the screen; the one you point at opens wide */
    () => { const I = hvCI(8);
      return cxSec(`<div class="cx-co" data-cxw>${I.map((x, i) => `<button type="button" class="cx-co-c${i ? "" : " on"}" data-go="${x.h}" data-cxi="${i}" style="--c:${cxTint(x)}" aria-label="${esc(x.t)}, ${x.L.length} styles">
        <span class="cx-co-m">${fzGs(x, 3).map((p, k) => `<span style="--k:${k}">${fzG(p)}</span>`).join("")}</span><span class="cx-co-t"><small>${pad2(i + 1)}</small><b>${esc(x.t)}</b><em>${x.L.length} styles</em></span>${hvAr}</button>`).join("")}</div>`, "columns"); },
    /* shelf: one row of tall cards, every category, dragged or scrolled sideways */
    () => { const I = hxCats();
      return cxSec(`<div class="cx-sh" data-noscroll-x>${I.map((x, i) => `<button type="button" class="cx-sh-c" data-go="${x.h}" style="--c:${cxTint(x)};--ri:${i % 5}" aria-label="${esc(x.t)}, ${x.L.length} styles"><span class="cx-sh-m">${fzG(fzGs(x, 1)[0])}</span><span class="hv-cc-t"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>${hvAr}</button>`).join("")}</div>`, "shelf"); });
  HVL.cats.push(["Fan", "Eight categories; three garments fanned out on each card, opening wider as you point"],
    ["Close-up", "Eight categories; a close-up of the fabric with one garment standing in front"],
    ["Turn", "Eight categories; point at a card and it turns through three of its garments"],
    ["Index", "The names large down the left; point at one to see its garments on its own colour"],
    ["Columns", "Eight tall tinted columns across the screen; the one you point at opens wide"],
    ["Shelf", "Every category as a tall card in one row; drag or scroll sideways"]);

  /* pointing at a name or a column brings it forward */
  document.addEventListener("pointerover", (e) => { const b = e.target.closest && e.target.closest("[data-cxw] [data-cxi]"); if (!b) return; const w = b.closest("[data-cxw]"), i = b.dataset.cxi;
    $$("[data-cxi]", w).forEach((x) => x.classList.toggle("on", x.dataset.cxi === i)); $$("[data-cxp]", w).forEach((x) => x.classList.toggle("on", x.dataset.cxp === i)); });
  document.addEventListener("focusin", (e) => { const b = e.target.closest && e.target.closest("[data-cxw] [data-cxi]"); if (b) b.dispatchEvent(new PointerEvent("pointerover", { bubbles: true })); });
  /* the shelf scrolls sideways with the wheel and can be dragged */
  new MutationObserver(() => $$(".cx-sh:not([data-w])").forEach((r) => { r.dataset.w = 1; shelfDrag(r);
    r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { const a = r.scrollLeft; r.scrollBy({ left: e.deltaY }); if (r.scrollLeft !== a) e.preventDefault(); } }, { passive: false }); }))
    .observe(document.getElementById("main") || document.body, { childList: true, subtree: true });
