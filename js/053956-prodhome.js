  /* =================== Product home (web): the lists trimmed ===================
     Menswear & Womenswear: Pinned and Line-up; Line-up opens.
     Categories: the Grid only; a plus at the right of its header leads to every category.
     Collections: Sideways, Bento, Mosaic, Moving rows and Moodboard; Moodboard opens. */
  { const trim = (k, B, names) => { const L = HVL[k], ix = names.map((n) => L.findIndex((x) => x[0] === n)).filter((i) => i >= 0);
      const nl = ix.map((i) => L[i]), nb = ix.map((i) => B[i]); L.length = 0; L.push(...nl); B.length = 0; B.push(...nb); };
    trim("gen", HVG, ["Pinned, side by side", "Line-up"]);
    trim("cats", HVC, ["Grid"]);
    trim("cols", HVK, ["Sideways", "Bento", "Mosaic", "Moving rows", "Moodboard"]);
    HVDEF.gen = HVL.gen.findIndex((x) => x[0] === "Line-up") + 1 || 1;
    HVDEF.cats = 1;
    HVDEF.cols = HVL.cols.findIndex((x) => x[0] === "Moodboard") + 1 || 1;
    HVL.gen[HVDEF.gen - 1][1] = "Garments hanging from one line at their true length, drifting gently; one band per department";
    /* Categories: no "All 30 categories" button below; a plus at the right of the header instead */
    const one = HVC[0];
    HVC[0] = () => { const all = hxCats().length, lab = `All ${all} categories`;
      return one().replace(/<div class="hv-more">[\s\S]*?<\/div>/, "")
        .replace(/(<header class="hv-mt[^"]*">[\s\S]*?)(<\/header>)/, `$1<button type="button" class="hv-plus" data-go="#/hub/categories" aria-label="${lab}" title="${lab}">${ico("plus")}</button>$2`); }; }
  /* Line-up, redrawn: the name centred above; six garments centred below, each hanging on its own soft panel
     and swaying very slightly, as if just hung up. No arrows on the garments. */
  { const li = HVL.gen.findIndex((x) => x[0] === "Line-up"); if (li >= 0) HVG[li] = () => hvGenSec(`<div class="hv-lb hv-lb2">${groups().map((x, i) => `<div class="hv-lb-b fz-r" style="--ri:${i}">
      <button type="button" class="hv-lb-h" data-go="#/hub/${x.g}"><b>${x.t}</b><small>${x.n} styles</small></button>
      <div class="hv-lb-r">${hxPick(x.L, 4).map((p, j) => `<button type="button" data-go="${hvPG(p, x.g)}" aria-label="${esc(p.name)}" style="--h:${hvLen(p.cat)};--c:${p.color || "#888"};--j:${j}"><span class="hv-lb-m">${fzG(p)}</span></button>`).join("")}</div></div>`).join("")}</div>`, "hv-fit"); }
