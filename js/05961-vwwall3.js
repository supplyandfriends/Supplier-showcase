  /* =================== Explore on the web: Wall, Gliding columns, Feed, Theatre ===================
     Wall: three films fill the screen; scroll and the next three rise in, one column after the other.
     Phones still get the Film strip (05998-mobile narrows the list to it). */
  { const wall = VWL.find((x) => x[0] === "wall"); if (wall) {
    wall[2] = "Three films fill the screen; scroll and the next three rise in, one after the other";
    wall[3] = (L) => { const G = []; for (let i = 0; i < L.length; i += 3) G.push(L.slice(i, i + 3).map((x, j) => vwT(x, i + j)).join(""));
      return `<div class="vw-w3">${G.map((h, n) => `<section class="vw-w3s${n ? "" : " in"}" style="--n:${Math.min(3, L.length - n * 3)}">${h}</section>`).join("")}</div>`; };
    /* each set gets --p: 1 while it waits below the screen, 0 once it fills it, negative as it leaves upwards */
    wall[4] = (pg) => { const S3 = $$(".vw-w3s", pg);
      const upd = () => { if (!pg.isConnected) return removeEventListener("scroll", upd, true); const vh = innerHeight;
        S3.forEach((s) => { const r = s.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return;
          const p = Math.max(-1, Math.min(1, r.top / vh)); s.style.setProperty("--p", p.toFixed(3)); s.classList.toggle("in", p < .6); }); };
      addEventListener("scroll", upd, { capture: true, passive: true }); upd();
      /* one wheel move steps to the next three (or back); the step is locked until it lands, so the scroll never sticks */
      let lock = 0, acc = 0, at = 0, busy = false;
      pg.addEventListener("wheel", (e) => { if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; e.preventDefault();
        const now = performance.now(), gap = now - at; at = now;
        /* a trackpad swipe keeps sending events as it glides to a stop: one swipe is one step */
        if (now < lock || (busy && gap < 160)) return; busy = false; if (gap > 300) acc = 0; acc += e.deltaY * (e.deltaMode === 1 ? 40 : 1);
        if (Math.abs(acc) < 24) return; const h = S3[0] ? S3[0].offsetHeight : innerHeight, cur = Math.round(pg.scrollTop / h);
        const nx = Math.max(0, Math.min(S3.length - 1, cur + (acc > 0 ? 1 : -1))); acc = 0; lock = now + 650; busy = true;
        pg.scrollTo({ top: nx * h, behavior: "smooth" }); }, { passive: false }); };
  } }
  { const keep = ["wall", "columns", "feed", "theatre"];
    if (window.matchMedia && matchMedia("(max-width: 760px)").matches) keep.push("strip");
    const K = keep.map((k) => VWL.find((x) => x[0] === k)).filter(Boolean); VWL.length = 0; VWL.push(...K);
    if (!VWL.some((x) => x[0] === S.L.vw)) S.L.vw = VWL[0][0]; }
