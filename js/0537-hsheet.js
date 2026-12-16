  /* =================== Product home: one corner button instead of the switch bars ===================
     The layouts, the earlier ones, Shapes and the menu all live in one side sheet that opens from a
     round button in the bottom-right corner. The menu starts tucked away; the cutandsold mark top-left
     brings it back, and the sheet can tuck it away again. */
  NAV_OFF.on = false; /* the menu shows by default: icons only, wider with labels when you point at it */
  { const b = $("#burger"); if (b) { b.innerHTML = window.CS_MARK || ""; b.setAttribute("aria-label", "Show menu"); b.title = "Show menu"; } }
  const hsetBtn = () => { let b = $("#hset"); if (!b) { b = document.createElement("button"); b.id = "hset"; b.type = "button"; b.className = "hset";
      b.setAttribute("aria-label", "Home layout and display"); b.title = "Layout"; b.innerHTML = ico("sliders"); document.body.append(b); b.addEventListener("click", () => { const n = parse().name; n === "people" ? peopleSheet() : n === "explore" ? vwSheet() : n === "home" ? mhSheet() : ["production", "office", "place"].includes(n) ? sxSheet() : homeSheet(); }); } root.classList.toggle("pset-on", parse().name === "people"); return b; };
  function homeSheet() {
    const v = curHome(), all = LAYOUTS.prodHome, main = all.filter((x) => !x[3]), fams = [...new Set(all.map((x) => x[3]).filter(Boolean))];
    const lo = ([k, nm, d]) => `<button type="button" class="lo${k === v ? " on" : ""}" data-hl="${k}" aria-pressed="${k === v}"><b>${esc(nm)}</b><small>${esc(d || "")}</small></button>`;
    const grp = (t, L) => L.length ? `<section class="hs-g"><h3>${esc(t)}</h3><div class="los">${L.map(lo).join("")}</div></section>` : "";
    const sw = (k, t, on, d) => `<button type="button" class="hs-sw${on ? " on" : ""}" data-hs="${k}" aria-pressed="${on}"><span><b>${t}</b><small>${d}</small></span><i aria-hidden="true"></i></button>`;
    sheet({ title: "Home", body: hvSheet() + fams.map((f) => grp(f[0].toUpperCase() + f.slice(1), all.filter((x) => x[3] === f))).join("")
        + `<section class="hs-g"><h3>Display</h3>${sw("nav", "Menu", !NAV_OFF.on, "Off: the cutandsold mark, top left, brings it back")}${sw("shapes", "Shapes", !!S.L.shapes, "Soft shapes behind the page")}</section>`,
      onClick: (e, w) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.hvo) { const [k, n] = b.dataset.hvo.split("|"); hvSet(k, +n); $$(`[data-hvo^="${k}|"]`, w).forEach((q) => { const on = q === b; q.classList.toggle("on", on); q.setAttribute("aria-pressed", on); }); return; }
        if (b.dataset.hcv) { const [k, x] = b.dataset.hcv.split("|"); S.L[k] = x; const pg = $("#main .page"), y = pg ? pg.scrollTop : 0; route(); requestAnimationFrame(() => { const p2 = $("#main .page"); if (p2) p2.scrollTop = y; });
          $$(`[data-hcv^="${k}|"]`, w).forEach((q) => { const on = q === b; q.classList.toggle("on", on); q.setAttribute("aria-pressed", on); }); return; }
        if (b.dataset.hl) { if (S.L.prodHome !== b.dataset.hl) { S.L.prodHome = b.dataset.hl; save(); closeSheet(); route(); } else closeSheet(); return; }
        if (b.dataset.hs === "nav") { NAV_OFF.on = !NAV_OFF.on; navMode(); renderNav(parse()); }
        if (b.dataset.hs === "shapes") { S.L.shapes = !S.L.shapes; save(); const pg = $("#main .page"); if (pg) bgShapes(pg); }
        if (b.dataset.hs) { const on = b.dataset.hs === "nav" ? !NAV_OFF.on : !!S.L.shapes; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); } } }); }
  addEventListener("hashchange", () => requestAnimationFrame(hsetBtn));
  requestAnimationFrame(hsetBtn);
