const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const reqs = [];
  p.on('request', r => { if (/\.mp4|\.jpg/.test(r.url())) reqs.push(r.url().split('/').pop()); });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/#case-motion', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2000);
  await p.screenshot({ path: process.argv[2] + '/shot-motion.png' });
  const vids = await p.evaluate(() => [...document.querySelectorAll('video')].map(v => ({ src: (v.currentSrc || v.src).split('/').pop(), poster: (v.poster || '').split('/').pop() })));
  // try clicking the first reel play control
  const btn = await p.$('button:has-text("целиком"), [aria-label*="целиком"], button:has-text("Смотреть")');
  let clicked = null;
  if (btn) { clicked = (await btn.textContent()) || (await btn.getAttribute('aria-label')); await btn.click(); await p.waitForTimeout(1500); }
  const vids2 = await p.evaluate(() => [...document.querySelectorAll('video')].map(v => (v.currentSrc || v.src).split('/').pop()));
  await p.screenshot({ path: process.argv[2] + '/shot-motion-play.png' });
  console.log(JSON.stringify({ title: await p.title(), vids, clicked, vids2, reqs: [...new Set(reqs)], errs }, null, 1));
  await b.close();
})();
