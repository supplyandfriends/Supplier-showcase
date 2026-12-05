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

  /* Takeover 1 */
  PD.takeover = (p, c) => { const S0 = shotsOf(p), s = c[0];
    return `<div class="ov-scrim" data-go="#/set/${s.id}"></div><div class="pov ov-take tk1" role="dialog" aria-modal="true" aria-label="${esc(p.name)}">${ovBar(...c)}<div class="ov-in">
      ${head2(p)}
      <div class="tk1-rail" style="--n:${S0.length}">${S0.map((d, i) => sq(d, i)).join("")}</div>
      ${record(p, "row")}</div></div>`; };

  /* Takeover 2 — record left, garment centre, close-ups right, more below */
  PD.studio = (p, s) => { const S0 = shotsOf(p);
    return `<div class="t2-l">${head2(p)}${record(p)}</div>${stage(p)}
      <div class="t2-r"><span class="eyebrow">Views · ${S0.length}</span><div class="t2-g">${S0.map((d, i) => sq(d, i, "sel" + (i ? "" : " on"))).join("")}</div></div>
      ${moreRow(p, s, 12)}`; };
  /* Takeover 2 · Side — garment left, the record and close-ups right */
  PD.studio2 = (p, s) => { const S0 = shotsOf(p);
    return `${stage(p)}<div class="t2s-r">${head2(p)}
      <div class="t2s-g">${S0.map((d, i) => sq(d, i, "sel" + (i ? "" : " on"))).join("")}</div>
      ${record(p, "two")}${moreRow(p, s, 6)}</div>`; };
  /* Takeover 2 · Centre — title on top, garment centred, close-ups and facts under it */
  PD.studio3 = (p, s) => { const S0 = shotsOf(p);
    return `${head2(p, "h2")}${stage(p)}
      <div class="t2c-g">${S0.map((d, i) => sq(d, i, "sel" + (i ? "" : " on"))).join("")}</div>
      ${record(p, "row")}`; };
