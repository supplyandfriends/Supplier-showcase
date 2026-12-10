  /* =================== Explore: more ways for Grow, all dark and full screen ===================
     Stack: each film slides up over the last, which sinks back and dims.
     Window: inside each film a window shows the next one; scrolling opens the window until it is the screen.
     Type: the film shows only through one large word of its title; the word grows until the film fills the screen. */
  const vwCap = (x) => `<div class="vw-gr-c"><small class="vw-k">${esc(x.sub)}</small><b>${esc(x.t)}</b><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button></div>`;
  const vwMedia = (x) => `<img src="${x.poster}" alt="" loading="lazy">${vwV(x)}`;
  /* the progress of each section, 0 to 1, as --g; f(s, rect, vh) gives it */
  function vwProg(pg, sel, f) { const S2 = $$(sel, pg), bar = $(".vw-gr-p i", pg);
    const upd = () => { if (!pg.isConnected) return removeEventListener("scroll", upd, true); const vh = innerHeight;
      S2.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return; s.style.setProperty("--g", f(s, r, vh, i, S2).toFixed(3)); });
      if (bar) bar.style.transform = `scaleY(${Math.min(1, pg.scrollTop / Math.max(1, pg.scrollHeight - pg.clientHeight))})`; };
    addEventListener("scroll", upd, { capture: true, passive: true }); upd(); }
  const vwCl = (v) => Math.max(0, Math.min(1, v));
  /* the film is a link on to its full-screen view */
  const vwFr = (x, i, cls) => `<div class="${cls}" data-vwo="${i}">${vwMedia(x)}</div>`;

  VWL.push(
    ["growstack", "Grow · Stack", "Each film slides up over the last, which sinks back into the dark", (L) => `<div class="vw-gs"><div class="vw-gr-p" aria-hidden="true"><i></i></div>${L.map((x, i) => `<section class="vw-gs-s">${vwFr(x, i, "vw-gs-f")}
        <div class="vw-gr-h"><span>${vwKind[x.k]}</span><span>${pad2(i + 1)} / ${pad2(L.length)}</span></div>${vwCap(x)}</section>`).join("")}</div>`,
      (pg) => vwProg(pg, ".vw-gs-s", (s, r, vh, i, A) => { const n = A[i + 1]; return n ? vwCl(1 - n.getBoundingClientRect().top / vh) : 0; })],
    ["growwindow", "Grow · Window", "Inside each film a window shows the next; scroll and the window opens until it is the screen", (L) => `<div class="vw-gw"><div class="vw-gr-p" aria-hidden="true"><i></i></div>
      <section class="vw-gw-0">${vwFr(L[0], 0, "vw-gw-b")}${vwCap(L[0])}</section>
      ${L.slice(0, -1).map((x, i) => { const y = L[i + 1]; return `<section class="vw-gw-s"><div class="vw-gw-st">${vwFr(x, i, "vw-gw-b")}<div class="vw-gw-w">${vwFr(y, i + 1, "vw-gw-i")}</div>
        <div class="vw-gr-h"><span>${vwKind[y.k]}</span><span>${pad2(i + 2)} / ${pad2(L.length)}</span></div>${vwCap(y)}</div></section>`; }).join("")}</div>`,
      (pg) => vwProg(pg, ".vw-gw-s", (s, r) => { const st = s.firstElementChild.offsetHeight; return 1 - Math.pow(1 - vwCl(-r.top / Math.max(1, (r.height - st) * .8)), 3); })],
    ["growtype", "Grow · Type", "The film shows through one large word of its title; the word grows until the film fills the screen", (L) => `<div class="vw-gt"><div class="vw-gr-p" aria-hidden="true"><i></i></div>${L.map((x, i) => { const w = (x.t.split(/\s+/).filter((v) => v.length <= 10).sort((a, b) => b.length - a.length)[0] || x.t).slice(0, 10);
        return `<section class="vw-gt-s"><div class="vw-gt-st">${vwFr(x, i, "vw-gt-f")}<div class="vw-gt-o" aria-hidden="true"><span style="--n:${Math.max(4, w.length)}">${esc(w)}</span></div>
        <div class="vw-gr-h"><span>${vwKind[x.k]}</span><span>${pad2(i + 1)} / ${pad2(L.length)}</span></div>${vwCap(x)}</div></section>`; }).join("")}</div>`,
      (pg) => vwProg(pg, ".vw-gt-s", (s, r) => { const st = s.firstElementChild.offsetHeight; return vwCl(-r.top / Math.max(1, (r.height - st) * .8)); })]);
  /* the order: Film strip first, as it is where Explore opens */
  { const keep = ["strip", "wall", "columns", "feed", "theatre", "theatrel", "grow", "growstack", "growwindow", "growtype"]; const K = keep.map((k) => VWL.find((x) => x[0] === k)); VWL.length = 0; VWL.push(...K); }
