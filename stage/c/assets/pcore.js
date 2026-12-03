/* Product core: helpers, 3D tilt, the detail Inspector (tilt · drag-rotate · zoom · pan), and the 1/5/10 control. */
window.P = (() => {
  "use strict";
  const LIST = window.PRODUCTS;
  const RM = matchMedia("(prefers-reduced-motion: reduce)"), SM = matchMedia("(max-width: 760px)");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ar = (p) => p.w / p.h;
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v; else if (k === "style") el.style.cssText = v; else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  }
  const S = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const ic = (d, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${d}</svg>`;
  const I = {
    x: ic(`<path ${S} d="M6 6l12 12M18 6 6 18"/>`), l: ic(`<path ${S} d="M15 5l-7 7 7 7"/>`, 20), r: ic(`<path ${S} d="M9 5l7 7-7 7"/>`, 20),
    plus: ic(`<path ${S} d="M12 6v12M6 12h12"/>`, 16), minus: ic(`<path ${S} d="M6 12h12"/>`, 16), reset: ic(`<path ${S} d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>`, 16),
  };
  /* image element with a soft fade-in */
  function img(p, big, cls = "") {
    const im = h("img", { src: big ? p.src : p.thumb, alt: p.name, class: cls, draggable: "false", decoding: "async" });
    return im;
  }

  /* Pointer tilt: the element leans toward the cursor and a sheen follows it. */
  function tilt(el, { max = 10, scale = 1.02, glare = true, perspective = 900 } = {}) {
    if (glare && !el.querySelector(".sheen")) { const sh = h("span", { class: "sheen", "aria-hidden": "true" }); const im = el.querySelector("img"); if (im) { const m = `url("${im.getAttribute("src")}")`; sh.style.webkitMaskImage = sh.style.maskImage = m; } el.append(sh); }
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, on = false;
    const loop = () => { raf = 0; cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
      el.style.transform = `perspective(${perspective}px) rotateX(${(-cy * max).toFixed(2)}deg) rotateY(${(cx * max).toFixed(2)}deg) scale(${on ? scale : 1})`;
      el.style.setProperty("--gx", `${50 + cx * 50}%`); el.style.setProperty("--gy", `${50 + cy * 50}%`);
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(loop); };
    const kick = () => { if (!raf && !RM.matches) raf = requestAnimationFrame(loop); };
    el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1); on = true; el.classList.add("is-tilt"); kick(); });
    el.addEventListener("pointerleave", () => { tx = ty = 0; on = false; el.classList.remove("is-tilt"); kick(); });
  }

  /* ---------------- Inspector ---------------- */
  const Inspector = (() => {
    const root = h("div", { class: "ins", role: "dialog", "aria-modal": "true", "aria-label": "Product detail", hidden: true });
    const bg = h("div", { class: "ins__bg" });
    const stage = h("div", { class: "ins__stage" });
    const obj = h("div", { class: "ins__obj" }); const pic = h("img", { class: "ins__img", alt: "", draggable: "false" });
    const sheen = h("span", { class: "ins__sheen", "aria-hidden": "true" }); const shadow = h("div", { class: "ins__shadow", "aria-hidden": "true" });
    obj.append(pic, sheen); stage.append(shadow, obj);
    const name = h("p", { class: "ins__name", "aria-live": "polite" }), count = h("span", { class: "ins__n" });
    const zoomLbl = h("span", { class: "ins__z" }, "100%");
    const bX = h("button", { class: "ibtn", type: "button", "aria-label": "Close (Esc)", html: I.x });
    const bL = h("button", { class: "ibtn ins__prev", type: "button", "aria-label": "Previous", html: I.l });
    const bR = h("button", { class: "ibtn ins__next", type: "button", "aria-label": "Next", html: I.r });
    const zIn = h("button", { class: "ibtn ibtn--s", type: "button", "aria-label": "Zoom in", html: I.plus });
    const zOut = h("button", { class: "ibtn ibtn--s", type: "button", "aria-label": "Zoom out", html: I.minus });
    const zRe = h("button", { class: "ibtn ibtn--s", type: "button", "aria-label": "Reset view", html: I.reset });
    const strip = h("div", { class: "ins__strip", role: "list" });
    const hint = h("p", { class: "ins__hint" }, "Move to tilt · drag to rotate · scroll or pinch to zoom · drag to pan when zoomed");
    const ui = h("div", { class: "ins__ui" }, h("div", { class: "ins__top" }, h("div", {}, name, count), bX), bL, bR,
      h("div", { class: "ins__tools" }, zOut, zoomLbl, zIn, zRe), strip, hint);
    root.append(bg, stage, ui);
    let list = [], i = 0, open = false, trig = null;
    const V = { rx: 0, ry: 0, trx: 0, try: 0, s: 1, ts: 1, x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0, box = { w: 0, h: 0 };
    function fit(p) { const W = innerWidth - (SM.matches ? 24 : 220), H = innerHeight - (SM.matches ? 220 : 210); let w = W, hh = W / ar(p); if (hh > H) { hh = H; w = H * ar(p); } box = { w, h: hh }; obj.style.width = shadow.style.width = `${w}px`; obj.style.height = `${hh}px`; shadow.style.top = `calc(50% + ${hh / 2 - 10}px)`; }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    function loop() {
      raf = 0; const k = RM.matches ? 1 : 0.16;
      V.rx += (V.trx - V.rx) * k; V.ry += (V.try - V.ry) * k; V.s += (V.ts - V.s) * k; V.x += (V.tx - V.x) * k; V.y += (V.ty - V.y) * k;
      obj.style.transform = `translate3d(${V.x.toFixed(1)}px,${V.y.toFixed(1)}px,0) rotateX(${V.rx.toFixed(2)}deg) rotateY(${V.ry.toFixed(2)}deg) scale(${V.s.toFixed(4)})`;
      sheen.style.background = `radial-gradient(circle at ${50 + V.ry * 2.2}% ${50 - V.rx * 2.6}%, rgba(255,255,255,${(0.05 + Math.min(0.22, (Math.abs(V.rx) + Math.abs(V.ry)) / 90)).toFixed(3)}), transparent 60%)`;
      shadow.style.transform = `translateX(calc(-50% + ${(-V.ry * 2).toFixed(1)}px)) scale(${(1 - Math.abs(V.rx) / 80).toFixed(3)}, 1)`; shadow.style.opacity = V.s > 1.05 ? "0" : "1";
      zoomLbl.textContent = `${Math.round(V.ts * 100)}%`;
      if (Math.abs(V.trx - V.rx) + Math.abs(V.try - V.ry) + Math.abs(V.ts - V.s) * 10 + Math.abs(V.tx - V.x) + Math.abs(V.ty - V.y) > 0.01) raf = requestAnimationFrame(loop);
    }
    function limitPan() { const mx = Math.max(0, (box.w * V.ts - innerWidth * 0.9) / 2 + box.w * 0.1), my = Math.max(0, (box.h * V.ts - innerHeight * 0.8) / 2 + box.h * 0.1); V.tx = clamp(V.tx, -mx, mx); V.ty = clamp(V.ty, -my, my); }
    function zoomTo(s, cx = innerWidth / 2, cy = innerHeight / 2) {
      const ns = clamp(s, 1, 4), ox = cx - innerWidth / 2 - V.tx, oy = cy - innerHeight / 2 - V.ty;
      V.tx -= ox * (ns / V.ts - 1); V.ty -= oy * (ns / V.ts - 1); V.ts = ns;
      if (ns === 1) { V.tx = V.ty = 0; } else { V.trx = V.try = 0; } limitPan();
      root.classList.toggle("is-zoomed", ns > 1); kick();
    }
    function show(k, dir = 0) {
      i = (k + list.length) % list.length; const p = list[i]; fit(p);
      pic.src = p.thumb; sheen.style.webkitMaskImage = sheen.style.maskImage = `url("${p.thumb}")`; const hi = new Image(); hi.onload = () => { if (list[i] === p) pic.src = p.src; }; hi.src = p.src;
      name.textContent = p.name; count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}${p.note ? " · " + p.note : ""}`;
      [...strip.children].forEach((b, j) => b.classList.toggle("is-on", j === i)); strip.children[i]?.scrollIntoView({ block: "nearest", inline: "center" });
      V.ts = 1; V.tx = V.ty = 0; V.trx = 0; V.try = 0; root.classList.remove("is-zoomed");
      if (dir && !RM.matches) { V.ry = dir * 40; V.x = dir * 120; obj.style.opacity = "0"; requestAnimationFrame(() => (obj.style.opacity = "1")); }
      bL.hidden = bR.hidden = list.length < 2; kick();
    }
    function openI(l, k, t) {
      try { if (parent !== self && parent.__openProduct && l[k]) { parent.__openProduct(l[k].id); return; } } catch (e) {}
      list = l; trig = t; open = true; root.hidden = false; document.body.classList.add("ins-open");
      strip.textContent = ""; list.forEach((p, j) => strip.append(h("button", { type: "button", role: "listitem", "aria-label": p.name, onclick: () => show(j, j > i ? 1 : -1) }, img(p))));
      show(k);
      const r = t?.getBoundingClientRect?.();
      if (r && r.width && !RM.matches) { const s = r.width / box.w; V.x = r.left + r.width / 2 - innerWidth / 2; V.y = r.top + r.height / 2 - innerHeight / 2; V.s = s; V.ry = 0; obj.style.transition = "none"; loop(); obj.style.transition = ""; }
      requestAnimationFrame(() => root.classList.add("is-open")); kick(); bX.focus({ preventScroll: true });
    }
    function close() {
      if (!open) return; open = false; root.classList.remove("is-open", "is-zoomed");
      const r = trig?.getBoundingClientRect?.();
      if (r && r.width && !RM.matches) { V.ts = r.width / box.w; V.tx = r.left + r.width / 2 - innerWidth / 2; V.ty = r.top + r.height / 2 - innerHeight / 2; V.trx = V.try = 0; kick(); }
      setTimeout(() => { root.hidden = true; document.body.classList.remove("ins-open"); trig?.focus?.({ preventScroll: true }); document.dispatchEvent(new CustomEvent("inspector", { detail: { closed: true, index: i } })); }, 380);
    }
    /* input: hover tilt, drag rotate (or pan when zoomed), wheel/pinch zoom, double-click zoom */
    const pts = new Map(); let drag = null, pinch = null, lastDrag = 0;
    stage.addEventListener("pointermove", (e) => { if (drag || pinch || V.ts > 1 || e.pointerType !== "mouse") return; V.try = ((e.clientX / innerWidth) * 2 - 1) * 9; V.trx = -((e.clientY / innerHeight) * 2 - 1) * 7; kick(); });
    stage.addEventListener("pointerleave", () => { if (!drag && V.ts === 1) { V.trx = V.try = 0; kick(); } });
    stage.addEventListener("pointerdown", (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); stage.setPointerCapture?.(e.pointerId);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: V.ts }; drag = null; return; }
      drag = { x: e.clientX, y: e.clientY, rx: V.trx, ry: V.try, px: V.tx, py: V.ty, moved: false, t: performance.now() }; stage.classList.add("is-drag");
    });
    stage.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; V.ts = pinch.s; zoomTo(pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.hypot(dx, dy) > 4) drag.moved = true;
      if (V.ts > 1) { V.tx = drag.px + dx; V.ty = drag.py + dy; limitPan(); V.x = V.tx; V.y = V.ty; }
      else { V.try = clamp(drag.ry + dx * 0.25, -38, 38); V.trx = clamp(drag.rx - dy * 0.2, -24, 24); }
      kick();
    });
    const up = (e) => {
      pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!drag) return; const d = drag; drag = null; stage.classList.remove("is-drag"); if (d.moved) lastDrag = performance.now();
      
      if (V.ts === 1 && !RM.matches) setTimeout(() => { if (!drag && V.ts === 1) { V.trx *= 0.3; V.try *= 0.3; kick(); } }, 900); // ease back toward front
    };
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", (e) => { e.preventDefault(); zoomTo(V.ts * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX, e.clientY); }, { passive: false });
    stage.addEventListener("dblclick", (e) => zoomTo(V.ts > 1 ? 1 : 2.6, e.clientX, e.clientY));
    stage.addEventListener("click", (e) => { if (performance.now() - lastDrag < 300) return; if (e.target === stage && V.ts === 1) close(); });
    bg.addEventListener("click", close); bX.addEventListener("click", close);
    bL.addEventListener("click", () => show(i - 1, -1)); bR.addEventListener("click", () => show(i + 1, 1));
    zIn.addEventListener("click", () => zoomTo(V.ts * 1.6)); zOut.addEventListener("click", () => zoomTo(V.ts / 1.6)); zRe.addEventListener("click", () => { zoomTo(1); V.trx = V.try = 0; kick(); });
    document.addEventListener("keydown", (e) => {
      if (!open) return;
      if (e.key === "Escape") { e.preventDefault(); close(); } else if (e.key === "ArrowRight") { e.preventDefault(); show(i + 1, 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); show(i - 1, -1); }
      else if (e.key === "+" || e.key === "=") zoomTo(V.ts * 1.6); else if (e.key === "-") zoomTo(V.ts / 1.6); else if (e.key === "0") zoomTo(1);
      else if (e.key === "Tab") { const f = [...root.querySelectorAll("button:not([hidden])")]; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    addEventListener("resize", () => { if (open) { fit(list[i]); limitPan(); kick(); } });
    document.addEventListener("DOMContentLoaded", () => document.body.append(root)); if (document.body) document.body.append(root);
    return { open: openI, close, isOpen: () => open };
  })();

  /* The "how many at once" control: 1 · 5 · 10 (+ All), with paging */
  function counter(onChange, { options = [1, 5, 10], start = 5, all = true, label = "Show" } = {}) {
    const opts = all ? [...options, LIST.length] : options;
    const seg = h("div", { class: "cnt__seg", role: "radiogroup", "aria-label": "Products shown at once" });
    const btns = opts.map((n) => { const b = h("button", { type: "button", role: "radio", "aria-checked": "false", onclick: () => set(n) }, n === LIST.length && all ? "All" : String(n)); seg.append(b); return b; });
    const pager = h("span", { class: "cnt__pg" });
    const prev = h("button", { class: "cnt__arr", type: "button", "aria-label": "Previous", html: I.l, onclick: () => page(-1) });
    const next = h("button", { class: "cnt__arr", type: "button", "aria-label": "Next", html: I.r, onclick: () => page(1) });
    const el = h("nav", { class: "cnt", "aria-label": "View" }, prev, h("span", { class: "cnt__lbl" }, label), seg, pager, next);
    document.body.append(el);
    const st = { n: start, off: 0 };
    function set(n) { st.n = n; st.off = Math.floor(st.off / n) * n; sync(); onChange(st); }
    function page(d) { if (st.n >= LIST.length) return; st.off = (st.off + d * st.n + LIST.length) % LIST.length; sync(); onChange(st, d); }
    function sync() { btns.forEach((b, j) => b.setAttribute("aria-checked", String(opts[j] === st.n))); const end = Math.min(LIST.length, st.off + st.n);
      pager.textContent = st.n >= LIST.length ? `${LIST.length}` : `${st.off + 1}${st.n > 1 ? "–" + end : ""} / ${LIST.length}`; prev.disabled = next.disabled = st.n >= LIST.length; }
    document.addEventListener("keydown", (e) => { if (Inspector.isOpen() || e.target.closest?.("input")) return; if (e.key === "1") set(1); else if (e.key === "5") set(5); else if (e.key === "0" || e.key === "9") set(10); });
    sync(); queueMicrotask(() => onChange(st));
    return { st, set, page, el };
  }
  const slice = (st) => Array.from({ length: Math.min(st.n, LIST.length) }, (_, k) => LIST[(st.off + k) % LIST.length]);
  /* light / dark theme switch, remembered between visits */
  const THEME_KEY = "it-products-theme";
  const sun = ic('<circle fill="none" stroke="currentColor" stroke-width="1.7" cx="12" cy="12" r="4"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', 18);
  const moon = ic('<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>', 18);
  function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem(THEME_KEY, t); } catch (e) {} const b = document.querySelector(".theme"); if (b) { b.innerHTML = t === "dark" ? sun : moon; b.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme"); } document.dispatchEvent(new CustomEvent("theme", { detail: t })); }
  let saved = "light"; try { saved = localStorage.getItem(THEME_KEY) || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch (e) {}
  document.documentElement.dataset.theme = saved;
  function brand(name) {
    document.body.prepend(h("div", { class: "brand" }, h("b", {}, "Istanbul Tekstil"), h("span", {}, name)));
    const t = h("button", { class: "theme", type: "button", onclick: () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark") }); document.body.append(t); setTheme(document.documentElement.dataset.theme);
    document.addEventListener("keydown", (e) => { if ((e.key === "t" || e.key === "T") && !Inspector.isOpen()) setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); });
    document.title = `${name} · Istanbul Tekstil products`; }
  /* scroll to page: a wheel or trackpad gesture in either direction, or a swipe, moves to the next/previous set */
  function scrollPager(go, { el = window, cool = 520, thr = 40 } = {}) {
    let acc = 0, last = 0, lastEv = 0;
    el.addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const now = performance.now(); const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1);
      if (now - lastEv > 200) acc = 0; lastEv = now; if (now - last < cool) return; acc += d; if (Math.abs(acc) > thr) { go(acc > 0 ? 1 : -1); acc = 0; last = now; } }, { passive: false });
    let sx = null, sy = null; addEventListener("touchstart", (e) => { if (Inspector.isOpen()) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    addEventListener("touchend", (e) => { if (sx == null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null; const d = Math.abs(dx) > Math.abs(dy) ? dx : dy; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); });
    document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); go(1); } if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); } });
  }
  function ready() { const b = document.getElementById("boot"); if (b) { b.classList.add("is-done"); setTimeout(() => b.remove(), 500); } }
  /* FLIP: animate elements from their previous rects to the new layout */
  function flip(els, mutate, { dur = 650, stagger = 18 } = {}) {
    const first = new Map(els().map((e) => [e, e.getBoundingClientRect()])); mutate();
    if (RM.matches) return;
    els().forEach((e, k) => { const a = first.get(e), b = e.getBoundingClientRect(); if (!a || !b.width) { e.animate([{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }], { duration: dur, easing: "cubic-bezier(.2,.8,.2,1)", delay: k * stagger, fill: "backwards" }); return; }
      const dx = a.left - b.left, dy = a.top - b.top, sx = a.width / b.width, sy = a.height / b.height;
      if (Math.abs(dx) + Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01) return;
      e.animate([{ transformOrigin: "0 0", transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: "0 0", transform: "none" }], { duration: dur, easing: "cubic-bezier(.2,.8,.2,1)", delay: k * stagger, fill: "backwards" }); });
  }
  return { LIST, h, img, tilt, Inspector, counter, slice, brand, ready, flip, clamp, ar, RM, SM, I, scrollPager, setTheme };
})();
