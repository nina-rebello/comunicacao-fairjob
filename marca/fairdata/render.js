// Exporta o manual (seções .s de 1920x1080) em manual-fairdata.pdf e em img/pagina-N.png.
// Uso: node marca/fairdata/render.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('file://' + path.resolve(__dirname, 'manual-fairdata.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  const out = process.env.PNG_DIR;
  if (out) {
    fs.mkdirSync(out, { recursive: true });
    const slides = await page.$$('.s');
    for (let i = 0; i < slides.length; i++) await slides[i].screenshot({ path: path.join(out, `pagina-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await page.pdf({ path: path.join(__dirname, 'manual-fairdata.pdf'), width: '1920px', height: '1080px', printBackground: true });
  await browser.close();
})();
