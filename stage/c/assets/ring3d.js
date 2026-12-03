/* Shared physical-motion helper for the ring family: a value that follows a target with inertia,
   driven by wheel (either direction), drag with fling, arrows; snaps to whole steps when it settles. */
window.Spin = (({ RM, Inspector }) => {
  function make({ el, onFrame, per = 1, snap = true, ease = 0.085, idle = 0 }) {
    let cur = 0, tgt = 0, raf = 0, dragT = 0, lastIn = performance.now(), snapT;
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    function loop(t) { raf = 0; const pc = cur; cur += (tgt - cur) * (RM.matches ? 1 : ease); if (Math.abs(tgt - cur) < 0.0004) cur = tgt; onFrame(cur, cur - pc);
      if (cur !== tgt) raf = requestAnimationFrame(loop); }
    const settle = () => { clearTimeout(snapT); snapT = setTimeout(() => { if (snap) { tgt = Math.round(tgt); kick(); } }, 160); };
    addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1); tgt += d * 0.0035 * per; lastIn = performance.now(); kick(); settle(); }, { passive: false });
    let dn = null;
    el.addEventListener("pointerdown", (e) => { dn = { x: e.clientX, y: e.clientY, t: tgt, moved: false, h: [[performance.now(), e.clientX + e.clientY * 0.6]] }; });
    addEventListener("pointermove", (e) => { if (!dn) return; const d = (e.clientX - dn.x) + (e.clientY - dn.y) * 0.6; if (Math.abs(d) > 6) dn.moved = true;
      if (dn.moved) { tgt = dn.t - d / (200 / per); cur = tgt; onFrame(cur, 0); dn.h.push([performance.now(), e.clientX + e.clientY * 0.6]); if (dn.h.length > 5) dn.h.shift(); } });
    addEventListener("pointerup", () => { if (!dn) return; if (dn.moved) { dragT = performance.now(); const a = dn.h[0], b = dn.h[dn.h.length - 1], v = (b[1] - a[1]) / Math.max(16, b[0] - a[0]); tgt -= v * 2.2 * per; if (snap) tgt = Math.round(tgt); kick(); } dn = null; lastIn = performance.now(); });
    document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return; if (["ArrowRight", "ArrowDown"].includes(e.key)) { e.preventDefault(); tgt = Math.round(tgt) + 1; kick(); } if (["ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); tgt = Math.round(tgt) - 1; kick(); } lastIn = performance.now(); });
    if (idle) setInterval(() => { if (!dn && !Inspector.isOpen() && !RM.matches && !document.hidden && performance.now() - lastIn > 4500) { tgt = Math.round(tgt) + 1; kick(); lastIn = performance.now() - 4500 + idle; } }, 300);
    return { get: () => cur, to(v) { tgt = v; kick(); }, by(d) { tgt = Math.round(tgt) + d; kick(); }, dragged: () => performance.now() - dragT < 220, refresh: () => onFrame(cur, 0) };
  }
  return { make };
})(P);
