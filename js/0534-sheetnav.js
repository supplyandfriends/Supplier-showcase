  /* =================== Layout sheet: five easier ways to move through it ===================
     The same four choices (Layout, Grid, Spacing, Header) laid out five ways, plus the original cards.
     A row at the top of the sheet switches between them so they can be compared.
     Every control is a plain button carrying the value it sets (data-gl / data-gsp / data-ghd),
     so the sheet's one click handler serves them all. */
  const LFAM = [["grids", "Grids", GRIDK], ["framed", "Framed", FRK], ["mosaic", "Mosaic", MOSK], ["views", "Views", null]];
  const lfamK = (f) => f[2] || LAYOUTS.prodList.map((x) => x[0]).filter((k) => !GRIDK.includes(k) && !FRK.includes(k) && !MOSK.includes(k));
  const famOf = (v) => LFAM.find((f) => lfamK(f).includes(v)) || LFAM[0];
  const lrow = (k) => LAYOUTS.prodList.find((x) => x[0] === k) || [k, k, ""];
  const SPK = [["", "Original"], ["0", "Edge"], ["4", "4"], ["8", "8"], ["16", "16"], ["24", "24"], ["32", "32"]];
  const spName = (k) => k === "" ? "Original" : k === "0" ? "Edge to edge" : k + " px";
  const HDK = [["solid", "Solid"], ["invert", "Inverted"]];
  const LSN = [["0", "Cards"], ["1", "Tabs"], ["2", "Compact"], ["3", "Accordion"], ["4", "Steppers"], ["5", "Rail"]];
  const LSEC = [["layout", "Layout"], ["grid", "Grid"], ["spacing", "Spacing"], ["header", "Header"]];
  let LST = "layout";
  const lsTab = (k) => { LST = (S.L.lsn === "3" && LST === k) ? "" : k; };
  const lcur = () => ({ sp: S.L.gsp || "", hd: S.L.ghd || "solid" });
  const famPick = (f, v) => lfamK(f).includes(v) ? v : lfamK(f)[0];
  const ar = (on) => ` aria-pressed="${on}"`;
  const pill = (attr, val, label, on, f) => `<button type="button" class="lsx-p${on ? " on" : ""}" data-${attr}="${val}" data-f="${f}"${ar(on)}>${label}</button>`;
  const chev = `<svg class="lsx-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg>`;
  const RICO = {
    layout: `<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>`,
    grid: `<rect x="3" y="5" width="5" height="6"/><rect x="9.5" y="5" width="5" height="6"/><rect x="16" y="5" width="5" height="6"/><rect x="3" y="13" width="5" height="6"/><rect x="9.5" y="13" width="5" height="6"/><rect x="16" y="13" width="5" height="6"/>`,
    spacing: `<path d="M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>`,
    header: `<rect x="3" y="4" width="18" height="4"/><rect x="3" y="11" width="18" height="9" opacity=".35"/>` };
  const rico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${RICO[k]}</g></svg>`;

  /* the four sections, compact */
  const secLayout = (v, cls = "") => `<div class="lsx-fams ${cls}">${LFAM.map((f) => { const on = famOf(v) === f, k = famPick(f, v);
    return `<button type="button" class="lsx-fam${on ? " on" : ""}" data-gl="${k}" data-f="fam-${f[0]}"${ar(on)}>${sch(lfamK(f)[0])}<b>${f[1]}</b><small>${lfamK(f).length}</small></button>`; }).join("")}</div>`;
  const secGrid = (v, full) => `<div class="lsx-tiles">${lfamK(famOf(v)).map((k) => { const o = lrow(k), on = k === v;
    return `<button type="button" class="lsx-t${on ? " on" : ""}" data-gl="${k}" data-f="gl-${k}"${ar(on)} title="${esc(o[2])}">${sch(k)}<b>${esc(o[1])}</b>${full ? `<small>${esc(o[2])}</small>` : ""}</button>`; }).join("")}</div>`;
  const secSpacing = () => `<div class="lsx-seg lsx-seg-sp">${SPK.map(([k, l]) => pill("gsp", k, l, lcur().sp === k, "sp-" + (k || "o"))).join("")}</div>`;
  const secHeader = () => `<div class="lsx-seg">${HDK.map(([k, l]) => pill("ghd", k, l, lcur().hd === k, "hd-" + k)).join("")}</div>`;
  const valOf = (sec, v) => sec === "layout" ? famOf(v)[1] : sec === "grid" ? lrow(v)[1] : sec === "spacing" ? spName(lcur().sp) : HDK.find((h) => h[0] === lcur().hd)[1];
  const secBody = (sec, v, full) => sec === "layout" ? secLayout(v) : sec === "grid" ? secGrid(v, full) : sec === "spacing" ? secSpacing() : secHeader();

  /* 1 · Tabs: one section at a time */
  const vTabs = (s, v) => { const t = LST || "layout";
    return `<div class="lsx-tabs" role="tablist">${LSEC.map(([k, l]) => `<button type="button" role="tab" class="${t === k ? "on" : ""}" data-lstab="${k}" data-f="tab-${k}" aria-selected="${t === k}">${l}</button>`).join("")}</div>
      <div class="lsx-pane">${secBody(t, v, true)}</div>
      <p class="lsx-now">${LSEC.map(([k]) => `<span>${esc(valOf(k, v))}</span>`).join("")}</p>`; };
  /* 2 · Compact: everything on one short page */
  const vCompact = (s, v) => LSEC.map(([k, l]) => `<section class="lsx-sec"><span class="eyebrow">${l}<em>${esc(valOf(k, v))}</em></span>${secBody(k, v, false)}</section>`).join("");
  /* 3 · Accordion: rows that show the current choice; open one to change it */
  const vAcc = (s, v) => `<div class="lsx-acc">${LSEC.map(([k, l]) => { const open = LST === k;
    return `<div class="lsx-ac${open ? " open" : ""}"><button type="button" class="lsx-ac-h" data-lstab="${k}" data-f="ac-${k}" aria-expanded="${open}">${rico(k)}<b>${l}</b><span>${esc(valOf(k, v))}</span>${chev}</button>${open ? `<div class="lsx-ac-b">${secBody(k, v, false)}</div>` : ""}</div>`; }).join("")}</div>`;
  /* 4 · Steppers: step through each choice with ‹ ›, header is a switch */
  const lstep = (row, attr, list, curK, label) => { const i = Math.max(0, list.indexOf(curK)), n = list.length, pv = list[(i - 1 + n) % n], nx = list[(i + 1) % n];
    return `<div class="lsx-st"><span class="eyebrow">${label}</span><b>${label === "Grid" ? sch(curK) : ""}${esc(row)}</b>
      <button type="button" class="lsx-arr" data-${attr}="${pv}" data-f="st-${label}-p" aria-label="Previous ${label.toLowerCase()}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg></button>
      <button type="button" class="lsx-arr" data-${attr}="${nx}" data-f="st-${label}-n" aria-label="Next ${label.toLowerCase()}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/></svg></button></div>`; };
  const vSteps = (s, v) => { const f = famOf(v), c = lcur(), inv = c.hd === "invert";
    return `<div class="lsx-hero">${sch(v)}<span>${esc(lrow(v)[1])} · ${esc(spName(c.sp))} · ${inv ? "Inverted" : "Solid"}</span></div>
      ${lstep(f[1], "gl", LFAM.map((x) => famPick(x, v)), v, "Layout")}
      ${lstep(lrow(v)[1], "gl", lfamK(f), v, "Grid")}
      ${lstep(spName(c.sp), "gsp", SPK.map((x) => x[0]), c.sp, "Spacing")}
      <div class="lsx-st"><span class="eyebrow">Header</span><b>${inv ? "Inverted" : "Solid"}</b><button type="button" class="lsx-sw${inv ? " on" : ""}" role="switch" aria-checked="${inv}" data-ghd="${inv ? "solid" : "invert"}" data-f="hd-sw" aria-label="Inverted header"><i></i></button></div>`; };
  /* 5 · Rail: a column of sections on the left, the choices as a list on the right */
  const listRow = (attr, val, on, label, sub, f, pic = "") => `<button type="button" class="lsx-li${on ? " on" : ""}" data-${attr}="${val}" data-f="${f}"${ar(on)}>${pic}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</span><i class="lsx-dot"></i></button>`;
  const vRail = (s, v) => { const t = LST || "layout", c = lcur();
    const pane = t === "layout" ? LFAM.map((f) => listRow("gl", famPick(f, v), famOf(v) === f, f[1], `${lfamK(f).length} layouts`, "fam-" + f[0], sch(lfamK(f)[0]))).join("")
      : t === "grid" ? lfamK(famOf(v)).map((k) => listRow("gl", k, k === v, esc(lrow(k)[1]), esc(lrow(k)[2]), "gl-" + k, sch(k))).join("")
      : t === "spacing" ? SPK.map(([k]) => listRow("gsp", k, c.sp === k, spName(k), k === "" ? "Each layout's own" : k === "0" ? "1px between pictures" : "Sides, top and gaps", "sp-" + (k || "o"))).join("")
      : HDK.map(([k, l]) => listRow("ghd", k, c.hd === k, l, k === "solid" ? "Plain icons on the page colour" : "Flips colour over the pictures", "hd-" + k)).join("");
    return `<div class="lsx-rail"><nav>${LSEC.map(([k, l]) => `<button type="button" class="${t === k ? "on" : ""}" data-lstab="${k}" data-f="rl-${k}"${ar(t === k)}>${rico(k)}<b>${l}</b><small>${esc(valOf(k, v))}</small></button>`).join("")}</nav><div class="lsx-list">${pane}</div></div>`; };

  function LSV(s, v, cards) { const n = S.L.lsn || "0";
    const top = `<div class="lsx-style"><span>Sheet style</span><div>${LSN.map(([k, l]) => `<button type="button" class="${n === k ? "on" : ""}" data-lsn="${k}" data-f="lsn-${k}"${ar(n === k)}>${l}</button>`).join("")}</div></div>`;
    const body = n === "1" ? vTabs(s, v) : n === "2" ? vCompact(s, v) : n === "3" ? vAcc(s, v) : n === "4" ? vSteps(s, v) : n === "5" ? vRail(s, v) : cards(s, v);
    return top + `<div class="lsx lsx-${n}">${body}</div>`; }
