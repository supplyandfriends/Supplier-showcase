  /* People: the same slow drift behind the faces — a fine weave and soft light in the corners */
  { const pp = P.people; P.people = (r) => { const pg = pp(r); if (pg && pg.insertAdjacentHTML) { pg.classList.add("has-drift"); pg.insertAdjacentHTML("afterbegin", l2Drift("warm") .replace('class="drift', 'class="drift drift-fx')); } return pg; }; }
