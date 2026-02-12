import { test, expect } from '@playwright/test';

test('watch page loads and player is visible', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/');

  console.log('Home page loaded');

  // Wait for anime cards to load
  await page.waitForSelector('a[href^="/anime/"]');

  // Try to find a link that is visible and click it
  const animeLink = page.locator('a[href^="/anime/"]').first();
  await animeLink.waitFor({ state: 'visible' });
  await animeLink.click();

  console.log('Clicked anime, waiting for detail page...');

  // Wait for detail page
  await page.waitForSelector('h1', { timeout: 15000 });
  console.log('Detail page loaded:', page.url());

  // Wait for watch button
  await page.waitForSelector('a[href^="/watch/"]', { timeout: 15000 });
  const watchLink = page.locator('a[href^="/watch/"]').first();
  await watchLink.click();

  console.log('Waiting for watch page to load...');

  // Wait for video player
  console.log('Waiting for Artplayer...');
  await page.waitForSelector('.artplayer-app', { timeout: 30000 });

  console.log('Artplayer verified');
});
