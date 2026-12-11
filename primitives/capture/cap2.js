const { chromium } = require('playwright'); const fs = require('fs'); const OUT = process.argv[2];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/index.html#/collection'); await p.waitForTimeout(2500);
  const L = JSON.parse(fs.readFileSync(OUT + '/lists.json')); const hk = Object.keys(L.hv);
  console.log(await p.$$eval('.hv-sec', s => s.map(x => x.dataset.sec + ':' + x.offsetHeight)));
  for (let si = 0; si < hk.length; si++) { const k = hk[si]; for (let i = 0; i < L.hv[k].L.length; i++) {
      await p.evaluate(({ k, n }) => { __dbg.S.L.hv3 = { [k]: n }; __dbg.route(); }, { k, n: i + 1 }); await p.waitForTimeout(1800); await p.keyboard.press('Escape');
      if (si) await p.evaluate((si) => {  const e = document.querySelector('#l1-' + ['hero','gen','cats','cols'][si]); e && e.scrollIntoView({ block: 'start' }); }, si);
      await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/hv-${k}-${i + 1}.jpg`, type: 'jpeg', quality: 80 }); } }
  console.log('ERR', JSON.stringify(errs)); await b.close(); })();
