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

    const mOwn = () => { const o = PP.mike; return o ? `<button type="button" class="m-own" data-dtp="mike" aria-label="Mike Ariti, Owner and General Manager">${face(o, "m-own-f")}<span><b>Mike Ariti ${FLAG_TR}</b><small>Owner &amp; General Manager</small></span></button>` : ""; };
    const mHeroT = (eb, h, line) => `<div class="m-hero-t m-c"><span class="m-eb">${eb}</span><h1>${h}</h1>${line ? `<p>${line}</p>` : ""}${mOwn()}</div>`;

    /* ---------- Home ---------- */
    P.home = () => { const m = (k) => MHS.find((x) => x.k === k);
      const media = (k) => k === "people" ? mImg(PP.mike && PP.mike.photo ? M[PP.mike.photo].src : m(k).im.src, 1) : k === "collection" ? `<span class="m-gar">${PRODUCTS.filter((p) => p.src).slice(0, 3).map((p) => `<img src="${p.src}" alt="">`).join("")}</span>` : m(k).f ? mVid(m(k).f, m(k).im.src) : mImg(m(k).im.src, 1);
      const name = (k) => k === "office" ? OFFICE.short : m(k).l;
      const pg = mWire(page(`<div class="m-pg m-home">
        <section class="m-film"><div class="m-fbg">${MHS.map((x, i) => `<div class="m-fl${i ? "" : " on"}">${mhBg(x, !i)}</div>`).join("")}</div>
          <div class="m-ft m-c"><span class="m-eb">Istanbul Tekstil · since 1985</span><h1>Made under one roof.</h1><p>${mhLine}</p>${mOwn()}</div>
          <div class="m-fd">${MHS.map((x, i) => `<i class="${i ? "" : "on"}"><b></b></i>`).join("")}</div></section>
        <section class="m-sec m-parts">${["production", "office", "people", "collection", "explore"].map((k) => mCard(`#/${k}`, media(k), name(k), m(k).n, k === "collection" ? "light" : "")).join("")}</section>
      </div>`, "m-page m-homep"));
      /* the film moves from part to part, as on the website */
      const L = $$(".m-fl", pg), Dt = $$(".m-fd i", pg); let k = 0;
      const to = (n) => { k = n % L.length; L.forEach((l, i) => { l.classList.toggle("on", i === k); mhPlay(l, i === k); }); Dt.forEach((d, i) => d.classList.toggle("on", i === k)); };
      const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if (!document.hidden) to(k + 1); }, 6000);
      return pg;
    };

    /* ---------- Production and Office: the part, then its topics ---------- */
    const mSec = (sec) => { const T = inSec(sec), all = mxAll(sec), k = MHS.find((x) => x.k === sec) || {};
      const intro = sec === "production" ? "Garment production since 1985, exporting to the UK, Europe and the US." : "Head office is in Kağıthane, Istanbul.";
      return mWire(page(`<div class="m-pg m-secp">
        <section class="m-hero m-hero-s">${k.f ? mhBg(k) : mImg((k.im || {}).src, 1)}${mHeroT(esc(SEC[sec].sub), esc(SEC[sec].title), esc(intro))}</section>
        <section class="m-sec">${mHead("Topics")}<div class="m-list">${T.map((d) => { const n = all.filter((x) => x.d === d); return `<button type="button" class="m-topic" data-go="#/${sec}/${d.id}"><span class="m-tm">${mImg((cover(d) || {}).src)}</span><span class="m-tt"><b>${esc(d.label)}</b><em>${mxCount(n)}</em>${notes(d) && notes(d)[0] ? `<p>${esc(notes(d)[0])}</p>` : ""}</span></button>`; }).join("")}</div>
        <button type="button" class="m-all" data-go="#/${sec}/all">All photos and films</button></section>
      </div>`, "m-page"));
    };
    { const op = P.production, oo = P.office; P.production = (r) => r && r.a ? op(r) : mSec("production"); P.office = (r) => r && r.a ? oo(r) : mSec("office"); }

    /* ---------- Product ---------- */
    P.collection = () => { const k = MHS.find((x) => x.k === "collection") || {}, cats = hxCats().slice(0, 8), cols = hvKI();
      const dept = (g, t) => { const L = PRODUCTS.filter((p) => p.group === (g === "men" ? "Mens" : "Womens")); return mCard(`#/hub/${g}`, `<span class="m-gar m-gar1">${mImg((hxPick(L, 1)[0] || {}).src, 1)}</span>`, t, `${L.length} styles`, "light"); };
      return mWire(page(`<div class="m-pg m-prod">
        <section class="m-hero m-hero-s">${k.f ? mhBg(k) : mImg((k.im || {}).src, 1)}${mHeroT("The range", "Product", `${PRODUCTS.length} cut &amp; sew styles for women and men.`)}</section>
        <section class="m-sec"><div class="m-grid m-two">${dept("men", "Menswear")}${dept("women", "Womenswear")}</div></section>
        <section class="m-sec">${mHead("Categories", "#/hub/categories", `All ${CATS.length}`)}<div class="m-grid m-two m-cats">${cats.map((x) => `<button type="button" class="m-cat" data-go="${x.h}"><span>${mImg((hxPick(x.L, 1)[0] || {}).src)}</span><b>${esc(x.t)}</b><em>${x.L.length} styles</em></button>`).join("")}</div></section>
        <section class="m-sec">${mHead("Collections", "#/hub/collections", `All ${cols.length}`)}<div class="m-row m-cols">${cols.map((x) => mCard(x.h, mImg(hvKD(x)[0]), esc(x.t), `${x.L.length} styles`, "tall")).join("")}</div></section>
        <section class="m-sec"><button type="button" class="m-all" data-go="#/set/all">All ${PRODUCTS.length} styles</button></section>
      </div>`, "m-page"));
    };

    /* ---------- People and Explore: the same opening, then their page ---------- */
    { const opp = P.people, oex = P.explore, m = (k) => MHS.find((x) => x.k === k) || {};
      const lead = (pg, k, eb, h, line) => { if (pg && pg.insertAdjacentHTML) { pg.classList.add("m-lead"); pg.insertAdjacentHTML("afterbegin", `<section class="m-hero m-hero-s">${k.f ? mhBg(k) : mImg((k.im || {}).src, 1)}${mHeroT(eb, h, line)}</section>`); mWire(pg); } return pg; };
      P.people = (r) => lead(opp(r), m("people"), "The team", "People", `${PEOPLE.length} people, from the office to the factory floor.`);
      P.explore = (r) => lead(oex(r), m("explore"), "Films", "Explore", `${vwAll().all.length} films, from the garments to the factory floor.`); }

    /* ---------- the bar at the bottom ---------- */
    const PSUB = [["#/hub/men", "Menswear", (r) => r.name === "hub" && r.a === "men"], ["#/hub/women", "Womenswear", (r) => r.name === "hub" && r.a === "women"], ["#/hub/categories", "Categories", (r) => r.name === "hub" && r.a === "categories"],
      ["#/hub/collections", "Collections", (r) => r.name === "hub" && r.a === "collections"], ["#/set/all", "All styles", (r) => r.name === "set"]];
    const mPart = (r) => { if (["production", "office"].includes(r.name)) return r.name; if (r.name === "place") return (D[r.a] || {}).sec || "production";
      if (["people", "person", "team"].includes(r.name)) return "people"; if (["collection", "hub", "set", "product", "saved"].includes(r.name)) return "collection"; return r.name; };
    const chip = (go, l, on, attr = "") => `<button type="button" class="m-chip${on ? " on" : ""}" ${go ? `data-go="${go}"` : ""} ${attr} ${on ? 'aria-current="page"' : ""}>${l}</button>`;
    const bar = $("#mbar") || (() => { const b = document.createElement("nav"); b.id = "mbar"; b.className = "mbar"; b.setAttribute("aria-label", "Main"); document.body.append(b); return b; })();
    const logo = $("#mlogo") || (() => { const b = document.createElement("button"); b.id = "mlogo"; b.type = "button"; b.className = "mlogo"; b.dataset.go = "#/home"; b.setAttribute("aria-label", "Home"); b.innerHTML = (window.CS_MARK || "") + `<span class="m-word">${window.CS_WORD || ""}</span>`; document.body.append(b); return b; })();
    const tbar = $("#mtop") || (() => { const b = document.createElement("header"); b.id = "mtop"; b.className = "mtop"; document.body.append(b); return b; })();
    const draw = () => { const r = parse(), p = mPart(r), top = r.name === p && !r.a;
      let h = "";
      if (p === "home" || !["production", "office", "people", "collection", "explore"].includes(p)) {
        h = `<div class="mb-tabs">${NAV.filter(([k]) => k !== "saved").map(([k, l, i]) => `<button type="button" class="mb-t${p === k ? " on" : ""}" data-go="#/${k}" ${p === k ? 'aria-current="page"' : ""}>${ico(i)}<span>${esc(k === "office" ? "Office" : l)}</span></button>`).join("")}</div>`;
      } else {
        const back = top || p === "explore" ? "#/home" : p === "people" ? "#/people" : p === "collection" ? "#/collection" : `#/${p}`;
        let c = "";
        if (p === "production" || p === "office") c = chip(`#/${p}`, "Overview", top) + inSec(p).map((d) => chip(`#/${p}/${d.id}`, esc(d.label), r.a === d.id || (r.name === "place" && r.a === d.id))).join("") + chip(`#/${p}/all`, "All", r.a === "all");
        else if (p === "people") c = chip("#/people", "Everyone", r.name === "people") + PEOPLE.map((x) => chip(`#/person/${x.id}`, esc(x.name.split(" ").slice(-1)[0] === "Ariti" ? "Mike" : x.name.split(" ")[0]), r.name === "person" && r.a === x.id)).join("");
        else if (p === "collection") c = chip("#/collection", "Overview", top) + PSUB.map(([g, l, f]) => chip(g, l, f(r))).join("");
        else if (p === "explore") { const f = (VWK.some((x) => x[0] === S.L.vwf) ? S.L.vwf : "all"); c = VWK.filter(([k]) => (vwAll()[k] || []).length).map(([k, l]) => chip("", `${l} <small>${vwAll()[k].length}</small>`, f === k, `data-mvf="${k}"`)).join(""); }
        h = `<div class="mb-sub"><div class="mb-chips">${c}</div></div>`; /* back lives at the top left */
      }
      bar.innerHTML = h; bar.classList.toggle("dk", p === "explore");
      const on = $(".m-chip.on", bar); if (on) on.scrollIntoView({ inline: "center", block: "nearest" });
      root.classList.toggle("m-onhome", p === "home");
      /* the top: Home shows the mark; every other page a back button and its title */
      const PN = { production: "Production", office: OFFICE.short, people: "People", collection: "Product", explore: "Explore" };
      let t = PN[p] || "";
      if (r.a && D[r.a]) t = D[r.a].label; else if (r.name === "person") t = ((PEOPLE.find((x) => x.id === r.a) || {}).name || t); else if (r.name === "hub") t = ({ men: "Menswear", women: "Womenswear", categories: "Categories", collections: "Collections" })[r.a] || t;
      else if (r.name === "set") { try { t = setOf(r.a || "all").title || "All styles"; } catch (e) { t = "All styles"; } } else if (r.name === "product") { const q = PRODUCTS.find((x) => x.id === r.a); t = q ? q.name : t; } else if (r.a === "all") t = "All photos and films";
      const back = p === "home" ? "" : (top || p === "explore") ? "#/home" : r.name === "person" ? "#/people" : ["hub", "set"].includes(r.name) ? "#/collection" : r.name === "product" ? "#/set/" + (r.b || "all") : `#/${p}`;
      tbar.innerHTML = p === "home" ? "" : `<button type="button" class="mt-back" data-go="${back}" aria-label="Back">${ico("back")}</button><b class="mt-t">${esc(t)}</b>`;
      root.classList.toggle("m-sub", p !== "home"); };
    bar.addEventListener("click", (e) => { const f = e.target.closest("[data-mvf]"); if (f) { S.L.vwf = f.dataset.mvf; save(); route(); } });
    new MutationObserver(() => draw()).observe($("#main"), { childList: true });
    addEventListener("hashchange", () => setTimeout(draw, 0));
    draw();
  }
