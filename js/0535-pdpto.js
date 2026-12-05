  /* =================== Product detail: Takeover 1 and Takeover 2 (three takes) ===================
     Takeover 1 — a full sheet over the list: title, the front and every close-up as equal squares in a row, facts below.
     Takeover 2 — the full-screen view (was "Studio"): a record column, the garment, the close-ups; plus two new takes,
     "Side" (garment left, everything else right) and "Centre" (title on top, garment centred, close-ups and facts under it).
     All pictures are square with square corners; films play muted in their tiles and on the stage when picked. */
  const sq = (d, i, cls = "") => `<button class="pt sq${d.front ? " pt-front" : ""}${cls ? " " + cls : ""}" type="button" data-shot="${i}" aria-label="${esc(d.label)}">${d.video
    ? `<video muted loop playsinline autoplay preload="metadata" poster="${d.src}" src="${d.video}"></video>`
    : `<img src="${d.src}" alt="" loading="lazy" decoding="async">`}</button>`;
  const head2 = (p, h = "h2") => `<div class="tx-h"><span class="eyebrow">${gname(p)} · ${esc(p.cat)}</span><div class="tx-t"><${h}>${esc(p.name)}</${h}>${heart(p)}</div></div>`;
  const record = (p, cls = "") => `<div class="tx-rec">${fx(p, { cls })}<div class="tx-fab">${fabric(p)}</div>${tags(p) ? `<div class="tx-tags">${tags(p)}</div>` : ""}${cropNote(p)}</div>`;
  const moreRow = (p, s, n) => `<div class="tx-more"><div class="tx-mh"><span class="eyebrow">More ${esc(p.cat.toLowerCase())}</span><button type="button" class="tx-all" data-go="#/set/${s.id}">All ${esc(s.title || "styles")} ${ico("arrow")}</button></div>
    <div class="tx-mr">${related(p).slice(0, n).map((x) => `<button type="button" data-go="#/product/${x.id}/${s.id}" title="${esc(x.name)}" style="--c:${x.color}"><img src="${x.thumb}" alt="${esc(x.name)}" loading="lazy" decoding="async"></button>`).join("")}</div></div>`;
  const stage = (p) => `<div class="stage tx-stage" data-stage><button class="stage-b" type="button" data-shot="0" aria-label="View larger"><img src="${p.src}" alt="${esc(p.name)}"></button></div>`;

  /* Takeover 1 — bar: back · eyebrow and name in the middle · views, prev/next, close. Pictures fill the rail height
     (front 4:5, close-ups square), centred when they fit, scrolling sideways when they don't. */
  const tkBar = (p, s, k, L, pv, nx) => `<div class="ov-bar tk1-bar"><div class="tk1-l"><button class="ib pf-back" type="button" data-pfback aria-label="Back" title="Back">${ico("back")}</button><span>${gname(p)} · ${esc(p.cat)}</span></div>
    <div class="tk1-t"><b>${esc(p.name)}</b></div>
    <div class="tk1-r">${vsw()}<span class="pn"><button class="ib" type="button" data-go="#/product/${pv.id}/${s.id}" aria-label="Previous: ${esc(pv.name)}">${ico("l")}</button><button class="ib" type="button" data-go="#/product/${nx.id}/${s.id}" aria-label="Next: ${esc(nx.name)}">${ico("r")}</button></span><button class="ib" type="button" data-go="#/set/${s.id}" aria-label="Close" title="Close">${ico("x")}</button></div></div>`;
  PD.takeover = (p, c) => { const S0 = shotsOf(p), s = c[0];
    return `<div class="ov-scrim" data-go="#/set/${s.id}"></div><div class="pov ov-take tk1" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">${tkBar(p, ...c)}<div class="ov-in">
      <div class="tk1-rail">${S0.map((d, i) => sq(d, i, i ? "" : "tk1-f")).join("")}</div>
      <div class="tk1-foot">${record(p, "row")}${heart(p)}</div></div></div>`; };

  /* Takeover 2 — record left, garment centre, close-ups right, more below */
  PD.studio = (p, s) => { const S0 = shotsOf(p);
    return `<div class="t2-l">${head2(p)}${record(p)}</div>${stage(p)}
      <div class="t2-r"><span class="eyebrow">Views · ${S0.length}</span><div class="t2-g">${S0.map((d, i) => sq(d, i, "sel" + (i ? "" : " on"))).join("")}</div></div>
      ${moreRow(p, s, 12)}`; };
  /* Takeover Centre — a floating window with equal space round it: round close-ups stacked left, the garment
     centre, title and facts stacked right in small type, all centred on the height; no scrolling. */
  PD.studio3 = (p, s) => { const S0 = shotsOf(p);
    return `<div class="t3-l">${S0.map((d, i) => sq(d, i, "sel" + (i ? "" : " on"))).join("")}</div>${stage(p)}
      <div class="t3-r">${head2(p, "h2")}${record(p)}</div>`; };
