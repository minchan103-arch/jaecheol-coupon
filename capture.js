const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setViewport({ width: 1280, height: 1280, deviceScaleFactor: 1 });

  const filePath = 'file:///' + path.resolve(__dirname, 'coupon.html').replace(/\\/g, '/');
  await page.goto(filePath, { waitUntil: 'networkidle0', timeout: 15000 });

  // Wait for fonts to load
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 1000));

  const element = await page.$('.coupon-wrap');
  await element.screenshot({
    path: path.resolve(__dirname, 'coupon_first_3000.png'),
    type: 'png',
    omitBackground: true
  });

  console.log('Saved: coupon_first_3000.png');
  await browser.close();
})();
