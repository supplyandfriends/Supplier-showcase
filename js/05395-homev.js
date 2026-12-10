  /* =================== Product home, Split: variants for each part ===================
     The opening, Menswear and Womenswear, Categories and Collections each have their own variants; 01 is the original.
     A bar at the top names the part in view and steps through its variants; the corner sheet lists them all. */
  const HVL = {
    hero: [["Film, split", "The films behind; the line and the owner on the left, what we make on the right"],
      ["Centred", "The films behind; the line in the middle, what we make in a row along the bottom"],
      ["Split screen", "Words on a light half, the films on the other half"],
      ["Garments", "A light page: the name in giant type, garments standing in front of it"],
      ["Four doors", "Menswear, Womenswear, Categories and Collections as four tall doors; the one you point at opens"],
      ["Cover", "A magazine cover: the name as a masthead, what we make as cover lines"],
      ["Film and strip", "The film above, a strip of four entries below on the page"],
      ["Close-up", "Close-ups of the fabrics, slowly drawing in, one after another"],
      ["Grid", "Films and close-ups in a grid, the words in one light column"],
      ["Quiet", "A light page: the line in three lines of large type, garments passing slowly below"]],
    gen: [["Pinned, side by side", "The original: both departments on one pinned screen, garments taking turns"],
      ["Bento", "One board: a large garment for each department in the middle, two smaller beside it"],
      ["Plates", "Five garments each on soft plates tinted with their own colour"],
      ["Line-up", "Garments standing in a line on a soft band, one band per department"]],
    cats: [["Grid", "Eight categories in two rows; three garments standing in the middle of each frame"], ["Tinted", "Ten categories, five to a row; one garment on a softly tinted card"]],
    cols: [["Sideways", "Full-screen close-ups in a row; the arrows move along"], ["Bento", "One board that fits the screen, the pictures taking turns"], ["Shop", "An even grid; point to see the garment"],
      ["Mosaic", "Twelve close-ups in one screen, names on them"], ["Contact sheet", "Small squares in two rows, names below"],
      ["Feature", "One large close-up; point at the small ones to change it"], ["Moving rows", "Two rows of close-ups drifting in opposite directions"],
      ["Names", "The names over a close-up; point at one to see its own"], ["Strip", "Tall frames in one row; drag sideways"],
      ["Moodboard", "Close-ups of different sizes, pinned up together"]] };
  const HVS = [["hero", "Opening"], ["gen", "Menswear & Womenswear"], ["cats", "Categories"], ["cols", "Collections"]];
  const HVDEF = { hero: 1, gen: 3, cats: 1, cols: 10 };
  const hvGet = (k) => { const n = +((S.L.hv3 || {})[k] || HVDEF[k]); return n >= 1 && n <= HVL[k].length ? n : HVDEF[k]; };
  const hvSet = (k, n) => { const N = HVL[k].length; S.L.hv3 = { ...(S.L.hv3 || {}), [k]: ((n - 1 + N) % N) + 1 }; save(); route();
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
  /* pointing at Menswear, Womenswear, Categories or Collections brings up three pictures, as in the original opening */
  const hvPeek = (x) => {
    if (x.g === "cats") return `<div class="l1-peek pk-n" data-peek="cats" aria-hidden="true">${hxCats().slice(0, 3).map((k, i) => { const p = facesOf(k, 1)[0]; return `<span style="--i:${i};--c:${p.color}"><img src="${tn(p)}" alt="" loading="lazy"><em>${esc(k.t)}</em></span>`; }).join("")}</div>`;
    if (x.g === "cols") return `<div class="l1-peek pk-n pk-d" data-peek="cols" aria-hidden="true">${hxCols().filter((k) => k.h !== "#/set/all").map((k) => ({ k, f: bFrames(k).find((q) => !q.z) })).filter((o) => o.f).slice(0, 3).map((o, i) => `<span style="--i:${i}"><img src="${o.f.src}" alt="" loading="lazy"><em>${esc(o.k.t)}</em></span>`).join("")}</div>`;
    const G = groups().find((y) => y.g === x.g); return `<div class="l1-peek" data-peek="${x.g}" aria-hidden="true">${hxPick(G.L, 3).map((p, i) => `<span style="--i:${i};--c:${p.color}"><img src="${tn(p)}" alt="" loading="lazy"></span>`).join("")}</div>`; };
  const hvPks = (E) => `<div class="l1-peeks hv-pks">${E.map(hvPeek).join("")}</div>`;
  const hvMk = (E) => `<ul class="l1-g">${E.map((x) => `<li><button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>`;

  /* the line split into n lines of about equal length, breaking after a comma where one is close */
  const hvLines = (s0, n) => { const w = s0.replace(/<br\s*\/?>/g, " ").split(/\s+/).filter(Boolean), goal = w.join(" ").length / n, out = []; let cur = [];
    w.forEach((x, i) => { cur.push(x); const len = cur.join(" ").length, left = w.length - i - 1;
      if (out.length < n - 1 && left && (len >= goal * 1.05 || (x.endsWith(",") && len >= goal * .8))) { out.push(cur.join(" ")); cur = []; } });
    if (cur.length) out.push(cur.join(" ")); return out; };

  const hvT = (n) => hvLines(HTITLE, n).map((l) => `<span class="hv-ln">${l}</span>`).join(" ");
  /* ---------- the opening ---------- */
  const HVH = [
    () => l1Hero(),
    () => { const { V } = hvVids(), E = hvEnt();
      return `${hvFilms(V)}<div class="hv2"><div class="hv2-c"><p class="hv-st">${hvT(2)}</p>${heroOwn()}</div><nav class="hv2-e hv-mq" aria-label="What we make"><div class="hv-mqt">${[0, 1, 2, 3].map((r) => E.map((x, i) => `<button type="button" data-go="${x.h}" data-l1g="${x.g}"${r ? ' tabindex="-1" aria-hidden="true"' : ""}><small>${x.s}</small><b>${x.t}</b></button>`).join("")).join("")}</div></nav></div>${hvPks(E)}`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `<div class="hv3"><div class="hv3-l"><div class="hv3-top"><span class="hv-eb">Istanbul Tekstil</span><p class="hv-st">${hvT(2)}</p></div><ul class="hv3-e">${E.map((x) => `<li><button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>${heroOwn()}</div><div class="hv3-r">${hvFilms(V)}</div></div>${hvPks(E)}`; },
    () => { const E = hvEnt(), P = hvLeads(5);
      return `<div class="hv4"><p class="hv-st">${hvT(3)}</p>${heroOwn()}<h1 class="hv4-w" aria-label="Istanbul Tekstil">Istanbul<br>Tekstil</h1>
        <div class="hv4-g" aria-hidden="true">${P.map((p, i) => `<img src="${p.src}" alt="" style="--i:${i}" decoding="async">`).join("")}</div>
        <nav class="hv4-e">${E.map((x) => `<button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button>`).join("")}</nav></div>${hvPks(E)}`; },
    () => { const { mv, wv } = hvVids(), E = hvEnt(), D = hvDet(2), C = fzDs({ ...hxCats()[0], det: false }, 1)[0];
      const m = [hvVid(mv[0]), hvVid(wv[0]), C ? `<img class="fz-d${C.z ? " fz-z" : ""}" src="${C.src}" alt="">` : "", `<img class="fz-d" src="${D[0]}" alt="">`];
      return `<div class="hv5">${E.map((x, i) => `<button type="button" class="hv5-d" data-go="${x.h}"><span class="hv5-m">${m[i]}</span><span class="hv5-c"><small>${fzN(i)}</small><b>${x.t}</b><em>${x.s}</em></span></button>`).join("")}</div>
        <div class="hv5-top"><p class="hv-st">${hvT(3)}</p>${heroOwn()}</div>`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `${hvFilms(V)}<div class="hv6"><h1 class="hv6-m" aria-label="Istanbul Tekstil">Istanbul<br>Tekstil</h1><div class="hv6-l">${E.map((x) => `<button type="button" data-go="${x.h}" data-l1g="${x.g}"><small>${x.s}</small><b>${x.t}</b></button>`).join("")}</div><div class="hv6-r"><p class="hv-st">${hvT(2)}</p>${heroOwn()}</div></div>${hvPks(E)}`; },
    () => { const { V } = hvVids(), E = hvEnt();
      return `<div class="hv7"><div class="hv7-f">${hvFilms(V)}<div class="hv7-t"><p class="hv-st">${hvT(3)}</p>${heroOwn()}</div></div><nav class="hv7-s">${E.map((x) => `<button type="button" data-go="${x.h}"><span class="hv7-m${x.g === "cols" ? " det" : ""}">${hvEImg(x)}</span><span><b>${x.t}</b><small>${x.s}</small></span>${ico("arrow")}</button>`).join("")}</nav></div>`; },
    () => { const E = hvEnt(), D = hvDet(5);
      return `<div class="hv8">${D.map((s, i) => `<img class="hv8-i${i ? "" : " on"}" src="${s}" alt="" decoding="async">`).join("")}<i class="hv8-s"></i></div><div class="l1-t"><div class="l1-hl"><p>${hvT(2)}</p>${heroOwn()}</div><div class="l1-mk"><div class="l1-peeks">${E.map(hvPeek).join("")}</div><span class="l1-mkk">What we make</span>${hvMk(E)}</div></div>`; },
    () => { const { mv, wv } = hvVids(), E = hvEnt(), D = hvDet(3);
      const T = [[hvVid(mv[0]), "Menswear", "#/hub/men"], [`<img class="fz-d" src="${D[0]}" alt="">`, "Collections", "#/hub/collections"], [`<img class="fz-d" src="${D[1]}" alt="">`, "Collections", "#/hub/collections"], [hvVid(wv[0]), "Womenswear", "#/hub/women"]];
      return `<div class="hv9"><div class="hv9-t"><div><span class="hv-eb">Istanbul Tekstil</span><p class="hv-st">${hvT(3)}</p></div><ul>${E.map((x) => `<li><button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button></li>`).join("")}</ul>${heroOwn()}</div>
        ${T.map(([m, t, h]) => `<button type="button" class="hv9-m" data-go="${h}" aria-label="${t}">${m}<small>${t}</small></button>`).join("")}</div>${hvPks(E)}`; },
    () => { const E = hvEnt(), P = hvLeads(10), run = P.map((p) => `<img src="${p.src}" alt="" decoding="async">`).join("");
      return `<div class="hv10"><div class="hv10-c"><span class="hv-eb">Istanbul Tekstil</span><p class="hv10-s">${hvLines(HTITLE, 3).map((l) => `<span>${l}</span>`).join("")}</p><nav class="hv10-e">${E.map((x) => `<button type="button" data-go="${x.h}" data-l1g="${x.g}"><b>${x.t}</b><small>${x.s}</small></button>`).join("")}</nav><div class="hv10-o">${heroOwn()}</div></div>
        <div class="hv10-m" aria-hidden="true"><div class="hv10-t">${run}${run}</div></div></div>${hvPks(E)}`; }];
  const hvHero = () => { const n = hvGet("hero"); return n === 1 ? HVH[0]() : `<section class="l1-hero hv-h hv-h${HVO.hero[n - 1]}" data-l1hero>${HVH[n - 1]()}</section>`; };

  /* ---------- Menswear and Womenswear ---------- */
  const hvTop = (L, n) => CATS.map((c) => [c, L.filter((p) => p.cat === c).length]).filter((c) => c[1]).sort((a, b) => b[1] - a[1]).slice(0, n).map((c) => c[0]);
  const hvDI = () => groups().map((x) => ({ t: x.t, L: x.L, h: `#/hub/${x.g}`, g: x.g, sub: hvTop(x.L, 3).join(", "), det: false }));
  const hvSec = (id, h, t, p, body, cls = "") => `<section class="fz-h hv-sec ${cls}" id="l1-${id}" data-sec="${id}"><header class="l1-st"><h2>${h ? `<button type="button" data-go="${h}">${t}</button>` : t}</h2><p>${p}</p></header>${body}</section>`;
  const hvNH = (id, body, cls = "") => `<section class="fz-h hv-sec hv-nohd ${cls}" id="l1-${id}" data-sec="${id}">${body}</section>`;
  const hvMT = (h, t, n) => `<header class="hv-mt fz-r"><h2><button type="button" data-go="${h}">${t}</button></h2><small>${n}</small></header>`;
  const hvGenSec = (body, cls) => hvNH("gen", body, cls);
  const hvAr = `<i class="hv-ar" aria-hidden="true">${ico("arrow")}</i>`;
  const hvPG = (p, g) => `#/product/${p.id}/${g}`;
  const hvVA = (h, t) => `<button type="button" class="fz-va" data-go="${h}">${t} ${ico("arrow")}</button>`;
  const hvTile = (p, g, cls = "hv-tl") => `<button type="button" class="${cls}" data-go="${hvPG(p, g)}" style="--c:${p.color}" aria-label="${esc(p.name)}">${fzG(p)}<small>${esc(p.cat)}</small>${hvAr}</button>`;
  const hvFG = () => `<div class="hv-fg">${groups().map((x, i) => `<div class="hv-fg-p fz-r" style="--ri:${i}"><header><button type="button" data-go="#/hub/${x.g}"><b>${x.t}</b></button><small>${x.n} styles · ${hvTop(x.L, 3).join(", ")}</small>${hvVA(`#/hub/${x.g}`, "View all")}</header>
      <div class="hv-fg-g">${hxPick(x.L, 4).map((p) => hvTile(p, x.g)).join("")}</div></div>`).join("")}</div>`;
  /* how long a garment hangs, against a dress or trousers */
  const hvLen = (c) => /Dress/.test(c) ? 1 : /Pant/.test(c) ? .97 : /Skirt/.test(c) ? .6 : /Short/.test(c) ? .5 : /Jacket|Hoodie|Sweat/.test(c) ? .7 : .64;
  const hvMB = () => hvGenSec(`<div class="hv-mb">${groups().map((x, i) => `<div class="hv-mb-b fz-r" style="--ri:${i}"><header><button type="button" data-go="#/hub/${x.g}"><b>${x.t}</b></button><small>${x.n} styles</small>${hvVA(`#/hub/${x.g}`, "View all")}</header>
      <div class="hv-mb-g">${hxPick(x.L, 7).map((p, j) => `<button type="button" data-go="${hvPG(p, x.g)}" style="--c:${p.color}" aria-label="${esc(p.name)}">${fzG(p)}</button>`).join("")}</div></div>`).join("")}</div>`, "hv-fit");
  const HVG = [
    () => l1Gen(),
    () => hvGenSec(`<div class="hv-bn">${groups().map((x) => { const P = hxPick(x.L, 3);
      return `<button type="button" class="hv-tl hv-bn-a" data-go="#/hub/${x.g}" style="--c:${P[0].color}" aria-label="${x.t}">${fzG(P[0])}<span class="hv-bn-c"><b>${x.t}</b><small>${x.n} styles</small></span>${hvAr}</button>${P.slice(1).map((p) => hvTile(p, x.g)).join("")}`; }).join("")}</div>`, "hv-fit"),
    () => hvGenSec(`<div class="hv-pl">${groups().map((x, i) => `<div class="hv-pl-r"><header class="fz-r"><button type="button" data-go="#/hub/${x.g}"><b>${x.t}</b></button><small>${x.n} styles</small>${hvVA(`#/hub/${x.g}`, "View all")}</header>
      <div class="hv-pl-g">${hxPick(x.L, 5).map((p, j) => `<button type="button" class="hv-plt fz-r" data-go="${hvPG(p, x.g)}" style="--c:${p.color};--ri:${j}" aria-label="${esc(p.name)}"><span class="hv-plt-m">${fzG(p)}</span><span class="hv-plt-c"><b>${esc(p.name)}</b><small>${esc(p.cat)}</small></span></button>`).join("")}</div></div>`).join("")}</div>`),
    () => hvGenSec(`<div class="hv-lb">${groups().map((x, i) => `<div class="hv-lb-b fz-r" style="--ri:${i}"><button type="button" class="hv-lb-h" data-go="#/hub/${x.g}"><b>${x.t}</b><small>${x.n} styles</small>${hvAr}</button>
      <div class="hv-lb-r">${hxPick(x.L, 6).map((p) => `<button type="button" data-go="${hvPG(p, x.g)}" aria-label="${esc(p.name)}" style="--h:${hvLen(p.cat)}">${fzG(p)}<small>${esc(p.cat)}</small>${hvAr}</button>`).join("")}</div></div>`).join("")}</div>`, "hv-fit")];

  /* ---------- Categories: the eight largest, in two rows ---------- */
  const hvCI = (n = 8) => hxCats().slice(0, n);
  const hvCard = (kind) => (x, i) => { const G = fzGs(x, 3), c = (G[0] || {}).color || "#ddd";
    let m;
    if (kind === "tint" || kind === "one") m = `<span>${fzG(G[0])}</span>`;
    else if (kind === "close") { const d = fzDs({ ...x, det: false }, 1)[0]; m = `<span class="hv-cc-d">${fzD(d)}</span><span class="hv-cc-p">${fzG(G[0])}</span>`; }
    else m = G.map((p, k) => `<span style="--k:${k}" class="${k ? "" : "on"}">${fzG(p)}</span>`).join("") + (kind === "turn" ? `<i class="hv-cc-dots">${G.map((p, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</i>` : "");
    return `<button type="button" class="hv-cc hv-cc-${kind} fz-r" data-go="${x.h}" style="--c:${c};--ri:${i % 4}" aria-label="${esc(x.t)}, ${x.L.length} styles"${kind === "turn" ? " data-hvturn" : ""}><span class="hv-cc-m n${G.length}">${m}</span>
      <span class="hv-cc-t"><b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>${hvAr}</button>`; };
  const hvCatsK = (kind, cls = "", n = 8) => () => { const all = hxCats(), I = hvCI(n);
    return hvNH("cats", `${hvMT("#/hub/categories", "Categories", `${all.length} categories`)}<div class="hv-cg n${I.length}">${I.map(hvCard(kind)).join("")}</div><div class="hv-more">${hvVA("#/hub/categories", `All ${all.length} categories`)}</div>`, `hv-fit hv-cats hv-cats-${kind} ${cls}`); };
  const HVC = [hvCatsK("one"), hvCatsK("tint", "", 10)];

  /* ---------- Collections: each one fits on a screen ---------- */
  const hvKI = () => hxCols().filter((k) => k.h !== "#/set/all");
  const hvKD = (x, n = 1) => hxCD(x).slice(0, n).map((f) => f.src);
  const hvKCap = (x, i) => `<span class="hv-kc">${i != null ? `<i>${fzN(i)}</i>` : ""}<b>${esc(x.t)}</b><small>${x.L.length} styles</small></span>`;
  const hvKImg = (src) => src ? `<img src="${src}" alt="" loading="lazy" decoding="async">` : "";
  const hvColsK = (body, cls = "", bare = false) => () => { const K = hxCols();
    if (bare) bare = 0;
    return hvNH("cols", hvMT("#/hub/collections", "Collections", `${hvKI().length} collections`) + body(hvKI()), `hv-fit hv-cols ${cls}`); };
  const HVKB = {};
  /* sideways: no pinning; the arrows move along */
  const hvSide = () => l1ColR().replace("data-cr data-sec", "data-crx data-sec").replace(/<\/div><\/div><\/section>$/, `</div></div><div class="crx-a"><button type="button" data-crs="-1" aria-label="Previous collections" disabled>${ico("l")}</button><button type="button" data-crs="1" aria-label="More collections">${ico("r")}</button></div></section>`);
  const HVK = [hvSide, () => { const K = fzI(hxCols(), true); return hvNH("cols", hvMT("#/hub/collections", "Collections", `${K.length} collections`) + `<div class="hv-bento">${bento(K)}</div>`); },
    () => { const K = fzI(hxCols(), true); return hvNH("cols", hvMT("#/hub/collections", "Collections", `${K.length} collections`) + FZ.shop(K)); },
    /* mosaic */
    hvColsK(HVKB.mosaic = (K, n = 12) => `<div class="hv-km">${K.slice(0, n).map((x, i) => `<button type="button" data-go="${x.h}" class="fz-r" style="--ri:${i % 4}">${hvKImg(hvKD(x)[0])}${hvKCap(x)}</button>`).join("")}</div>`),
    /* contact sheet */
    hvColsK(HVKB.sheet = (K, n = 12) => `<div class="hv-ks">${K.slice(0, n).map((x, i) => `<button type="button" data-go="${x.h}" class="fz-r" style="--ri:${i % 6}"><span>${hvKImg(hvKD(x)[0])}</span>${hvKCap(x, i)}</button>`).join("")}</div>`),
    /* feature */
    hvColsK(HVKB.feature = (K, n = 9) => { const L = K.slice(0, n);
      return `<div class="hv-kf" data-hvkf><div class="hv-kf-big">${L.map((x, i) => `<button type="button" data-go="${x.h}" data-kfb="${i}" class="${i ? "" : "on"}" tabindex="${i ? -1 : 0}">${hvKImg(hvKD(x)[0])}${hvKCap(x, i)}</button>`).join("")}</div>
        <div class="hv-kf-g">${L.map((x, i) => `<button type="button" data-go="${x.h}" data-kfs="${i}" class="${i ? "" : "on"}" aria-label="${esc(x.t)}">${hvKImg(hvKD(x, 2)[1] || hvKD(x)[0])}<small>${esc(x.t)}</small></button>`).join("")}</div></div>`; }),
    /* moving rows */
    hvColsK(HVKB.rows = (K) => { const row = (L) => L.map((x) => `<button type="button" data-go="${x.h}">${hvKImg(hvKD(x)[0])}${hvKCap(x)}</button>`).join(""), a = K.filter((x, i) => i % 2 === 0), b = K.filter((x, i) => i % 2);
      return `<div class="hv-kr"><div class="hv-kr-r"><div class="hv-kr-t">${row(a)}${row(a)}</div></div><div class="hv-kr-r rev"><div class="hv-kr-t">${row(b)}${row(b)}</div></div></div>`; }),
    /* names */
    hvColsK(HVKB.names = (K) => `<div class="hv-kn" data-hvkn><div class="hv-kn-bg" aria-hidden="true">${K.map((x, i) => `<img data-knb="${i}" class="${i ? "" : "on"}" src="${hvKD(x)[0]}" alt="" loading="lazy" decoding="async">`).join("")}</div>
      <p>${K.map((x, i) => `<button type="button" data-go="${x.h}" data-kn="${i}">${esc(x.t)}<sup>${x.L.length}</sup></button>`).join("<i>/</i>")}</p></div>`),
    /* strip */
    hvColsK(HVKB.strip = (K) => `<div class="hv-kt" data-noscroll-x>${K.map((x, i) => `<button type="button" data-go="${x.h}">${hvKImg(hvKD(x)[0])}${hvKCap(x, i)}</button>`).join("")}</div>`),
    /* moodboard */
    hvColsK(HVKB.board = (K) => `<div class="hv-kb">${K.slice(0, 10).map((x, i) => `<button type="button" data-go="${x.h}" class="fz-r" style="--ri:${i % 5}">${hvKImg(hvKD(x)[0])}${hvKCap(x)}</button>`).join("")}</div>`, "", true)];
  /* builders the Collections page still uses */
  HVKB.accordion = (K, n = 9) => `<div class="hv-ka">${K.slice(0, n).map((x, i) => `<button type="button" data-go="${x.h}" class="${i ? "" : "on"}">${hvKImg(hvKD(x)[0])}${hvKCap(x, i)}</button>`).join("")}</div>`;
  HVKB.cards = (K, n = 8) => `<div class="hv-kp">${K.slice(0, n).map((x, i) => { const C = [...new Set(facesOf(x, 8).map((p) => p.color).filter(Boolean))].slice(0, 5);
      return `<button type="button" data-go="${x.h}" class="fz-r" style="--ri:${i % 4}"><span class="hv-kp-m">${hvKImg(hvKD(x)[0])}</span><span class="hv-kp-l"><i>${fzN(i)}</i><b>${esc(x.t)}</b><small>${x.L.length} styles</small><span class="hv-kp-c">${C.map((c) => `<i style="background:${c}"></i>`).join("")}</span></span></button>`; }).join("")}</div>`;
  HVKB.swatch = (K, n = 8) => `<div class="hv-kg">${K.slice(0, n).map((x, i) => { const g = fzGs(x, 1)[0];
      return `<button type="button" data-go="${x.h}" class="fz-r" style="--ri:${i % 4}"><span class="hv-kg-d">${hvKImg(hvKD(x)[0])}</span><span class="hv-kg-g">${fzG(g)}</span>${hvKCap(x)}</button>`; }).join("")}</div>`;
  const HVO = { hero: [1, 2, 5, 6, 8, 10], gen: [1, 2, 4], cats: [1, 2], cols: [1, 2, 4, 7, 9, 10] };
  HVG[1] = hvMB;
  HVL.gen[0][1] = "Both departments on one pinned screen, garments taking turns; the name and the count only";
  HVL.gen[1] = ["Two moodboards", "Menswear and Womenswear as two boards side by side, a wide margin between them"];
  HVL.gen[3][1] = "Garments hanging from one line at their true length, one band per department";
  HVL.cats[0] = ["Grid", "Eight categories, four to a row, edge to edge; one garment to a frame"];
  HVL.cats[1][1] = "Ten categories, five to a row; one garment on a softly tinted card, the name below it";
  HVL.hero[1][1] = "The films behind; the line in the middle, what we make running slowly along the bottom";
  HVL.hero[9][1] = "A light page: the line, then what we make, then the owner; garments passing slowly below";
  [["hero", HVH], ["gen", HVG], ["cats", HVC], ["cols", HVK]].forEach(([k, B]) => { const L = HVL[k], keep = HVO[k]; HVL[k] = keep.map((i) => L[i - 1]); const nb = keep.map((i) => B[i - 1]); B.length = 0; B.push(...nb); });
  HVDEF.gen = 1; HVDEF.cols = 6;
  const hvBody = () => HVG[hvGet("gen") - 1]() + HVC[hvGet("cats") - 1]() + HVK[hvGet("cols") - 1]();

  /* ---------- wiring, and the bar at the bottom ---------- */
  function hvWire(pg) {
    mvWire(pg);
    /* titles, plates and cards rise in gently as they come into view */
    const rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { root: pg, rootMargin: "0px 0px -8% 0px" });
    $$(".hv-sec .fz-r:not(.in)", pg).forEach((x) => rio.observe(x));
    /* Menswear and Womenswear in tabs */
    $$("[data-hvtab]", pg).forEach((t) => t.addEventListener("click", (e) => { const b = e.target.closest("[data-hvt]"); if (!b) return; e.stopPropagation();
      $$("[data-hvt]", t).forEach((x) => x.classList.toggle("on", x === b)); $$("[data-hvtp]", t).forEach((p) => p.classList.toggle("on", p.dataset.hvtp === b.dataset.hvt)); $("[data-hvall]", t).dataset.go = b.dataset.h; }));
    /* the three pictures for Menswear, Womenswear, Categories and Collections rise in next to the word you point at */
    const hero = $("[data-l1hero].hv-h", pg), pk = hero && $(".hv-pks", hero);
    if (pk) { const mode = { 3: "side", 9: "side", 10: "below" }[HVO.hero[hvGet("hero") - 1]] || "above";
      const place = (b) => { const H = hero.getBoundingClientRect(), R = ($("b", b) || b).getBoundingClientRect(), w = pk.offsetWidth, h = pk.offsetHeight; let x, y, j = "flex-start";
        if (mode === "side") { const col = b.closest(".hv3-l, .hv9-t").getBoundingClientRect(); x = col.right - H.left + 28; y = R.top - H.top + R.height / 2 - h * .6; }
        else { x = R.left - H.left; if (x + w > H.width - 24) { x = R.right - H.left - w; j = "flex-end"; } y = mode === "below" ? R.bottom - H.top + 18 : R.top - H.top - h - 18; if (y < 64) y = R.bottom - H.top + 18; }
        pk.style.left = Math.max(16, Math.min(H.width - w - 16, x)) + "px"; pk.style.top = Math.max(56, Math.min(H.height - h - 16, y)) + "px"; pk.style.setProperty("--pj", j); };
      $$("[data-l1g]", hero).forEach((b) => { b.addEventListener("pointerenter", () => place(b)); b.addEventListener("focus", () => place(b)); }); }
    /* a category card turns through its three garments while you point at it */
    $$("[data-hvturn]", pg).forEach((c) => { let t = 0; const sp = $$(".hv-cc-m > span", c), dt = $$(".hv-cc-dots i", c); let k = 0;
      const to = (n) => { k = n % sp.length; sp.forEach((x, i) => x.classList.toggle("on", i === k)); dt.forEach((x, i) => x.classList.toggle("on", i === k)); };
      c.addEventListener("pointerenter", () => { if (sp.length > 1) { to(k + 1); t = setInterval(() => to(k + 1), 1100); } }); c.addEventListener("pointerleave", () => { clearInterval(t); to(0); }); });
    hvKWire(pg);
    /* close-ups take turns in the opening */
    const ci = $$(".hv8-i", pg); if (ci.length > 1 && !SRM) { let k = 0; const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); ci[k].classList.remove("on"); k = (k + 1) % ci.length; ci[k].classList.add("on"); }, 6000); }
    /* the bar */
    const bar = document.createElement("div"); bar.className = "hvbar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Section variants"); pg.append(bar);
    const el = (k) => k === "hero" ? $("[data-l1hero]", pg) : $("#l1-" + k, pg);
    const which = () => { const h = el("hero"); if (h && pg.scrollTop < h.offsetHeight * .6) return "hero"; const mid = pg.getBoundingClientRect().top + pg.clientHeight * .5; let best = "gen";
      ["gen", "cats", "cols"].forEach((k) => { const e = el(k); if (e && e.getBoundingClientRect().top < mid) best = k; }); return best; };
    let cur = "";
    const draw = () => { const k = which(); if (k === cur) return; cur = k; const n = hvGet(k), lab = HVS.find((x) => x[0] === k)[1];
      bar.innerHTML = `<button type="button" class="hvb-s" data-hvsheet title="All variants"><small>Section</small><b>${lab}</b></button><span class="hvb-v"><button type="button" class="hvb-a" data-hvp="-1" aria-label="Previous variant">${ico("l")}</button><span class="hvb-n"><small>Variant ${fzT(n)} / ${fzT(HVL[k].length)}</small><b>${esc(HVL[k][n - 1][0])}</b></span><button type="button" class="hvb-a" data-hvp="1" aria-label="Next variant">${ico("r")}</button></span>`; };
    draw(); let raf = 0; pg.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }, { passive: true });
    bar.addEventListener("click", (e) => { const p = e.target.closest("[data-hvp]"); if (p) return hvSet(cur, hvGet(cur) + +p.dataset.hvp); if (e.target.closest("[data-hvsheet]")) homeSheet(); }); }

  /* collections: the feature board, the names over their close-ups, the strip you drag */
  function hvKWire(pg) {
    $$("[data-hvkf]", pg).forEach((f) => { const B = $$("[data-kfb]", f), Sm = $$("[data-kfs]", f);
      const to = (i) => { B.forEach((b) => { const on = b.dataset.kfb === i; b.classList.toggle("on", on); b.tabIndex = on ? 0 : -1; }); Sm.forEach((b) => b.classList.toggle("on", b.dataset.kfs === i)); };
      Sm.forEach((b) => { b.addEventListener("pointerenter", () => to(b.dataset.kfs)); b.addEventListener("focus", () => to(b.dataset.kfs)); }); });
    $$("[data-hvkn]", pg).forEach((w) => { const bg = $$("[data-knb]", w);
      const to = (i) => { w.classList.toggle("hov", i != null); bg.forEach((im) => im.classList.toggle("on", im.dataset.knb === (i == null ? "0" : i))); };
      $$("[data-kn]", w).forEach((b) => { b.addEventListener("pointerenter", () => to(b.dataset.kn)); b.addEventListener("focus", () => to(b.dataset.kn)); b.addEventListener("pointerleave", () => to(null)); b.addEventListener("blur", () => to(null)); }); });
    $$("[data-crx]", pg).forEach((sec) => { const tr = $(".cr-tr", sec), A = $$("[data-crs]", sec); let x = 0;
      const max = () => Math.max(0, tr.scrollWidth - sec.clientWidth), upd = () => { A[0].disabled = x <= 1; A[1].disabled = x >= max() - 1; };
      const step = () => { const c = $(".cr-c", tr); return c ? (c.getBoundingClientRect().width + 1) * Math.max(1, Math.floor(sec.clientWidth / (c.getBoundingClientRect().width + 1)) - 1) : sec.clientWidth * .8; };
      A.forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); x = clampN(x + +b.dataset.crs * step(), 0, max()); tr.style.transform = `translate3d(${-x}px,0,0)`; upd(); }));
      addEventListener("resize", () => { x = clampN(x, 0, max()); tr.style.transform = `translate3d(${-x}px,0,0)`; upd(); }); upd(); });
    $$(".hv-kt", pg).forEach((r) => { shelfDrag(r); r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.ctrlKey) { const a = r.scrollLeft; r.scrollBy({ left: e.deltaY }); if (r.scrollLeft !== a) e.preventDefault(); } }, { passive: false }); }); }
