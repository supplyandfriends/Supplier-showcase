  /* =================== People: the layouts kept for v1 ===================
     Casting and Editorial need large, high-quality portraits; the two maps need the team's relationships mapped out;
     Wall, framed gives way to Wall. What stays: */
  { const keep = ["faces", "mosaicc"]; /* the web keeps Faces and Mosaic centred only */ const K = keep.map((k) => LAYOUTS.people.find((x) => x[0] === k)).filter(Boolean); LAYOUTS.people.length = 0; LAYOUTS.people.push(...K);
    if (!keep.includes(S.L.people)) S.L.people = "faces";
    S.L.people = "faces";
    /* when you point at a picture: Zoom only */
    PFX.splice(1); S.L.peFx = "zoom"; }
