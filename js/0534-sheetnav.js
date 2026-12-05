  /* =================== Layout sheet: compact ===================
     The four choices on one short page: Layout (the family), Grid (the options in it), Spacing, Header.
     Each section names its current value; every control is a plain button carrying the value it sets
     (data-gl / data-gsp / data-ghd), so the sheet's one click handler serves them all. */
  const lrow = (k) => LAYOUTS.prodList.find((x) => x[0] === k) || [k, k, ""];
  const SPK = [["", "Original"], ["0", "Edge"], ["4", "4"], ["8", "8"], ["16", "16"], ["24", "24"], ["32", "32"]];
  const spName = (k) => k === "" ? "Original" : k === "0" ? "Edge to edge" : k + " px";
  const HDK = [["solid", "Solid", "Icons on the page colour"], ["invert", "Inverted", "Flips colour over pictures"]];
  const lcur = () => ({ sp: S.L.gsp || "", hd: S.L.ghd || "solid" });
  const ar = (on) => ` aria-pressed="${on}"`;

  function LSV(s, v) { const c = lcur(), o = lrow(v);
    const head = (l, val) => `<span class="eyebrow">${l}<em>${esc(val)}</em></span>`;
    const tiles = LAYOUTS.prodList.map(([k, n, d], i) => { const on = k === v;
      return `<button type="button" class="lsx-t${on ? " on" : ""}" data-gl="${k}" data-f="gl-${k}"${ar(on)} title="${esc(d)}">${sch(k)}<b>${esc(n)}</b></button>`; }).join("");
    const gap = (k) => k === "" ? 3 : k === "0" ? 1 : Math.max(1, Math.min(5, +k / 5));
    const sps = SPK.map(([k, l]) => { const on = c.sp === k;
      return `<button type="button" class="lsx-sp${on ? " on" : ""}" data-gsp="${k}" data-f="sp-${k || "o"}"${ar(on)}><span class="lsx-g" style="--g:${gap(k)}px;--e:${k === "0" ? 0 : k === "" ? 4 : gap(k)}px"><i></i><i></i><i></i></span><b>${l}</b></button>`; }).join("");
    const hds = HDK.map(([k, l, d]) => { const on = c.hd === k;
      return `<button type="button" class="lsx-hd${on ? " on" : ""}" data-ghd="${k}" data-f="hd-${k}"${ar(on)}><span class="lo-hs lo-hs-${k}"><i></i><b>Aa</b><i></i></span><span><b>${l}</b><small>${d}</small></span></button>`; }).join("");
    return `<div class="lsx lsx-2">
      <section class="lsx-sec">${head("Layout", o[1])}<div class="lsx-tiles lsx-10">${tiles}</div>${o[2] ? `<p class="lsx-desc">${esc(o[2])}</p>` : ""}</section>
      ${COLV.includes(v) || v === "mosaic" ? `<section class="lsx-sec">${head("Background", S.L.gbg === "off" ? "Hidden" : "Shown")}<div class="lsx-pv">${[["on", "Show background"], ["off", "Hide background"]].map(([k, n]) => `<button type="button" class="lsx-pvb${(S.L.gbg || "on") === k ? " on" : ""}" data-gbg="${k}" data-f="bg-${k}"${ar((S.L.gbg || "on") === k)}><b>${n}</b></button>`).join("")}</div></section>` : ""}
      <section class="lsx-sec">${head("Spacing", spName(c.sp))}<div class="lsx-sps">${sps}</div></section>
      <section class="lsx-sec">${head("Header", c.hd === "invert" ? "Inverted" : "Solid")}<div class="lsx-hds">${hds}</div></section>
      <section class="lsx-sec">${head("A product opens as", lname("pdp", curLayout("pdp")))}<div class="lsx-pv">${LAYOUTS.pdp.map(([k, n, d]) => { const on = k === curLayout("pdp");
        return `<button type="button" class="lsx-pvb${on ? " on" : ""}" data-pdpv="${k}" data-f="pv-${k}"${ar(on)} title="${esc(d)}"><b>${esc(n)}</b></button>`; }).join("")}</div></section></div>`; }
