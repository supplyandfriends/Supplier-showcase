  /* =================== People: four more layouts, and how pictures answer the pointer ===================
     Mosaic, centred: the same board with the owner in the middle. Contact sheet: square portraits in two rows,
     names below. Portrait strip: everyone in one row of tall slices; the one you point at opens.
     Wall, framed: the wall with an even margin and fine gaps. None of them open a profile page. */
  const PEX = [["mosaicc", "Mosaic, centred", "The mosaic with the largest portrait in the middle"],
    ["sheet", "Contact sheet", "Square portraits in two rows, the name and role below each"],
    ["wallf", "Wall, framed", "The wall with an even margin all round and fine gaps"]];
  { const at = LAYOUTS.people.findIndex((x) => x[0] === "mosaic"); LAYOUTS.people.splice(at + 1, 0, PEX[0]); LAYOUTS.people.push(...PEX.slice(1)); }
  PE.mosaicc = (L) => PE.mosaic(L);
  PE.sheet = (L) => `<div class="pe-sh">${L.map((p) => `<button type="button" class="pe-sh-i">${face(p, "fp-ph")}<span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.strip = (L) => `<div class="pe-st">${L.map((p, i) => `<button type="button" class="pe-st-i${i ? "" : " on"}">${face(p, "fp-ph")}<span class="fz-cap"><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span></button>`).join("")}</div>`;
  PE.wallf = (L) => PE.fzwl(L);
  if (S.L.people === "strip") S.L.people = "sheet";
  /* Faces is the default; earlier choices give way to it once */
  if (!S.L.pe2) { S.L.people = "faces"; S.L.pe2 = 1; save(); }
  /* three ways for a picture to move when you point at it */
  const PFX = [["zoom", "Zoom", "The picture draws slowly closer inside its frame"], ["lift", "Lift", "The whole card rises a little"], ["follow", "Follow", "The picture drifts with the pointer, gently"]];
  const peFx = () => PFX.some((x) => x[0] === S.L.peFx) ? S.L.peFx : "zoom";
  function peWire(pg) {
    /* no profile pages from here */
    $$('[data-go^="#/person/"]', pg).forEach((e) => { e.dataset.dtp = e.dataset.go.split("/").pop(); e.removeAttribute("data-go"); });
    if (peFx() === "follow") $$(".pe button", pg).forEach((b) => { const im = $("img", b); if (!im) return;
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3)); b.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--mx", 0); b.style.setProperty("--my", 0); }); });
    const st = $(".pe-st", pg); if (st) $$(".pe-st-i", st).forEach((b) => b.addEventListener("pointerenter", () => $$(".pe-st-i", st).forEach((x) => x.classList.toggle("on", x === b)))); }
