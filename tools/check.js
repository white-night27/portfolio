const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [name, vp] of [['desktop', {width: 1440, height: 900}], ['mobile', {width: 390, height: 844}]]) {
    const p = await b.newPage({ viewport: vp });
    const errs = [], fails = [], ext = [];
    p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text().slice(0, 200)); });
    p.on('pageerror', e => errs.push('pageerror: ' + e.message));
    p.on('requestfailed', r => fails.push(r.url() + ' ' + (r.failure() && r.failure().errorText)));
    p.on('response', r => { if (r.status() >= 400) fails.push(r.status() + ' ' + r.url()); });
    p.on('request', r => { if (!r.url().startsWith('http://localhost')) ext.push(r.url().slice(0, 120)); });
    await p.goto('http://localhost:8765/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(2500);
    const info = await p.evaluate(() => ({ title: document.title, h1: (document.querySelector('h1')||{}).textContent, imgs: document.images.length, broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src).slice(0,5), videos: [...document.querySelectorAll('video')].map(v => v.currentSrc || v.src).slice(0, 10), bodyH: document.body.scrollHeight, overflowX: document.documentElement.scrollWidth > window.innerWidth }));
    await p.screenshot({ path: `${process.argv[2]}/shot-${name}.png` });
    // scroll through the page to trigger lazy content
    for (let y = 0; y < info.bodyH; y += vp.height) { await p.evaluate(yy => window.scrollTo(0, yy), y); await p.waitForTimeout(250); }
    await p.waitForTimeout(1000);
    const after = await p.evaluate(() => ({ broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src).slice(0,5), imgs: document.images.length, videos: [...document.querySelectorAll('video')].map(v => (v.currentSrc || v.src).split('/').pop()) }));
    console.log(JSON.stringify({ name, info, after, errs: errs.slice(0, 15), fails: fails.slice(0, 15), ext: [...new Set(ext)].slice(0, 10) }, null, 1));
    await p.close();
  }
  await b.close();
})();
