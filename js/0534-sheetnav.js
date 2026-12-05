  /* =================== Layout sheet: compact ===================
     The four choices on one short page: Layout (the family), Grid (the options in it), Spacing, Header.
     Each section names its current value; every control is a plain button carrying the value it sets
     (data-gl / data-gsp / data-ghd), so the sheet's one click handler serves them all. */
  const LFAM = [["grids", "Grids", GRIDK], ["framed", "Framed", FRK], ["mosaic", "Mosaic", MOSK], ["views", "Views", null]];
  const lfamK = (f) => f[2] || LAYOUTS.prodList.map((x) => x[0]).filter((k) => !GRIDK.includes(k) && !FRK.includes(k) && !MOSK.includes(k));
  const famOf = (v) => LFAM.find((f) => lfamK(f).includes(v)) || LFAM[0];
  const famPick = (f, v) => lfamK(f).includes(v) ? v : lfamK(f)[0];
  const lrow = (k) => LAYOUTS.prodList.find((x) => x[0] === k) || [k, k, ""];
  const SPK = [["", "Original"], ["0", "Edge"], ["4", "4"], ["8", "8"], ["16", "16"], ["24", "24"], ["32", "32"]];
  const spName = (k) => k === "" ? "Original" : k === "0" ? "Edge to edge" : k + " px";
  const HDK = [["solid", "Solid", "Icons on the page colour"], ["invert", "Inverted", "Flips colour over pictures"]];
  const lcur = () => ({ sp: S.L.gsp || "", hd: S.L.ghd || "solid" });
  const ar = (on) => ` aria-pressed="${on}"`;
  const short = (f, name) => name.replace(f[1] + " · ", "");

  function LSV(s, v) { const f = famOf(v), c = lcur(), o = lrow(v);
    const head = (l, val) => `<span class="eyebrow">${l}<em>${esc(val)}</em></span>`;
    const fams = LFAM.map((x) => { const on = f === x;
      return `<button type="button" class="lsx-fam${on ? " on" : ""}" data-gl="${famPick(x, v)}" data-f="fam-${x[0]}"${ar(on)}>${sch(lfamK(x)[0])}<b>${x[1]}</b><small>${lfamK(x).length}</small></button>`; }).join("");
    const tiles = lfamK(f).map((k) => { const on = k === v, r = lrow(k);
      return `<button type="button" class="lsx-t${on ? " on" : ""}" data-gl="${k}" data-f="gl-${k}"${ar(on)} title="${esc(r[2])}">${sch(k)}<b>${esc(short(f, r[1]))}</b></button>`; }).join("");
    const gap = (k) => k === "" ? 3 : k === "0" ? 1 : Math.max(1, Math.min(5, +k / 5));
    const sps = SPK.map(([k, l]) => { const on = c.sp === k;
      return `<button type="button" class="lsx-sp${on ? " on" : ""}" data-gsp="${k}" data-f="sp-${k || "o"}"${ar(on)}><span class="lsx-g" style="--g:${gap(k)}px;--e:${k === "0" ? 0 : k === "" ? 4 : gap(k)}px"><i></i><i></i><i></i></span><b>${l}</b></button>`; }).join("");
    const hds = HDK.map(([k, l, d]) => { const on = c.hd === k;
      return `<button type="button" class="lsx-hd${on ? " on" : ""}" data-ghd="${k}" data-f="hd-${k}"${ar(on)}><span class="lo-hs lo-hs-${k}"><i></i><b>Aa</b><i></i></span><span><b>${l}</b><small>${d}</small></span></button>`; }).join("");
    return `<div class="lsx lsx-2">
      <section class="lsx-sec">${head("Layout", f[1])}<div class="lsx-fams">${fams}</div></section>
      <section class="lsx-sec">${head("Grid", short(f, o[1]))}<div class="lsx-tiles">${tiles}</div>${o[2] ? `<p class="lsx-desc">${esc(o[2])}</p>` : ""}</section>
      <section class="lsx-sec">${head("Spacing", spName(c.sp))}<div class="lsx-sps">${sps}</div></section>
      <section class="lsx-sec">${head("Header", c.hd === "invert" ? "Inverted" : "Solid")}<div class="lsx-hds">${hds}</div></section></div>`; }
