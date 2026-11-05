const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('http://localhost:8765/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: 'a[href*="claude.com/product/design"]{display:none!important}' });
  await p.evaluate(() => { for (const a of document.querySelectorAll('a[href*="claude.com/product/design"]')) { let el = a; for (let i=0;i<3 && el.parentElement && el.parentElement!==document.body;i++) el = el.parentElement; a.closest('div') && (a.closest('div').style.display='none'); } });
  await p.waitForTimeout(300);
  await p.screenshot({ path: process.argv[2] + '/og.jpg', type: 'jpeg', quality: 86 });
  await b.close();
})();
