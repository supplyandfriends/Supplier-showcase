  /* =================== Explore: six film and full-screen layouts ===================
     Each fills the screen under the bar; films play with sound off, one after another or all together. */
  const vwCap = (x, i, L) => `<span class="vw-k">${vwKind[x.k]} · ${pad2(i + 1)} / ${pad2(L.length)}</span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>`;
  const vwFilm = (x, loop = true) => `<video muted playsinline autoplay${loop ? " loop" : ""} preload="auto" poster="${x.poster}" src="${x.src}"></video>`;
  const vwTick = (pg, fn, ms) => { const t = setInterval(() => { if (!pg.isConnected) return clearInterval(t); if (!document.hidden) fn(); }, ms); };
  const vwArrows = () => `<button type="button" class="vw-fa" data-fd="-1" aria-label="Previous">${ico("l")}</button><button type="button" class="vw-fa nx" data-fd="1" aria-label="Next">${ico("r")}</button>`;
  const vwOnArrows = (box, f) => box.addEventListener("click", (e) => { const a = e.target.closest("[data-fd]"); if (a) { e.stopPropagation(); f(+a.dataset.fd); } });
  const vwGroups = (L) => { const G = []; L.forEach((x, i) => { let g = G.find((y) => y.t === x.grp); if (!g) G.push(g = { t: x.grp, k: x.k, L: [] }); g.L.push([x, i]); }); return G; };
  /* a panel that cross-fades from the film it shows to the next */
  const vwSwap = (p, L, i) => { const j = ((i % L.length) + L.length) % L.length, x = L[j], el = document.createElement("div"); el.className = "vw-sf"; el.dataset.vwo = j;
    el.innerHTML = vwFilm(x) + `<span class="vw-c"><small>${esc(x.sub)}</small><b>${esc(x.t)}</b></span>`; p.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("in"))); const old = [...p.children].filter((c) => c !== el); setTimeout(() => old.forEach((o) => o.remove()), 1000); };

  VWL.push(
    ["cinema", "Cinema", "One film at a time, filling the screen; each plays through, then the next begins", () => `<div class="vw-fs vw-cn"><img class="vw-cn-bg" alt=""><div class="vw-cn-m" data-vwo="0"></div><div class="vw-cn-c"></div><div class="vw-pg"><i></i></div>${vwArrows()}</div>`, (pg, L) => {
      const box = $(".vw-cn", pg), bg = $(".vw-cn-bg", pg), m = $(".vw-cn-m", pg), c = $(".vw-cn-c", pg), bar = $(".vw-pg i", box); let k = 0;
      const show = (n) => { k = (n + L.length) % L.length; const x = L[k]; bg.src = x.poster; m.dataset.vwo = k; m.innerHTML = vwFilm(x, L.length < 2); c.innerHTML = vwCap(x, k, L); bar.style.transform = "scaleX(0)";
        const v = $("video", m); v.addEventListener("ended", () => show(k + 1)); v.addEventListener("timeupdate", () => { bar.style.transform = `scaleX(${v.currentTime / (v.duration || 1)})`; }); };
      vwOnArrows(box, (d) => show(k + d)); pg._keys2 = (e) => { if (e.key === "ArrowRight") show(k + 1); if (e.key === "ArrowLeft") show(k - 1); }; show(0); }],
    ["stories", "Stories", "The films told as stories, one for each category or topic; each film plays through, tap either side to step", (L) => { const G = vwGroups(L);
      return `<div class="vw-fs vw-st"><nav class="vw-st-g" aria-label="Stories">${G.map((g, j) => `<button type="button" data-stg="${j}"><img src="${g.L[0][0].poster}" alt="" loading="lazy"><span><b>${esc(g.t)}</b><small>${g.L.length} film${g.L.length === 1 ? "" : "s"}</small></span></button>`).join("")}</nav>
        <div class="vw-st-s"><div class="vw-st-b"></div><div class="vw-st-m"></div><button type="button" class="vw-st-z" data-fd="-1" aria-label="Previous film"></button><button type="button" class="vw-st-z nx" data-fd="1" aria-label="Next film"></button><button type="button" class="vw-st-o" data-vwo="0" aria-label="Full screen">${ico("fit")}</button></div><div class="vw-st-c"></div></div>`; }, (pg, L) => {
      const G = vwGroups(L), box = $(".vw-st", pg), bars = $(".vw-st-b", pg), m = $(".vw-st-m", pg), c = $(".vw-st-c", pg), o = $(".vw-st-o", pg), GB = $$("[data-stg]", pg); let g = 0, f = 0;
      const show = (gi, fi) => { g = (gi + G.length) % G.length; const S = G[g].L; f = Math.max(0, Math.min(S.length - 1, fi)); const [x, i] = S[f];
        bars.innerHTML = S.map((_, j) => `<i class="${j < f ? "done" : ""}"><b></b></i>`).join(""); o.dataset.vwo = i;
        m.innerHTML = vwFilm(x, false); c.innerHTML = `<span class="vw-k">${esc(G[g].t)} · ${f + 1} of ${S.length}</span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small><button type="button" class="vw-go" data-go="${x.go}">${esc(x.gol)} ${ico("arrow")}</button>`;
        GB.forEach((b, j) => b.classList.toggle("on", j === g)); GB[g].scrollIntoView({ block: "nearest" });
        const v = $("video", m), cur = $$("b", bars)[f]; v.addEventListener("ended", () => step(1)); v.addEventListener("timeupdate", () => { cur.style.transform = `scaleX(${v.currentTime / (v.duration || 1)})`; }); };
      const step = (d) => { const S = G[g].L; if (f + d >= S.length) show(g + 1, 0); else if (f + d < 0) show(g - 1, G[(g - 1 + G.length) % G.length].L.length - 1); else show(g, f + d); };
      vwOnArrows(box, step); GB.forEach((b, j) => b.addEventListener("click", () => show(j, 0)));
      pg._keys2 = (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowDown") show(g + 1, 0); if (e.key === "ArrowUp") show(g - 1, 0); }; show(0, 0); }],
    ["triptych", "Triptych", "Three films side by side, filling the screen; every few seconds one panel gives way to the next film", () => `<div class="vw-fs vw-tr"><div class="vw-tr-p"></div><div class="vw-tr-p"></div><div class="vw-tr-p"></div>${vwArrows()}</div>`, (pg, L) => {
      const box = $(".vw-tr", pg), Pn = $$(".vw-tr-p", pg); let next = 0, turn = 0;
      const fill = (s) => { next = s; Pn.forEach((p) => vwSwap(p, L, next++)); };
      vwOnArrows(box, (d) => fill(next - 3 + d * 3)); fill(0);
      vwTick(pg, () => { if (box.matches(":hover")) return; vwSwap(Pn[turn++ % 3], L, next++); }, 5000);
      pg._keys2 = (e) => { if (e.key === "ArrowRight") fill(next); if (e.key === "ArrowLeft") fill(next - 6); }; }],
    ["strip", "Film strip", "Every film at full height in one long strip; scroll or drag sideways, the films in view play", (L) => `<div class="vw-fs vw-sr"><div class="vw-sr-r">${L.map((x, i) => vwT(x, i)).join("")}</div><div class="vw-sr-n"><span class="vw-k"></span><div class="vw-pg"><i></i></div></div></div>`, (pg, L) => {
      const r = $(".vw-sr-r", pg), n = $(".vw-sr-n .vw-k", pg), bar = $(".vw-sr-n .vw-pg i", pg); shelfDrag(r);
      r.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); r.scrollLeft += e.deltaY; } }, { passive: false });
      const upd = () => { bar.style.transform = `scaleX(${r.scrollLeft / Math.max(1, r.scrollWidth - r.clientWidth)})`; const w = $(".vw-t", r)?.offsetWidth || 1; n.textContent = `${pad2(Math.min(L.length, Math.round(r.scrollLeft / w) + 1))} / ${pad2(L.length)}`; };
      r.addEventListener("scroll", upd, { passive: true }); upd();
      pg._keys2 = (e) => { const w = $(".vw-t", r)?.offsetWidth || 300; if (e.key === "ArrowRight") r.scrollBy({ left: w, behavior: "smooth" }); if (e.key === "ArrowLeft") r.scrollBy({ left: -w, behavior: "smooth" }); }; }],
    ["screen", "Screen wall", "The whole screen filled with films all playing at once; every few seconds one of them changes", () => `<div class="vw-fs vw-sw"></div>`, (pg, L) => {
      const box = $(".vw-sw", pg), H = box.clientHeight || innerHeight - 64, W = box.clientWidth || innerWidth, rows = H > 1000 ? 3 : 2, cols = Math.max(2, Math.round(W / (H / rows * 9 / 16))), n = Math.min(L.length, rows * cols);
      box.style.gridTemplateColumns = `repeat(${Math.ceil(n / rows)}, minmax(0, 1fr))`; box.style.gridTemplateRows = `repeat(${Math.min(rows, n)}, minmax(0, 1fr))`;
      box.innerHTML = Array.from({ length: n }, () => `<div class="vw-sw-c"></div>`).join(""); const C = $$(".vw-sw-c", box); let q = 0; C.forEach((c) => vwSwap(c, L, q++));
      if (L.length > n) vwTick(pg, () => { const c = C[Math.floor(Math.random() * C.length)]; if (!c.matches(":hover")) vwSwap(c, L, q++); }, 3200); }],
    ["grow", "Grow", "Scroll down: each film starts as a small frame and grows until it fills the screen", (L) => `<div class="vw-gr">${L.map((x, i) => `<section class="vw-gr-s"><div class="vw-gr-st"><div class="vw-gr-f" data-vwo="${i}"><img src="${x.poster}" alt="" loading="lazy">${vwV(x)}</div><div class="vw-gr-c">${vwCap(x, i, L)}</div></div></section>`).join("")}</div>`, (pg) => {
      const S = $$(".vw-gr-s", pg);
      const upd = () => { if (!pg.isConnected) return removeEventListener("scroll", upd, true); const vh = innerHeight;
        S.forEach((s) => { const r = s.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const st = s.firstElementChild.offsetHeight, p = Math.max(0, Math.min(1, (64 - r.top) / Math.max(1, (r.height - st) * .8))), e = 1 - Math.pow(1 - p, 3);
          s.style.setProperty("--g", e.toFixed(3)); }); };
      addEventListener("scroll", upd, { capture: true, passive: true }); upd(); }]);
