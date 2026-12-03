/* Autoplay core — a calm clock for lean-back viewing. The collection moves by itself; the viewer can pause or
   change speed from the compact top bar (or Space / − / + keys). Pausing eases to a stop instead of cutting;
   hovering a product slows it down; clicking opens the detail inspector and pauses until it closes. */
window.Play = (() => {
  const { h, Inspector, RM, setTheme, ic } = P;
  const SPEEDS = [3, 4, 5, 6];
  const S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const icon = (d, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${d}</svg>`;
  const IC = { pause: icon('<path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>'), play: icon('<path fill="currentColor" d="M7 4.5v15l12.5-7.5z"/>'),
    slow: icon(`<path ${S} d="M6 12h12"/>`), fast: icon(`<path ${S} d="M12 6v12M6 12h12"/>`),
    note: icon(`<path ${S} d="M9 18V6l10-2v12"/><circle ${S} cx="6.5" cy="18" r="2.5"/><circle ${S} cx="16.5" cy="16" r="2.5"/>`), noteOff: icon(`<path ${S} d="M9 18V6l10-2v12"/><circle ${S} cx="6.5" cy="18" r="2.5"/><circle ${S} cx="16.5" cy="16" r="2.5"/><path ${S} d="M4 4l16 16"/>`),
    sun: icon(`<circle ${S} cx="12" cy="12" r="4"/><path ${S} d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>`), moon: icon(`<path ${S} d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>`) };

  function start({ name, onTick, onFocusSlow = 0.18, step = 7 }) {
    document.title = `${name} · Istanbul Tekstil`;
    const st = { playing: !RM.matches, si: 0, rate: 0, hover: false, held: false };
    const bPlay = h("button", { class: "pc-b pc-play", type: "button" });
    const bSlow = h("button", { class: "pc-b", type: "button", "aria-label": "Slower (−)", html: IC.slow });
    const bFast = h("button", { class: "pc-b", type: "button", "aria-label": "Faster (+)", html: IC.fast });
    const sp = h("span", { class: "pc-sp", "aria-live": "polite" });
    const bTheme = h("button", { class: "pc-b", type: "button" });
    const bMusic = h("button", { class: "pc-b pc-mu", type: "button", "aria-pressed": "false" });
    const count = h("span", { class: "pc-n", "aria-live": "off" });
    const nav = h("header", { class: "pc-nav" },
      h("div", { class: "pc-brand" }, h("b", {}, "Istanbul Tekstil"), h("span", {}, name)), count,
      h("div", { class: "pc-ctl", role: "group", "aria-label": "Playback" }, bPlay, h("span", { class: "pc-sep" }), bSlow, sp, bFast, h("span", { class: "pc-sep" }), bMusic, bTheme));
    document.body.prepend(nav);
    const sync = () => { bPlay.innerHTML = st.playing ? IC.pause : IC.play; bPlay.setAttribute("aria-label", st.playing ? "Pause (Space)" : "Play (Space)"); sp.textContent = `${SPEEDS[st.si]}×`;
      bSlow.disabled = st.si === 0; bFast.disabled = st.si === SPEEDS.length - 1; const dk = document.documentElement.dataset.theme === "dark";
      bTheme.innerHTML = dk ? IC.sun : IC.moon; bTheme.setAttribute("aria-label", dk ? "Light theme" : "Dark theme"); document.body.classList.toggle("is-paused", !st.playing);
      bMusic.innerHTML = Music.on ? IC.note : IC.noteOff; bMusic.setAttribute("aria-pressed", String(Music.on)); bMusic.setAttribute("aria-label", Music.on ? "Music off (M)" : "Music on (M)"); bMusic.classList.toggle("is-on", Music.on); };
    const toggle = () => { st.playing = !st.playing; sync(); };
    bPlay.addEventListener("click", toggle);
    bSlow.addEventListener("click", () => { st.si = Math.max(0, st.si - 1); sync(); });
    bFast.addEventListener("click", () => { st.si = Math.min(SPEEDS.length - 1, st.si + 1); sync(); });
    bMusic.addEventListener("click", () => { Music.toggle(); sync(); });
    bTheme.addEventListener("click", () => { setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); sync(); });
    document.addEventListener("keydown", (e) => { if (Inspector.isOpen()) return;
      if (e.key === " ") { e.preventDefault(); toggle(); } else if (e.key === "-" || e.key === "ArrowDown") { e.preventDefault(); bSlow.click(); } else if (e.key === "+" || e.key === "=" || e.key === "ArrowUp") { e.preventDefault(); bFast.click(); }
      else if (e.key === "t" || e.key === "T") bTheme.click(); else if (e.key === "m" || e.key === "M") bMusic.click();
      else if (e.key === "ArrowRight") { e.preventDefault(); nudge += step; } else if (e.key === "ArrowLeft") { e.preventDefault(); nudge -= step; } });
    /* scrolling: wheel, trackpad or swipe in either direction moves the collection forward/back on top of autoplay */
    let nudge = 0;
    addEventListener("wheel", (e) => { if (Inspector.isOpen()) return; e.preventDefault(); const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 30 : 1); nudge += d * step / 320; nudge = Math.max(-step * 4, Math.min(step * 4, nudge)); }, { passive: false });
    let tx = null; addEventListener("touchstart", (e) => { tx = e.touches[0].clientX + e.touches[0].clientY; }, { passive: true });
    addEventListener("touchmove", (e) => { if (tx == null || Inspector.isOpen()) return; const v = e.touches[0].clientX + e.touches[0].clientY; nudge += (tx - v) * step / 260; tx = v; }, { passive: true });
    addEventListener("touchend", () => (tx = null));
    document.addEventListener("keyup", (e) => { if (e.key === " " && !Inspector.isOpen()) e.preventDefault(); }, true);
    document.addEventListener("visibilitychange", () => (st.held = document.hidden));
    sync();
    let last = performance.now();
    function loop(t) {
      requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const want = st.playing && !Inspector.isOpen() && !st.held ? SPEEDS[st.si] * (st.hover ? onFocusSlow : 1) : 0;
      st.rate += (want - st.rate) * (1 - Math.exp(-dt / (want < st.rate ? 0.16 : 0.5))); // glide in, settle out quickly
      if (Math.abs(st.rate) < 0.006 && want === 0) st.rate = 0;
      const k = Inspector.isOpen() ? 0 : 1 - Math.exp(-dt / 0.2), extra = nudge * k; nudge -= extra; if (Math.abs(nudge) < 0.001) nudge = 0;
      Music.rate(st.rate, want > 0);
      onTick(dt * st.rate + extra, st.rate, dt);
    }
    requestAnimationFrame((t) => { last = t; requestAnimationFrame(loop); });
    return {
      st, setCount(i, n) { count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`; },
      hover(on) { st.hover = on; },
      open(list, k, el) { Inspector.open(list, k, el); },
    };
  }
  /* Ambient music generated live in the browser (no audio files): soft evolving pads on a slow major-seventh
     progression with a gentle bell arpeggio and echo. It follows the playback: it fades down when paused and the
     bells play a little more often at higher speeds. */
  const Music = (() => {
    let ctx = null, master, verb, on = false, timer = 0, nextChord = 0, nextBell = 0, ci = 0, rate = 1, active = true;
    const CH = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59], [40, 47, 52, 55], [41, 45, 52, 57]]; // Cmaj7 Am7 Fmaj7 G Em Fmaj7/A
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    function init() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      const d = ctx.createDelay(1.5); d.delayTime.value = 0.42; const fb = ctx.createGain(); fb.gain.value = 0.38; const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2200;
      verb = ctx.createGain(); verb.gain.value = 0.5; verb.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(master);
    }
    function pad(t, notes, dur) {
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1100, t + dur * 0.5); f.frequency.linearRampToValueAtTime(600, t + dur + 3); f.Q.value = 0.4;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 2.8); g.gain.setValueAtTime(0.09, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 3.5);
      f.connect(g); g.connect(master); g.connect(verb);
      notes.forEach((m, j) => [-6, 6].forEach((det, q) => { const o = ctx.createOscillator(); o.type = q ? "triangle" : "sine"; o.frequency.value = hz(m + (j === 0 ? -12 : 0)); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + dur + 3.6); }));
    }
    function bell(t, m) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o2.type = "sine"; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 2.01;
      const g2 = ctx.createGain(); g2.gain.value = 0.18; o2.connect(g2); g2.connect(g); o.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
      g.connect(master); g.connect(verb); o.start(t); o2.start(t); o.stop(t + 2.7); o2.stop(t + 2.7);
    }
    function tick() {
      const now = ctx.currentTime, horizon = now + 0.4, len = 8;
      while (nextChord < horizon) { pad(nextChord, CH[ci % CH.length], len); nextChord += len; ci++; }
      while (nextBell < horizon) { const chord = CH[(ci - 1 + CH.length) % CH.length], pick = chord[1 + Math.floor(Math.random() * 3)] + 12 + (Math.random() < 0.3 ? 12 : 0);
        if (active && Math.random() < 0.8) bell(nextBell, pick); nextBell += (1.6 + Math.random() * 1.2) / Math.max(0.5, Math.min(2.2, Math.sqrt(Math.max(rate, 0.25)))); }
    }
    function setLevel() { if (!ctx) return; const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(on ? (active ? 0.55 : 0.12) : 0, t + (on ? 1.2 : 0.6)); }
    return {
      get on() { return on; },
      toggle() { if (!ctx) init(); ctx.resume(); on = !on;
        if (on) { const t = ctx.currentTime + 0.05; if (nextChord < t) { nextChord = t; nextBell = t + 1.5; } clearInterval(timer); timer = setInterval(tick, 120); tick(); }
        else setTimeout(() => { if (!on) clearInterval(timer); }, 800);
        setLevel(); },
      rate(r, playing) { rate = r; if (playing !== active) { active = playing; setLevel(); } },
    };
  })();
  document.addEventListener("visibilitychange", () => { if (document.hidden && Music.on) Music.toggle(); });
  function ready() { const b = document.getElementById("boot"); if (b) { b.classList.add("is-done"); setTimeout(() => b.remove(), 500); } }
  return { start, ready };
})();
