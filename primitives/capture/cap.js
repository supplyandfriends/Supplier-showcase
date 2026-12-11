const { chromium } = require('playwright'); const fs = require('fs');
const OUT = process.argv[2];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/index.html#/home'); await p.waitForTimeout(2500);
  const L = await p.evaluate(() => { const d = __dbg, n = (a) => a.map(x => [x[0], x[1], x[2]]);
    const sec = d.inSec('production'); 
    return { mh: n(d.MHL), vw: n(d.VWL), people: n(d.LAYOUTS.people), prodList: n(d.LAYOUTS.prodList), pdp: n(d.LAYOUTS.pdp),
      hv: Object.fromEntries(d.HVS.map(([k, t]) => [k, { t, L: d.HVL[k].map(x => [x[0], x[1]]) }])),
      sx: Object.fromEntries(d.SXS.map(([k, t]) => [k, { t, L: d.SXL[k].map(x => [x[0], x[1]]) }])),
      sxv: n(d.SXV), sxc: n(d.SXC), sxt: n(d.SXV_T),
      hub: { men: n(d.hubList('men')), categories: n(d.hubList('categories')), collections: n(d.hubList('collections')) },
      topic: (sec[0] || {}).id }; });
  fs.writeFileSync(OUT + '/lists.json', JSON.stringify(L, null, 1));
  const shots = [];
  const set = async (o, h) => { await p.evaluate(({ o, h }) => { const S = __dbg.S; for (const k in o) S.L[k] = o[k]; document.querySelector('.sheet') && (window.closeSheet ? 0 : 0);
      if (location.hash !== h) location.hash = h; else __dbg.route(); }, { o, h }); await p.waitForTimeout(2200); await p.keyboard.press('Escape'); };
  const snap = async (id, grp, name, desc, sel) => { if (sel) { await p.evaluate((s) => { const e = document.querySelector(s); if (e) { const pg = document.querySelector('#main .page'); pg.scrollTop = e.offsetTop; } }, sel); await p.waitForTimeout(1600); }
    await p.screenshot({ path: `${OUT}/${id}.jpg`, type: 'jpeg', quality: 80 }); shots.push({ id, grp, name, desc }); };
  for (const [k, nm, d] of L.mh) { await set({ mh: k }, '#/home'); await snap('mh-' + k, 'home', nm, d); }
  for (const [k, nm, d] of L.vw) { await set({ vw: k }, '#/explore'); await snap('vw-' + k, 'explore', nm, d); }
  for (const [k, nm, d] of L.people) { await set({ people: k }, '#/people'); await snap('pe-' + k, 'people', nm, d); }
  const hk = Object.keys(L.hv);
  for (let si = 0; si < hk.length; si++) { const k = hk[si]; for (let i = 0; i < L.hv[k].L.length; i++) { const [nm, d] = L.hv[k].L[i];
      await set({ hv3: { [k]: i + 1 } }, '#/collection'); await snap(`hv-${k}-${i + 1}`, 'prodhome:' + k, nm, d, si ? `.hv-sec:nth-of-type(${si + 1})` : null); } }
  for (const [h, vk] of [['men', 'hub'], ['categories', 'hubk'], ['collections', 'hubc']]) for (const [k, nm, d] of L.hub[h]) {
    await set({ [vk]: k, hubg: 1 }, '#/hub/' + h); await snap(`hub-${h}-${k}`, 'hub:' + h, nm, d); }
  for (const [k, nm, d] of L.prodList) { await set({ prodList: k }, '#/set/all'); await snap('pl-' + k.replace('/', '_'), 'listing', nm, d); }
  for (const [k, nm, d] of L.pdp) { await set({ pdp: k }, '#/set/all'); await p.evaluate(() => { location.hash = '#/product/p001/all'; }); await p.waitForTimeout(2200); await snap('pdp-' + k, 'pdp', nm, d); await p.keyboard.press('Escape'); }
  const sk = Object.keys(L.sx);
  for (const sec of ['production']) for (let si = 0; si < sk.length; si++) { const k = sk[si]; for (let i = 0; i < L.sx[k].L.length; i++) { const [nm, d] = L.sx[k].L[i];
      await set({ sx3: { production: { hero: 1, topics: 1, films: 1, [k]: i + 1 } } }, '#/production'); await snap(`sx-${k}-${i + 1}`, 'sechome:' + k, nm, d, si ? '#sx-' + k : null); } }
  for (const [k, nm, d] of L.sxv) { await set({ sxp: { all: k } }, '#/production/all'); await snap('sxa-' + k, 'secall', nm, d); }
  for (const [k, nm, d] of L.sxc) { await set({ sxp: { topics: k } }, '#/production/topics'); await snap('sxc-' + k, 'sectopics', nm, d); }
  for (const [k, nm, d] of L.sxt) { await set({ sxp: { topic: k } }, '#/production/' + L.topic); await snap('sxt-' + k, 'sectopic', nm, d); }
  fs.writeFileSync(OUT + '/shots.json', JSON.stringify(shots, null, 1)); console.log('n', shots.length, 'ERR', JSON.stringify(errs.slice(0, 5)));
  await b.close(); })();
