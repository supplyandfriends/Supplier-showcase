  /* =================== Product home, Split: ten variants for each part ===================
     The opening, Menswear and Womenswear, Categories and Collections each have ten variants; 01 is the original.
     A bar at the bottom names the part in view and steps through its variants; the corner sheet lists them all. */
  const HVL = {
    hero: [["Film, split", "The films behind; the line and the owner on the left, what we make on the right"],
      ["Centred", "The films behind; the line in the middle, what we make in a row along the bottom"],
      ["Split screen", "Words on a light half, the films on the other half"],
      ["Garments", "A light page: the name in giant type, garments standing in front of it"],
      ["Four doors", "Menswear, Womenswear, Categories and Collections as four tall doors; the one you point at opens"],
      ["Cover", "A magazine cover: the name as a masthead, what we make as cover lines"],
      ["Film and strip", "The film above, a strip of four entries below on the page"],
      ["Close-up", "Close-ups of the fabrics, slowly drawing in, one after another"],
      ["Grid", "Films and close-ups in a grid, the words in one light tile"],
      ["Quiet", "A light page: the line in large type, garments passing slowly below"]],
    gen: [["Pinned, side by side", "The original: both departments on one pinned screen, garments taking turns"],
      ["Campaign", "Two tall panels, a group of garments standing in each"],
      ["Rails", "Each department's garments hung in a row, shoulders level"],
      ["Diptych", "A garment and its close-up for each department"],
      ["Line-up", "Seven garments from each department standing in a line"],
      ["Covers", "A magazine cover for each department"],
      ["Tabs", "Switch between the two; eight garments each, turning to close-ups as you point"],
      ["Index", "Each department with its categories; point at one to see it"],
      ["Lookbook", "A spread for each: one large garment, two small"],
      ["Stacked", "Full screens that stack over each other as you scroll"]],
    cats: [["Grid", "The original: every category in two rows, edge to edge"], ["Line-up", "One garment each, standing in a line"], ["Rails", "Each category's garments in a row"],
      ["Shop", "An even grid; point to see a close-up"], ["Diptych", "Garment and close-up side by side"], ["Covers", "A magazine cover each"],
      ["Index", "Names in small type; point to see four garments"], ["Slideshow", "One at a time, large, with a strip below"], ["Lookbook", "Spreads of three"], ["Swatch book", "Swatches and the colours of the garments"]],
    cols: [["Sideways", "The original: full-screen close-ups moving sideways as you scroll"], ["Campaign", "One full screen, then two side by side"], ["Covers", "A magazine cover each"],
      ["Swatch book", "A large swatch, four small ones and the colours"], ["Diptych", "Close-up and garment side by side"], ["Index", "Names in small type; point to see four close-ups"],
      ["Slideshow", "One at a time, large, with a strip below"], ["Bento", "One board that fits the screen, the pictures taking turns"], ["Shop", "An even grid; point to see the garment"], ["Lookbook", "Spreads of three"]] };
  const HVS = [["hero", "Opening"], ["gen", "Menswear & Womenswear"], ["cats", "Categories"], ["cols", "Collections"]];
  const hvGet = (k) => { const n = +((S.L.hv || {})[k] || 1); return n >= 1 && n <= 10 ? n : 1; };
  const hvSet = (k, n) => { S.L.hv = { ...(S.L.hv || {}), [k]: ((n - 1 + 10) % 10) + 1 }; save(); route();
    const land = () => { const p2 = $("#main .page"); if (!p2) return; const el = k === "hero" ? null : $("#l1-" + k, p2); p2.scrollTop = el ? el.getBoundingClientRect().top - p2.getBoundingClientRect().top + p2.scrollTop : 0; };
    requestAnimationFrame(() => requestAnimationFrame(land)); };
  const hvSheet = () => HVS.map(([k, t]) => `<section class="hs-g"><h3>${t}</h3><div class="los">${HVL[k].map(([nm, d], i) => `<button type="button" class="lo${hvGet(k) === i + 1 ? " on" : ""}" data-hvo="${k}|${i + 1}" aria-pressed="${hvGet(k) === i + 1}"><b>${fzT(i + 1)} · ${esc(nm)}</b><small>${esc(d)}</small></button>`).join("")}</div></section>`).join("");

  /* ---------- what the variants draw on ---------- */
  const hvVids = () => { const G = groups(), used = new Set(), mv = fresh(used, vidsOf(G[0].L), 3), wv = fresh(used, vidsOf(G[1].L), 3); return { mv, wv, V: mv.flatMap((v, i) => wv[i] ? [v, wv[i]] : [v]).slice(0, 5) }; };
  const hvEnt = () => { const G = groups(), C = hxCats(), K = hxCols();
    const E = [...G.map((x) => ({ g: x.g, t: x.t, h: `#/hub/${x.g}`, s: `${x.n} styles`, n: x.n })), { g: "cats", t: "Categories", h: "#/hub/categories", s: `${C.length} categories`, n: C.length }, { g: "cols", t: "Collections", h: "#/hub/collections", s: `${K.length} collections`, n: K.length }];
    l1E = E; return E; };
  const hvFilms = (V) => `<div class="l1-films" aria-hidden="true">${V.map((v, i) => `<video class="${i ? "" : "on"}" muted loop playsinline ${i ? "" : "autoplay"} preload="${i ? "none" : "auto"}" poster="${v.s.poster}" src="${v.s.src}"></video>`).join("")}</div>`;
  const hvVid = (v) => v ? `<video class="hv-v" muted loop playsinline autoplay preload="auto" poster="${v.s.poster}" src="${v.s.src}"></video>` : "";
  const hvDet = (n) => hxCols().filter((k) => k.h !== "#/set/all").map((k) => hxCD(k).find((f) => !f.z)).filter(Boolean).slice(0, n).map((f) => f.src);
  const hvLeads = (n) => { const out = [leadOf("men"), leadOf("women")]; (PICK.feat || []).map((id) => PR[id]).forEach((p) => { if (p && p.src && !out.includes(p) && out.length < n) out.push(p); });
    PRODUCTS.forEach((p) => { if (p.src && !out.includes(p) && out.length < n) out.push(p); }); return out.filter(Boolean).slice(0, n); };
  const hvEImg = (x) => x.g === "men" || x.g === "women" ? fzG(leadOf(x.g)) : x.g === "cats" ? fzG(facesOf(hxCats()[0], 1)[0]) : `<img class="fz-d" src="${hvDet(1)[0]}" alt="" loading="lazy">`;
  const hvMk = (E) => `<ul class="l1-g">${E.map((x) => `<li><button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>`;

  /* ---------- the opening ---------- */
  const HVH = [
    () => l1Hero(),
    () => { const { V } = hvVids(), E = hvEnt();
      return `${hvFilms(V)}<div class="hv2"><div class="hv2-c"><p class="hv-st">${HTITLE}</p>${heroOwn()}</div><nav class="hv2-e">${E.map((x, i) => `<button type="button" data-go="${x.h}"><small>${fzN(i)} — ${x.s}</small><b>${x.t}</b></button>`).join("")}</nav></div>`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `<div class="hv3"><div class="hv3-l"><div class="hv3-top"><span class="hv-eb">Istanbul Tekstil</span><p class="hv-st">${HTITLE}</p></div><ul class="hv3-e">${E.map((x) => `<li><button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>${heroOwn()}</div><div class="hv3-r">${hvFilms(V)}</div></div>`; },
    () => { const E = hvEnt(), P = hvLeads(5);
      return `<div class="hv4"><p class="hv-st">${HTITLE}</p>${heroOwn()}<h1 class="hv4-w" aria-label="Istanbul Tekstil">Istanbul<br>Tekstil</h1>
        <div class="hv4-g" aria-hidden="true">${P.map((p, i) => `<img src="${p.src}" alt="" style="--i:${i}" decoding="async">`).join("")}</div>
        <nav class="hv4-e">${E.map((x) => `<button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.s}</small></button>`).join("")}</nav></div>`; },
    () => { const { mv, wv } = hvVids(), E = hvEnt(), D = hvDet(2), C = fzDs({ ...hxCats()[0], det: false }, 1)[0];
      const m = [hvVid(mv[0]), hvVid(wv[0]), C ? `<img class="fz-d${C.z ? " fz-z" : ""}" src="${C.src}" alt="">` : "", `<img class="fz-d" src="${D[0]}" alt="">`];
      return `<div class="hv5">${E.map((x, i) => `<button type="button" class="hv5-d" data-go="${x.h}"><span class="hv5-m">${m[i]}</span><span class="hv5-c"><small>${fzN(i)}</small><b>${x.t}</b><em>${x.s}</em></span></button>`).join("")}</div>
        <div class="hv5-top"><p class="hv-st">${HTITLE}</p>${heroOwn()}</div>`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `${hvFilms(V)}<div class="hv6"><h1 class="hv6-m" aria-label="Istanbul Tekstil">Istanbul<br>Tekstil</h1><div class="hv6-l">${E.map((x) => `<button type="button" data-go="${x.h}"><small>${x.s}</small><b>${x.t}</b></button>`).join("")}</div><div class="hv6-r"><p class="hv-st">${HTITLE}</p>${heroOwn()}</div></div>`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `<div class="hv7"><div class="hv7-f">${hvFilms(V)}<div class="hv7-t"><p class="hv-st">${HTITLE}</p>${heroOwn()}</div></div><nav class="hv7-s">${E.map((x) => `<button type="button" data-go="${x.h}"><span class="hv7-m${x.g === "cols" ? " det" : ""}">${hvEImg(x)}</span><span><b>${x.t}</b><small>${x.s}</small></span>${ico("arrow")}</button>`).join("")}</nav></div>`; },
    () => { const E = hvEnt(), D = hvDet(5);
      return `<div class="hv8">${D.map((s, i) => `<img class="hv8-i${i ? "" : " on"}" src="${s}" alt="" decoding="async">`).join("")}<i class="hv8-s"></i></div><div class="l1-t"><div class="l1-hl"><p>${HTITLE}</p>${heroOwn()}</div><div class="l1-mk"><span class="l1-mkk">What we make</span>${hvMk(E)}</div></div>`; },
    () => { const { mv, wv } = hvVids(), E = hvEnt(), D = hvDet(3);
      const T = [[hvVid(mv[0]), "Menswear", "#/hub/men"], [`<img class="fz-d" src="${D[0]}" alt="">`, "Collections", "#/hub/collections"], [`<img class="fz-d" src="${D[1]}" alt="">`, "Collections", "#/hub/collections"], [hvVid(wv[0]), "Womenswear", "#/hub/women"], [`<img class="fz-d" src="${D[2]}" alt="">`, "Collections", "#/hub/collections"]];
      return `<div class="hv9"><div class="hv9-t"><div><span class="hv-eb">Istanbul Tekstil</span><p class="hv-st">${HTITLE}</p></div><ul>${E.map((x) => `<li><button type="button" data-go="${x.h}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>${heroOwn()}</div>
        ${T.map(([m, t, h]) => `<button type="button" class="hv9-m" data-go="${h}" aria-label="${t}">${m}<small>${t}</small></button>`).join("")}</div>`; },
    () => { const E = hvEnt(), P = hvLeads(10), run = P.map((p) => `<img src="${p.src}" alt="" decoding="async">`).join("");
      return `<div class="hv10"><div class="hv10-c"><span class="hv-eb">Istanbul Tekstil</span><p class="hv10-s">${HTITLE}</p>${heroOwn()}<nav class="hv10-e">${E.map((x) => `<button type="button" data-go="${x.h}"><b>${x.t}</b><sup>${x.n}</sup></button>`).join("<i>/</i>")}</nav></div>
        <div class="hv10-m" aria-hidden="true"><div class="hv10-t">${run}${run}</div></div></div>`; }];
  const hvHero = () => { const n = hvGet("hero"); return n === 1 ? HVH[0]() : `<section class="l1-hero hv-h hv-h${n}" data-l1hero>${HVH[n - 1]()}</section>`; };

  /* ---------- Menswear and Womenswear ---------- */
  const hvTop = (L, n) => CATS.map((c) => [c, L.filter((p) => p.cat === c).length]).filter((c) => c[1]).sort((a, b) => b[1] - a[1]).slice(0, n).map((c) => c[0]);
  const hvDI = () => groups().map((x) => ({ t: x.t, L: x.L, h: `#/hub/${x.g}`, g: x.g, sub: hvTop(x.L, 3).join(", "), det: false }));
  const hvSec = (id, h, t, p, body, cls = "") => `<section class="fz-h hv-sec ${cls}" id="l1-${id}" data-sec="${id}"><header class="l1-st"><h2>${h ? `<button type="button" data-go="${h}">${t}</button>` : t}</h2><p>${p}</p></header>${body}</section>`;
  const hvGenSec = (body, cls) => { const G = groups(); return hvSec("gen", "", "Menswear & Womenswear", `${G[0].n} menswear and ${G[1].n} womenswear styles.`, body, cls); };
  const hvPG = (p, g) => `#/product/${p.id}/${g}`;
  const HVG = [
    () => l1Gen(),
    () => hvGenSec(`<div class="hv-g2">${groups().map((x, i) => `<button type="button" class="hv-g2-i fz-r" data-go="#/hub/${x.g}" style="--ri:${i}"><span class="hv-g2-m">${hxPick(x.L, 3).map((p) => `<span>${fzG(p)}</span>`).join("")}</span>
        <span class="hv-g2-c"><i>${fzN(i)}</i><b>${x.t}</b><small>${x.n} styles · ${hvTop(x.L, 3).join(", ")}</small><em>View ${x.t.toLowerCase()} ${ico("arrow")}</em></span></button>`).join("")}</div>`),
    () => hvGenSec(FZ.rails(hvDI())),
    () => hvGenSec(FZ.diptych(hvDI())),
    () => hvGenSec(groups().map((x, i) => `<section class="fz-rl hv-g5"><header><i>${fzN(i)}</i><button type="button" data-go="#/hub/${x.g}"><b>${x.t}</b></button><small>${x.n} styles</small><button type="button" class="fz-va" data-go="#/hub/${x.g}">View all ${ico("arrow")}</button></header>
        <div class="fz-lu" style="--n:7">${hxPick(x.L, 7).map((p) => `<button type="button" class="fz-lu-i" data-go="${hvPG(p, x.g)}" aria-label="${esc(p.name)}"><span class="fz-f">${fzG(p)}</span><b>${esc(p.cat)}</b></button>`).join("")}</div></section>`).join("")),
    () => hvGenSec(FZ.covers(hvDI())),
    () => { const G = groups();
      return hvGenSec(`<div class="hv-g7" data-hvtab><nav>${G.map((x, i) => `<button type="button" data-hvt="${i}" class="${i ? "" : "on"}" data-h="#/hub/${x.g}"><b>${x.t}</b><sup>${x.n}</sup></button>`).join("")}<button type="button" class="fz-va" data-go="#/hub/${G[0].g}" data-hvall>View all ${ico("arrow")}</button></nav>
        ${G.map((x, i) => `<div class="hv-g7-p${i ? "" : " on"}" data-hvtp="${i}"><div class="fz-sg">${hxPick(x.L, 8).map((p) => { const d = stillsOf(p)[0];
          return `<button type="button" class="fz-sg-i" data-go="${hvPG(p, x.g)}"><span class="fz-f"><span class="fz-a">${fzG(p)}</span><span class="fz-b">${d ? fzD({ src: d.src }) : fzG(p)}</span></span><span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></span></button>`; }).join("")}</div></div>`).join("")}</div>`); },
    () => hvGenSec(`<div class="hv-g8">${groups().map((x) => { const C = CATS.map((c) => ({ c, L: x.L.filter((p) => p.cat === c) })).filter((c) => c.L.length).sort((a, b) => b.L.length - a.L.length);
      return `<div class="hv-g8-c" data-fzx><button type="button" class="hv-g8-h" data-go="#/hub/${x.g}"><b>${x.t}</b><small>${x.n} styles</small></button>
        <div class="hv-g8-v">${C.map((c, i) => `<button type="button" class="hv-g8-p${i ? "" : " on"}" data-fzp="${i}" data-go="#/set/${x.g}~cat-${slug(c.c)}" tabindex="-1" aria-hidden="true">${hxPick(c.L, 2).map((p) => `<span>${fzG(p)}</span>`).join("")}</button>`).join("")}</div>
        <ol class="hv-g8-l">${C.map((c, i) => `<li><button type="button" data-go="#/set/${x.g}~cat-${slug(c.c)}" data-fzs="${i}" class="${i ? "" : "on"}"><b>${esc(c.c)}</b><small>${c.L.length}</small></button></li>`).join("")}</ol></div>`; }).join("")}</div>`),
    () => { const I = []; groups().forEach((x) => { const P = hxPick(x.L, 3);
        I.push({ t: x.t, L: x.L, h: `#/hub/${x.g}`, p: P[0], cap: `<span class="fz-cap"><b>${x.t}</b><small>${x.n} styles · ${hvTop(x.L, 3).join(", ")}</small></span>` });
        P.slice(1).forEach((p) => I.push({ t: p.name, L: [], h: hvPG(p, x.g), p, cap: `<span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></span>` })); });
      return hvGenSec(FZ.lookbook(I, (x) => fzG(x.p))); },
    () => hvGenSec(`<div class="hv-g10">${groups().map((x, i) => `<div class="hv-g10-c"><button type="button" data-go="#/hub/${x.g}"><span class="hv-g10-w">${x.t}</span><span class="hv-g10-g">${hxPick(x.L, 3).map((p) => `<span>${fzG(p)}</span>`).join("")}</span>
        <span class="hv-g10-x"><i>${fzN(i)} / 02</i><small>${x.n} styles · ${hvTop(x.L, 3).join(", ")}</small><em>View ${x.t.toLowerCase()} ${ico("arrow")}</em></span></button></div>`).join("")}</div>`, "hv-g10s")];

  /* ---------- Categories and Collections ---------- */
  const hvCatSec = (f) => () => { const C = fzI(hxCats(), false); return hvSec("cats", "#/hub/categories", "Categories", `${C.length} categories across menswear and womenswear.`, FZ[f](C)); };
  const hvColSec = (f) => () => { const K = fzI(hxCols(), true); return hvSec("cols", "#/hub/collections", "Collections", `${K.length} collections of prints, textures, washes and details.`, f === "bento" ? `<div class="hv-bento">${bento(K)}</div>` : FZ[f](K)); };
  const HVC = [() => l1CatG(), ...["lineup", "rails", "shop", "diptych", "covers", "index", "slides", "lookbook", "swatch"].map(hvCatSec)];
  const HVK = [() => l1ColR(), ...["campaign", "covers", "swatch", "diptych", "index", "slides", "bento", "shop", "lookbook"].map(hvColSec)];
  const hvBody = () => HVG[hvGet("gen") - 1]() + HVC[hvGet("cats") - 1]() + HVK[hvGet("cols") - 1]();

  /* ---------- wiring, and the bar at the bottom ---------- */
  function hvWire(pg) {
    mvWire(pg);
    /* Menswear and Womenswear in tabs */
    $$("[data-hvtab]", pg).forEach((t) => t.addEventListener("click", (e) => { const b = e.target.closest("[data-hvt]"); if (!b) return; e.stopPropagation();
      $$("[data-hvt]", t).forEach((x) => x.classList.toggle("on", x === b)); $$("[data-hvtp]", t).forEach((p) => p.classList.toggle("on", p.dataset.hvtp === b.dataset.hvt)); $("[data-hvall]", t).dataset.go = b.dataset.h; }));
    /* close-ups take turns in the opening */
    const ci = $$(".hv8-i", pg); if (ci.length > 1 && !SRM) { let k = 0; const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); ci[k].classList.remove("on"); k = (k + 1) % ci.length; ci[k].classList.add("on"); }, 6000); }
    /* the bar */
    const bar = document.createElement("div"); bar.className = "hvbar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Section variants"); pg.append(bar);
    const el = (k) => k === "hero" ? $("[data-l1hero]", pg) : $("#l1-" + k, pg);
    const which = () => { const h = el("hero"); if (h && pg.scrollTop < h.offsetHeight * .6) return "hero"; const mid = pg.getBoundingClientRect().top + pg.clientHeight * .5; let best = "gen";
      ["gen", "cats", "cols"].forEach((k) => { const e = el(k); if (e && e.getBoundingClientRect().top < mid) best = k; }); return best; };
    let cur = "";
    const draw = () => { const k = which(); if (k === cur) return; cur = k; const n = hvGet(k), lab = HVS.find((x) => x[0] === k)[1];
      bar.innerHTML = `<button type="button" class="hvb-s" data-hvsheet title="All variants"><small>Section</small><b>${lab}</b></button><span class="hvb-v"><button type="button" class="hvb-a" data-hvp="-1" aria-label="Previous variant">${ico("l")}</button><span class="hvb-n"><small>Variant ${fzT(n)} / 10</small><b>${esc(HVL[k][n - 1][0])}</b></span><button type="button" class="hvb-a" data-hvp="1" aria-label="Next variant">${ico("r")}</button></span>`; };
    draw(); let raf = 0; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }, { passive: true });
    bar.addEventListener("click", (e) => { const p = e.target.closest("[data-hvp]"); if (p) return hvSet(cur, hvGet(cur) + +p.dataset.hvp); if (e.target.closest("[data-hvsheet]")) homeSheet(); }); }
