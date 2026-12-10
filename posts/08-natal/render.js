// Exporta o post de Natal em slide-1.png (1080x1350).
// Uso: node posts/08-natal/render.js
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.goto('file://' + path.resolve(__dirname, 'post.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0) || document.querySelectorAll('image').length === 5);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(__dirname, 'slide-1.png') });
  await browser.close();
  console.log('slide-1.png gerado');
})();
