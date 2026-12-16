  /* =================== Phones: an app, not the website made small ===================
     The cutandsold mark top left; a tab bar at the bottom. On Home the bar holds the six parts. Inside a part
     it holds that part's own pages (Sampling … Packing; Menswear … All styles; the people; the kinds of film)
     with a back button. One layout per page, no layout or filter switches. */
  if (window.matchMedia && matchMedia("(max-width: 760px)").matches) {
    const root = document.documentElement; root.classList.add("mapp");
    const mImg = (src, eager) => src ? `<img src="${src}" alt="" ${eager ? "" : 'loading="lazy" '}decoding="async">` : "";
    const mVid = (f, poster) => f ? `<video muted loop playsinline preload="none" poster="${f.poster || poster}" data-src="${f.src}" data-mv></video>` : mImg(poster);
    const mHead = (t, go, gol) => `<div class="m-hh"><h2>${t}</h2>${go ? `<button type="button" data-go="${go}">${gol || "See all"}</button>` : ""}</div>`;
    const mCard = (go, media, t, s, cls = "") => `<button type="button" class="m-card ${cls}" data-go="${go}">${media}<span class="m-cc"><b>${t}</b>${s ? `<em>${s}</em>` : ""}</span></button>`;
    const mWire = (pg) => { const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().then(() => v.closest(".vw-t")?.classList.add("on")).catch(() => {}); } else if (v.src) v.pause(); }), { threshold: .35 });
      requestAnimationFrame(() => $$("video[data-mv], video[data-vwa]", pg).forEach((v) => io.observe(v)));
      pg.addEventListener("click", (e) => { const t = e.target.closest(".m-films .vw-t"); if (t) vwOpen(vwAll().all, +t.dataset.i); }); return pg; };

    /* ---------- Home ---------- */
    P.home = () => { const m = (k) => MHS.find((x) => x.k === k);
      const ids = ["sampling", "cutting", "sewing", "finishing", "packing"].filter((id) => D[id]);
      return mWire(page(`<div class="m-pg m-home">
        <section class="m-hero">${mhBg(MHS[0])}<div class="m-hero-t"><span class="m-eb">Istanbul Tekstil · since 1985</span><h1>Garments made under one roof, in Istanbul.</h1><p>${mhLine}</p></div></section>
        <section class="m-sec">${mHead("Find your way around")}<div class="m-grid">
          ${mCard("#/production", mVid(m("production").f, m("production").im.src), "Production", m("production").n, "wide")}
          ${mCard("#/office", mImg(m("office").im.src, 1), OFFICE.short, m("office").n)}
          ${mCard("#/people", mImg(PP.mike && PP.mike.photo ? M[PP.mike.photo].src : m("people").im.src, 1), "People", m("people").n)}
          ${mCard("#/collection", `<span class="m-gar">${PRODUCTS.filter((p) => p.src).slice(0, 3).map((p) => `<img src="${p.src}" alt="">`).join("")}</span>`, "Product", m("collection").n, "light")}
          ${mCard("#/explore", mVid(m("explore").f, m("explore").im.src), "Explore", m("explore").n)}
        </div></section>
        <section class="m-sec m-dk">${mHead("Watch it being made", "#/explore", `All ${vwAll().all.length}`)}<div class="m-row m-films">${vwAll().all.slice(0, 12).map((x, i) => vwT(x, i)).join("")}</div></section>
        <section class="m-sec">${mHead("From sample to export", "#/production", "Production")}<div class="m-row m-proc">${ids.map((id) => mCard(`#/production/${id}`, mImg((cover(D[id]) || {}).src), esc(D[id].label), esc(mhNote(id, 0)), "tall")).join("")}</div></section>
        <section class="m-sec">${mHead("See the product", "#/collection", `All ${PRODUCTS.length}`)}<div class="m-row m-shelf">${PRODUCTS.filter((p) => p.src).slice(0, 16).map((p) => `<button type="button" class="m-pi" data-go="#/product/${p.id}/${p.group === "Mens" ? "men" : "women"}" aria-label="${esc(p.name)}">${mImg(p.src)}</button>`).join("")}</div></section>
      </div>`, "m-page m-homep"));
    };

    /* ---------- Production and Office: the part, then its topics ---------- */
    const mSec = (sec) => { const T = inSec(sec), all = mxAll(sec), k = MHS.find((x) => x.k === sec) || {};
      const intro = sec === "production" ? "Garment production since 1985, exporting to the UK, Europe and the US." : "Head office is in Kağıthane, Istanbul.";
      return mWire(page(`<div class="m-pg m-secp">
        <section class="m-hero m-hero-s">${k.f ? mhBg(k) : mImg((k.im || {}).src, 1)}<div class="m-hero-t"><span class="m-eb">${esc(SEC[sec].sub)}</span><h1>${esc(SEC[sec].title)}</h1><p>${esc(intro)}</p><small>${mxCount(all)}</small></div></section>
        <section class="m-sec">${mHead("Topics")}<div class="m-list">${T.map((d) => { const n = all.filter((x) => x.d === d); return `<button type="button" class="m-topic" data-go="#/${sec}/${d.id}"><span class="m-tm">${mImg((cover(d) || {}).src)}</span><span class="m-tt"><b>${esc(d.label)}</b><em>${mxCount(n)}</em>${notes(d) && notes(d)[0] ? `<p>${esc(notes(d)[0])}</p>` : ""}</span></button>`; }).join("")}</div>
        <button type="button" class="m-all" data-go="#/${sec}/all">All photos and films</button></section>
      </div>`, "m-page"));
    };
    { const op = P.production, oo = P.office; P.production = (r) => r && r.a ? op(r) : mSec("production"); P.office = (r) => r && r.a ? oo(r) : mSec("office"); }

    /* ---------- Product ---------- */
    P.collection = () => { const k = MHS.find((x) => x.k === "collection") || {}, cats = hxCats().slice(0, 8), cols = hvKI();
      const dept = (g, t) => { const L = PRODUCTS.filter((p) => p.group === (g === "men" ? "Mens" : "Womens")); return mCard(`#/hub/${g}`, `<span class="m-gar m-gar1">${mImg((hxPick(L, 1)[0] || {}).src, 1)}</span>`, t, `${L.length} styles`, "light"); };
      return mWire(page(`<div class="m-pg m-prod">
        <section class="m-hero m-hero-s">${k.f ? mhBg(k) : mImg((k.im || {}).src, 1)}<div class="m-hero-t"><span class="m-eb">The range</span><h1>Product</h1><p>${PRODUCTS.length} cut &amp; sew styles for women and men.</p></div></section>
        <section class="m-sec"><div class="m-grid m-two">${dept("men", "Menswear")}${dept("women", "Womenswear")}</div></section>
        <section class="m-sec">${mHead("Categories", "#/hub/categories", `All ${CATS.length}`)}<div class="m-grid m-two m-cats">${cats.map((x) => `<button type="button" class="m-cat" data-go="${x.h}"><span>${mImg((hxPick(x.L, 1)[0] || {}).src)}</span><b>${esc(x.t)}</b><em>${x.L.length} styles</em></button>`).join("")}</div></section>
        <section class="m-sec">${mHead("Collections", "#/hub/collections", `All ${cols.length}`)}<div class="m-row m-cols">${cols.map((x) => mCard(x.h, mImg(hvKD(x)[0]), esc(x.t), `${x.L.length} styles`, "tall")).join("")}</div></section>
        <section class="m-sec"><button type="button" class="m-all" data-go="#/set/all">All ${PRODUCTS.length} styles</button></section>
      </div>`, "m-page"));
    };

    /* ---------- the bar at the bottom ---------- */
    const PSUB = [["#/hub/men", "Menswear", (r) => r.name === "hub" && r.a === "men"], ["#/hub/women", "Womenswear", (r) => r.name === "hub" && r.a === "women"], ["#/hub/categories", "Categories", (r) => r.name === "hub" && r.a === "categories"],
      ["#/hub/collections", "Collections", (r) => r.name === "hub" && r.a === "collections"], ["#/set/all", "All styles", (r) => r.name === "set"]];
    const mPart = (r) => { if (["production", "office"].includes(r.name)) return r.name; if (r.name === "place") return (D[r.a] || {}).sec || "production";
      if (["people", "person", "team"].includes(r.name)) return "people"; if (["collection", "hub", "set", "product", "saved"].includes(r.name)) return "collection"; return r.name; };
    const chip = (go, l, on, attr = "") => `<button type="button" class="m-chip${on ? " on" : ""}" ${go ? `data-go="${go}"` : ""} ${attr} ${on ? 'aria-current="page"' : ""}>${l}</button>`;
    const bar = $("#mbar") || (() => { const b = document.createElement("nav"); b.id = "mbar"; b.className = "mbar"; b.setAttribute("aria-label", "Main"); document.body.append(b); return b; })();
    const logo = $("#mlogo") || (() => { const b = document.createElement("button"); b.id = "mlogo"; b.type = "button"; b.className = "mlogo"; b.dataset.go = "#/home"; b.setAttribute("aria-label", "Home"); b.innerHTML = window.CS_MARK || ""; document.body.append(b); return b; })();
    const draw = () => { const r = parse(), p = mPart(r), top = r.name === p && !r.a;
      let h = "";
      if (p === "home" || !["production", "office", "people", "collection", "explore"].includes(p)) {
        h = `<div class="mb-tabs">${NAV.filter(([k]) => k !== "saved").map(([k, l, i]) => `<button type="button" class="mb-t${p === k ? " on" : ""}" data-go="#/${k}" ${p === k ? 'aria-current="page"' : ""}>${ico(i)}<span>${esc(k === "office" ? OFFICE.short : l)}</span></button>`).join("")}</div>`;
      } else {
        const back = top || p === "explore" ? "#/home" : p === "people" ? "#/people" : p === "collection" ? "#/collection" : `#/${p}`;
        let c = "";
        if (p === "production" || p === "office") c = chip(`#/${p}`, "Overview", top) + inSec(p).map((d) => chip(`#/${p}/${d.id}`, esc(d.label), r.a === d.id || (r.name === "place" && r.a === d.id))).join("") + chip(`#/${p}/all`, "All", r.a === "all");
        else if (p === "people") c = chip("#/people", "Everyone", r.name === "people") + PEOPLE.map((x) => chip(`#/person/${x.id}`, esc(x.name.split(" ").slice(-1)[0] === "Ariti" ? "Mike" : x.name.split(" ")[0]), r.name === "person" && r.a === x.id)).join("");
        else if (p === "collection") c = chip("#/collection", "Overview", top) + PSUB.map(([g, l, f]) => chip(g, l, f(r))).join("");
        else if (p === "explore") { const f = (VWK.some((x) => x[0] === S.L.vwf) ? S.L.vwf : "all"); c = VWK.filter(([k]) => (vwAll()[k] || []).length).map(([k, l]) => chip("", `${l} <small>${vwAll()[k].length}</small>`, f === k, `data-mvf="${k}"`)).join(""); }
        h = `<div class="mb-sub"><button type="button" class="mb-back" data-go="${back}" aria-label="Back">${ico("back")}</button><div class="mb-chips">${c}</div></div>`;
      }
      bar.innerHTML = h; bar.classList.toggle("dk", p === "explore");
      const on = $(".m-chip.on", bar); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
      root.classList.toggle("m-onhome", p === "home"); };
    bar.addEventListener("click", (e) => { const f = e.target.closest("[data-mvf]"); if (f) { S.L.vwf = f.dataset.mvf; save(); route(); } });
    new MutationObserver(() => draw()).observe($("#main"), { childList: true });
    addEventListener("hashchange", () => setTimeout(draw, 0));
    draw();
  }
