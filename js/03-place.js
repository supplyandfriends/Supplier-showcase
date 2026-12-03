  /* =================== a place, inside: four layouts, switched from its own header =================== */
  const infoBlock = (d) => { const ms = media(d), films = ms.filter((m) => m.type === "video").length, ppl = crew(d);
    return `<section class="pl-sum"><div class="pl-notes">${notes(d).map((n, k) => `<p class="${k ? "pt" : "lead"}">${esc(n)}</p>`).join("")}
        <div class="pl-stats"><span><b>${ms.length - films}</b> photos</span>${films ? `<span><b>${films}</b> film${films > 1 ? "s" : ""}</span>` : ""}${ppl.length ? `<span><b>${ppl.length}</b> ${ppl.length > 1 ? "people" : "person"}</span>` : ""}<span>${esc(SEC[d.sec].title)}</span></div></div>
      ${ppl.length ? `<div class="pl-ppl"><span class="eyebrow">People here</span>${ppl.map((p) => `<button class="pp" type="button" data-go="#/person/${p.id}">${face(p)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span>${ico("r")}</button>`).join("")}</div>` : ""}</section>`; };
  const mTile = (m, j, cls = "") => `<button class="mt ${cls}" type="button" data-j="${j}" style="--ar:${m.w}/${m.h}">${img(m)}${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` + filmTag : ""}</button>`;
  const IN = {};
  IN.grid = (d, h) => { const ms = media(d); return page(h + infoBlock(d) + `<div class="pl-grid">${ms.map((m, j) => mTile(m, j)).join("")}</div>`); };
  IN.wall = (d, h) => { const ms = media(d);
    return page(h + `<div class="wall in"><aside class="wall-rail"><div class="wall-info">${wallRail(d, inSec(d.sec), inSec(d.sec).indexOf(d))}</div></aside><div class="wall-main"><div class="tight">${ms.map((m, j) => mTile(m, j)).join("")}</div></div></div>`); };
  IN.scroll = (d, h) => { const ms = media(d);
    const pg = page(h + `<div class="fb">${ms.map((m, j) => `<section class="fb-s" data-j="${j}">${m.type === "video" ? `<video data-auto muted loop playsinline preload="none" poster="${m.poster}" src="${m.src}"></video>` : img(m, { lazy: j > 1 })}
      <div class="fb-t">${j === 0 ? `<span class="eyebrow">${esc(SEC[d.sec].title)}</span><h2>${esc(d.label)}</h2><p>${esc(notes(d)[0])}</p>` : ""}<small>${pad2(j + 1)} / ${pad2(ms.length)} · ${esc(m.caption)}</small></div></section>`).join("")}</div>`, "fit");
    return pg; };
  IN.strip = (d, h) => { const ms = media(d);
    const pg = page(h + `<div class="fst"><div class="fst-main"><div class="fst-stage"></div><div class="fst-cap"><p></p><span></span></div>
        <div class="fst-strip">${ms.map((m, j) => `<button type="button" data-j="${j}" aria-label="${esc(m.caption)}">${img(m, { small: true })}${m.type === "video" ? `<i>${ico("play")}</i>` : ""}</button>`).join("")}</div></div>
      <aside class="fst-side">${infoBlock(d)}</aside></div>`, "fit");
    let k = 0; const show = (j) => { k = (j + ms.length) % ms.length; const m = ms[k];
      $(".fst-stage", pg).innerHTML = m.type === "video" ? `<video controls autoplay muted loop playsinline poster="${m.poster}" src="${m.src}"></video>` : `<img src="${m.src}" alt="${esc(m.caption)}">`;
      $(".fst-cap p", pg).textContent = m.caption; $(".fst-cap span", pg).textContent = `${pad2(k + 1)} / ${pad2(ms.length)}`;
      $$(".fst-strip button", pg).forEach((b) => b.setAttribute("aria-current", String(+b.dataset.j === k))); $(`.fst-strip [data-j="${k}"]`, pg)?.scrollIntoView({ block: "nearest", inline: "center", behavior: RM ? "auto" : "smooth" }); };
    $$(".fst-strip button", pg).forEach((b) => b.addEventListener("click", () => show(+b.dataset.j)));
    $(".fst-stage", pg).addEventListener("click", (e) => { if (e.target.tagName === "IMG") { const r = e.currentTarget.getBoundingClientRect(); show(k + (e.clientX - r.left > r.width / 2 ? 1 : -1)); } });
    let sx = null; $(".fst-stage", pg).addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true }); $(".fst-stage", pg).addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) show(k + (dx < 0 ? 1 : -1)); });
    pg._keys = (e) => { if (e.key === "ArrowRight") show(k + 1); if (e.key === "ArrowLeft") show(k - 1); };
    show(0); pg._strip = true; return pg; };
  P.place = (r) => {
    const d = D[r.a] || PLACES[0], L = inSec(d.sec), k = L.indexOf(d), nx = L[(k + 1) % L.length], pv = L[(k - 1 + L.length) % L.length], v = curLayout("place");
    const h = head({ crumb: [[SEC[d.sec].title, "#/" + d.sec], [d.label]], title: d.label, meta: `${pad2(k + 1)} of ${pad2(L.length)} · ${media(d).length} photos${hasFilm(d) ? " & films" : ""}`,
      right: layoutBtn("place") + navBtns([pv.label, "#/place/" + pv.id], [nx.label, "#/place/" + nx.id]) });
    const pg = IN[v](d, h), ms = media(d);
    $$(".mt", pg).forEach((b) => b.addEventListener("click", () => lightbox(ms, +b.dataset.j, ms.map(() => d))));
    watchFilms(pg);
    if (!pg._keys) pg._keys = (e) => { if (e.key === "ArrowLeft") go("#/place/" + pv.id); if (e.key === "ArrowRight") go("#/place/" + nx.id); };
    return pg; };
