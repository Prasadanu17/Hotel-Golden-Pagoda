import { test, expect } from '@playwright/test';

const sixDistricts = ['/explore/gangtok','/explore/mangan','/explore/namchi','/explore/gyalshing','/explore/pakyong','/explore/soreng'];

test('navigation and district links work on desktop and mobile', async ({ page }) => {
  await page.addInitScript(() => { window.open = (url) => { window.__openedUrl = url; }; });
  await page.goto('/');
  const burger = page.getByRole('button', {name:'Open menu'});
  if (await burger.isVisible()) {
    await burger.click();
    await expect(page.locator('body')).toHaveClass(/menu-open/);
    await page.locator('.drawer a[href="/explore"]').click();
  } else {
    await page.locator('.nav a[href="/explore"]').click();
  }
  await expect(page).toHaveURL(/\/explore$/);
  for (const route of sixDistricts) {
    await page.goto('/explore');
    await page.locator(`a[href="${route}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(route.replaceAll('/','\\/')));
    await expect(page.locator('main h1')).toBeVisible();
  }
});

test('booking link calls the configured engine without opening an external page', async ({ page }) => {
  await page.addInitScript(() => { window.open = (url) => { window.__openedUrl = url; }; });
  await page.goto('/');
  await page.locator('.hero-actions .btn-gold').click();
  await expect.poll(() => page.evaluate(() => window.__openedUrl || '')).toContain('live.ipms247.com/booking/book-rooms-hotelgoldenpagoda');
});

test('contact form rejects empty fields without sending an enquiry', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', {name:/Send Enquiry/i}).click();
  await expect(page.locator('.field.err').first()).toBeVisible();
  await expect(page).toHaveURL(/\/contact$/);
});

test('telephone and WhatsApp links use the configured destinations', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('a[href="tel:+919434012093"]').first()).toHaveAttribute('href','tel:+919434012093');
  await expect(page.locator('a[href^="https://wa.me/919434012093"]').first()).toBeVisible();
});

test('homepage hero slider changes the active photograph', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-slide.active img')).toHaveAttribute('alt', /Hotel Golden Pagoda/);
  await page.locator('.hero-dots button').nth(1).click();
  await expect(page.locator('.hero-slide.active img')).toHaveAttribute('alt', /King Large guest room/);
  await expect.poll(() => page.locator('.hero-slide.active img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
});

test('room carousel advances and lightbox controls remain available', async ({ page }) => {
  await page.goto('/rooms/king-large');
  const carousel=page.locator('.carousel').first();
  await expect(carousel.locator('.c-img')).toBeVisible();
  const first=await carousel.locator('.c-img').getAttribute('src');
  await carousel.getByRole('button',{name:'Next photo'}).click();
  await expect.poll(()=>carousel.locator('.c-img').getAttribute('src')).not.toBe(first);
  await carousel.getByRole('button',{name:'Open full photo and zoom'}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button',{name:'Close photo viewer'}).click();
});
test('dining feature slider responds to its controls', async ({ page }) => {
  await page.goto('/');
  const section=page.locator('.feature-band');
  await section.scrollIntoViewIfNeeded();
  const second=section.locator('.feature-dots button').nth(1);
  await second.click();
  await expect(second).toHaveAttribute('aria-pressed','true');
  await expect(section.locator('.feature-bg.active img')).toBeVisible();
  await expect.poll(()=>section.locator('.feature-bg.active img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
});
