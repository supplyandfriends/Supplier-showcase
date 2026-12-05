  /* =================== Product lists: detail shots on hover ===================
     Rest the pointer on a product for a moment and its frame plays the product's own detail
     photos and film, one after another, on a loop. Each one fades in and drifts slowly.
     Only on a mouse or trackpad, never with reduced motion, and only for products that have shots. */
  const PV_WAIT = 150, PV_IMG = 2600, PV_VID = 4200;
  let pvHov = null, pvT = 0, pvLive = null;
  const pvProd = (card) => { const b = card.querySelector("[data-go^='#/product/']"); if (!b) return null;
    const p = PR[b.dataset.go.split("/")[2]]; return p && p.shots && p.shots.length ? p : null; };
  const pvStop = () => { clearTimeout(pvT); pvT = 0; const L = pvLive; pvLive = null; if (!L) return;
    clearTimeout(L.t); L.fr.classList.remove("pv-on"); $$("video", L.box).forEach((v) => v.pause());
    setTimeout(() => { if (!L.fr.classList.contains("pv-on")) L.box.remove(); }, 700); };
  const pvStart = (card, p) => {
    const fr = card.querySelector(".gb-p, .gc-p"); if (!fr || !card.isConnected) return;
    $$(".gpv", fr).forEach((x) => x.remove());
    const box = document.createElement("span"); box.className = "gpv"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = p.shots.map((s, i) => s.type === "video"
      ? `<video class="gpv-s" style="--dx:${i % 2 ? "" : "-"}1.6%" src="${s.src}"${s.poster ? ` poster="${s.poster}"` : ""} muted loop playsinline preload="auto"></video>`
      : `<img class="gpv-s" style="--dx:${i % 2 ? "" : "-"}1.6%" src="${s.src}" alt="" decoding="async">`).join("");
    fr.append(box);
    const S2 = $$(".gpv-s", box), L = pvLive = { card, fr, box, t: 0, i: -1 }, t0 = performance.now();
    const show = (i) => { if (pvLive !== L) return; L.i = i % S2.length; const el = S2[L.i];
      S2.forEach((x) => { if (x !== el) { x.classList.remove("on"); if (x.tagName === "VIDEO") setTimeout(() => { if (!x.classList.contains("on")) x.pause(); }, 700); } });
      el.classList.remove("on"); void el.offsetWidth; el.classList.add("on");
      if (el.tagName === "VIDEO") { el.currentTime = 0; const pr = el.play(); if (pr) pr.catch(() => {}); }
      if (S2.length > 1) L.t = setTimeout(() => show(L.i + 1), el.tagName === "VIDEO" ? PV_VID : PV_IMG); };
    const first = S2[0], go = () => { if (pvLive !== L || L.i >= 0) return; const w = PV_WAIT - (performance.now() - t0); if (w > 0) { setTimeout(go, w); return; } fr.classList.add("pv-on"); show(0); };
    if (first.tagName === "VIDEO") first.addEventListener("loadeddata", go, { once: true }); else if (first.complete) requestAnimationFrame(go); else first.addEventListener("load", go, { once: true });
    first.addEventListener("error", () => { if (pvLive === L && L.i < 0) { box.remove(); pvLive = null; } }, { once: true });
    setTimeout(go, 900); };
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const card = e.target.closest && e.target.closest(".gpage .gc"); if (card === pvHov) return;
    pvStop(); pvHov = card; if (!card || !FINE.matches || RMQ.matches) return;
    const p = pvProd(card); if (p) pvStart(card, p); }, { passive: true });
  document.addEventListener("pointerout", (e) => { if (!e.relatedTarget) { pvStop(); pvHov = null; } }, { passive: true });
  addEventListener("hashchange", () => { pvStop(); pvHov = null; });
  addEventListener("blur", () => { pvStop(); pvHov = null; });
