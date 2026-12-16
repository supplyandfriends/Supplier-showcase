  /* =================== People: the layouts kept for v1 ===================
     Casting and Editorial need large, high-quality portraits; the two maps need the team's relationships mapped out;
     Wall, framed gives way to Wall. What stays: */
  { const keep = ["fzwl", "faces", "mosaicc"]; /* the web keeps Wall (opens first), Faces and Mosaic centred */ const K = keep.map((k) => LAYOUTS.people.find((x) => x[0] === k)).filter(Boolean); LAYOUTS.people.length = 0; LAYOUTS.people.push(...K);
    S.L.people = LAYOUTS.people.some((x) => x[0] === "fzwl") ? "fzwl" : "faces";
    /* when you point at a picture: Zoom only */
    PFX.splice(1); S.L.peFx = "zoom"; }
