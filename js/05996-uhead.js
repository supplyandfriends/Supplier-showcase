  /* =================== One header for every sub page (web) ===================
     Back on the left, then a small line naming where you are and the page title; the page's own
     controls (count, view, layout, previous / next) on the right. Same place, same size, on every
     sub page: Production and Offices pages, people, Menswear, Womenswear, Categories, Collections,
     each listing, each product, Saved. Back goes to the page you came from, else one level up. */
  const UH_HUB = { men: "Menswear", women: "Womenswear", categories: "Categories", collections: "Collections" };
  function uhInfo(r) {
    const n = r.name;
    if ((n === "production" || n === "office") && r.a) { const d = D[r.a];
      return { k: MX_NAME[n], t: r.a === "all" ? "Explore all" : r.a === "topics" ? "By topic" : d ? d.label : MX_NAME[n] }; }
    if (n === "place") { const d = D[r.a] || PLACES[0]; return { k: MX_NAME[d.sec], t: d.label }; }
    if (n === "person") { const p = PEOPLE.find((x) => x.id === r.a); return p ? { k: "People", t: p.name } : null; }
    if (n === "hub") return { k: "Product", t: UH_HUB[r.a] || "Product" };
    if (n === "set") { let s; try { s = setOf(r.a || "all"); } catch (e) { s = null; } const h = s ? hubOfSet(s) : "";
      return { k: UH_HUB[h] || "Product", t: s ? s.title : "All styles" }; }
    if (n === "product") { const p = PRODUCTS.find((x) => x.id === r.a); let s; try { s = setOf(r.b || "all"); } catch (e) { s = null; }
      return { k: s ? s.title : "Product", t: p ? p.name : "Product" }; }
    if (n === "saved") return { k: "", t: "Saved" };
    return null; }
  function uhFix() {
    if (root.classList.contains("mapp")) return; /* phones have their own top bar */
    const r = parse(), info = uhInfo(r); if (!info) return;
    /* a product opens over its listing: its header is the one in the overlay */
    const pg = r.name === "product" ? $("#main .ov-wrap .page") : $("#main > .page"); if (!pg) return;
    const hd = $(".pd-top", pg) || $("header.ph", pg); if (!hd) return; if (hd.dataset.uh) return uhEdge(hd, pg);
    const meta = [...hd.querySelectorAll("h1 small")].map((x) => x.textContent.trim()).filter(Boolean).join(" ");
    const keep = [...(hd.querySelector(".ph-r") || document.createElement("div")).childNodes].filter((x) => !(x.matches && x.matches(".pf-back")));
    hd.dataset.uh = 1; hd.classList.add("uh"); hd.innerHTML = `<button type="button" class="uh-b" data-gback aria-label="Back" title="Back">${ico("back")}</button>
      <div class="uh-t"><h1>${esc(info.t)}</h1></div><div class="uh-mid"></div><div class="ph-r uh-r">${meta ? `<span class="uh-m">${esc(meta)}</span>` : ""}</div>`;
    const R = $(".uh-r", hd); keep.forEach((x) => R.append(x));
    /* the page's tabs (the topics, for instance) sit in the header row, centred */
    const tabs = hd.nextElementSibling && hd.nextElementSibling.matches("nav.mx-chips") ? hd.nextElementSibling : null; if (tabs) $(".uh-mid", hd).append(tabs);
    /* Menswear, Womenswear, Categories, Collections: no stripe; the same floating tabs as the Product home */
    if (r.name === "hub") { hd.classList.add("uh-hub");
      $(".uh-mid", hd).innerHTML = `<nav class="uh-tabs" aria-label="Product">${Object.entries(UH_HUB).map(([k, t]) => `<button type="button" data-go="#/hub/${k}"${k === r.a ? ' class="cur" aria-current="page"' : ""}>${t}</button>`).join("")}</nav>`; }
    uhEdge(hd, pg);
    /* again once the page has settled its own padding */
    requestAnimationFrame(() => uhEdge(hd, pg)); setTimeout(() => uhEdge(hd, pg), 300); }
  /* every header runs from the left edge of the page area to its right edge, whatever padding the page has,
     so back and title always sit in the same place; it takes the page's own background */
  function uhEdge(hd, pg) { if (hd.closest(".ov-wrap")) return; const m = $("#main"); if (!m) return;
    hd.style.removeProperty("margin-left"); hd.style.removeProperty("margin-right");
    /* measured against the page itself, so a page still sliding or scaling in is measured right */
    const P = pg.getBoundingClientRect(), H = hd.getBoundingClientRect(), k = pg.offsetWidth ? P.width / pg.offsetWidth : 1, pr = P.left + pg.clientWidth * k;
    const cs = getComputedStyle(hd), ml = parseFloat(cs.marginLeft) || 0, mr = parseFloat(cs.marginRight) || 0;
    hd.style.setProperty("margin-left", `${Math.round(ml + (P.left - H.left) / k)}px`, "important"); hd.style.setProperty("margin-right", `${Math.round(mr + (H.right - pr) / k)}px`, "important");
    const bg = getComputedStyle(pg).backgroundColor; if (!hd.classList.contains("uh-hub") && bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) hd.style.setProperty("background", bg, "important"); }
  { let q = 0; const kick = () => { if (!q) q = requestAnimationFrame(() => { q = 0; uhFix(); }); };
    const m = document.getElementById("main"); if (m) new MutationObserver(kick).observe(m, { childList: true, subtree: true });
    addEventListener("hashchange", kick); addEventListener("resize", () => { const h = $("#main header.uh"); if (h) uhEdge(h, h.closest(".page")); }); }
  /* the header slips away while the page scrolls and comes back once it stops */
  { let tm = 0, inp = 0;
    /* hide only while the person scrolls (wheel, touch, keys), not when a page animates its own scroll; show again once they stop */
    const mark = () => { inp = performance.now(); };
    addEventListener("wheel", mark, { passive: true, capture: true }); addEventListener("touchmove", mark, { passive: true, capture: true });
    addEventListener("keydown", (e) => { if (/^(Arrow|Page|Space| |Home|End)/.test(e.key)) mark(); }, true);
    addEventListener("scroll", (e) => { if (root.classList.contains("mapp")) return; const t = e.target; if (!(t instanceof Element) || !t.matches("#main .page, #main .page *")) return;
      const hd = $("#main > .page header.uh"); if (!hd) return; const pg = hd.closest(".page"); if (pg.scrollTop < 40) { hd.classList.remove("uh-away"); return; }
      if (performance.now() - inp > 250) return;
      hd.classList.add("uh-away"); clearTimeout(tm); tm = setTimeout(() => hd.classList.remove("uh-away"), 420); }, { capture: true, passive: true });
    addEventListener("hashchange", () => { clearTimeout(tm); const hd = $("header.uh.uh-away"); if (hd) hd.classList.remove("uh-away"); }); }
