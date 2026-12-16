import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const districts = [
  ['gangtok', 24], ['mangan', 27], ['namchi', 30],
  ['gyalshing', 22], ['pakyong', 18], ['soreng', 15],
];
const routes = ['/', '/about', '/rooms', '/explore', '/contact', '/live-conditions', ...districts.map(([slug]) => `/explore/${slug}`), '/rooms/king-large', '/rooms/king', '/rooms/queen', '/rooms/standard'];
const errors = [];

for (const route of routes) {
  test(`image rendering ${route}`, async ({ page, baseURL }) => {
    const failedRequests = [];
    const consoleErrors = [];
    page.on('requestfailed', req => { if (/\.(png|jpe?g|webp|avif|svg)(\?|$)/i.test(req.url())) failedRequests.push(`${req.url()} ${req.failure()?.errorText}`); });
    page.on('response', res => { if (res.status() >= 400 && /\.(png|jpe?g|webp|avif|svg)(\?|$)/i.test(res.url())) failedRequests.push(`${res.status()} ${res.url()}`); });
    page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
    const client = await page.context().newCDPSession(page);
    await client.send('Network.enable');
    await client.send('Network.setCacheDisabled', { cacheDisabled: true });
    await page.goto(`${baseURL}${route}`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      const step = Math.max(400, Math.floor(innerHeight * 0.8));
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise(resolve => setTimeout(resolve, 80));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(1000);
    await page.waitForFunction(() => [...document.images].filter(img => img.getClientRects().length).every(img => img.complete), { timeout: 12000 }).catch(()=>{});
    const imageResults = await page.locator('img').evaluateAll(imgs => imgs.map(img => ({src: img.getAttribute('src'), currentSrc: img.currentSrc, complete: img.complete, naturalWidth: img.naturalWidth, visible: !!(img.getClientRects().length && getComputedStyle(img).visibility !== 'hidden' && Number(getComputedStyle(img).opacity) > 0), alt: img.alt})));
    const failedImages = imageResults.filter(x => !x.complete || !x.naturalWidth || !x.currentSrc);
    const hiddenImages = imageResults.filter(x => x.naturalWidth && !x.visible && x.alt);
    if (failedImages.length) errors.push({route, failedImages});
    if (failedRequests.length) errors.push({route, failedRequests});
    if (consoleErrors.length) errors.push({route, consoleErrors});
    if (route.startsWith('/explore/') && route !== '/explore') {
      const slug = route.split('/').at(-1);
      if (test.info().project.name === 'desktop') {
        await page.locator('.places').scrollIntoViewIfNeeded();
        await page.screenshot({path: `reports/screenshots/${slug}.png`, fullPage: false});
      }
      const cards = await page.locator('.place img').count();
      console.log(`${slug}: ${cards} attraction cards, ${imageResults.length} images; failed=${failedImages.length}; hidden=${hiddenImages.length}`);
      const expected = districts.find(([name]) => name === slug)?.[1];
      if (expected !== undefined && cards !== expected) errors.push({route, expectedCards:expected, renderedCards:cards});
    }
    if (route === '/') {
      const cardLinks = page.locator('.dest');
      await expect(cardLinks).toHaveCount(6);
      const expectedLinks = ['/explore/gangtok','/explore/mangan','/explore/namchi','/explore/gyalshing','/explore/pakyong','/explore/soreng'];
      for (let i = 0; i < 6; i++) {
        await expect(cardLinks.nth(i)).toHaveAttribute('href', expectedLinks[i]);
        await expect.poll(() => cardLinks.nth(i).locator('img').evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
      }
      if (test.info().project.name === 'desktop') {
        await page.locator('.dest-grid').scrollIntoViewIfNeeded();
        await page.screenshot({path: 'reports/screenshots/home-districts.png', fullPage: true});
      }
    }
    if (route.startsWith('/explore/')) {
      const filter = page.locator('.chips button').nth(1);
      if (await filter.count()) {
        await filter.click();
        await expect(page.locator('.place').first()).toBeVisible();
        const filteredImages = page.locator('.place img');
        for (let i = 0; i < await filteredImages.count(); i++) {
          await expect.poll(() => filteredImages.nth(i).evaluate(img => img.naturalWidth), {timeout:8000}).toBeGreaterThan(0);
        }
      }
    }
    fs.mkdirSync(`reports/browser-image-audit/${test.info().project.name}`, {recursive:true});
    fs.writeFileSync(`reports/browser-image-audit/${test.info().project.name}/${route.replaceAll('/','_')||'home'}.json`, JSON.stringify({route,images:imageResults,failedRequests,consoleErrors,hiddenImages},null,2));
  });
}

test('Soreng images load on a cache-disabled slow mobile connection', async ({ page, baseURL }) => {
  test.skip(test.info().project.name !== 'mobile', 'Slow network is exercised once at mobile size');
  const client = await page.context().newCDPSession(page);
  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: true });
  await client.send('Network.emulateNetworkConditions', { offline: false, latency: 250, downloadThroughput: 750 * 1024 / 8, uploadThroughput: 100 * 1024 / 8, connectionType: 'cellular3g' });
  await page.setViewportSize({width:375,height:812});
  await page.goto(`${baseURL}/explore/soreng`, {waitUntil:'domcontentloaded'});
  for (let i = 0; i < 3; i++) {
    const image = page.locator('.place img').nth(i);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => img.naturalWidth), {timeout:20000}).toBeGreaterThan(0);
    await image.evaluate(img => img.decode());
  }
  const firstResults = await page.locator('.place img').evaluateAll(imgs => imgs.slice(0,3).map(img=>({src:img.currentSrc,loaded:img.complete&&img.naturalWidth>0})));
  expect(firstResults.every(x=>x.loaded)).toBeTruthy();
  await page.screenshot({path:'reports/screenshots/soreng-slow-mobile.png'});
});

test.afterAll(() => {
  fs.writeFileSync('reports/browser-image-audit-errors.json', JSON.stringify(errors,null,2));
  if (errors.length) throw new Error(`${errors.length} image-rendering audit errors; see reports/browser-image-audit-errors.json`);
});
