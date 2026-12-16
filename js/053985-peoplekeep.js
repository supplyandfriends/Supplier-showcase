  /* =================== People: the layouts kept for v1 ===================
     Casting and Editorial need large, high-quality portraits; the two maps need the team's relationships mapped out;
     Wall, framed gives way to Wall. What stays: */
  { const keep = ["faces", "mosaic", "mosaicc", "fzwl", "fztm", "sheet"]; const K = keep.map((k) => LAYOUTS.people.find((x) => x[0] === k)).filter(Boolean); LAYOUTS.people.length = 0; LAYOUTS.people.push(...K);
    if (!keep.includes(S.L.people)) S.L.people = "faces";
    /* the web opens People on the Wall */
    S.L.people = "fzwl"; }
