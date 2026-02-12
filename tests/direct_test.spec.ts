import { test, expect } from '@playwright/test';

test('direct navigation to detail and watch page', async ({ page }) => {
  test.setTimeout(60000);

  const animeId = '182587';
  console.log(`Navigating to detail page for anime ${animeId}...`);
  await page.goto(`/anime/${animeId}`);

  await page.waitForSelector('h1', { timeout: 15000 });
  console.log('Detail page loaded');

  console.log('Clicking WATCH EPISODE 1 button...');
  const watchButton = page.locator('a[href^="/watch/"]').first();
  await watchButton.click();

  await page.waitForURL(/\/watch\/\d+/);
  console.log('Watch page loaded:', page.url());

  console.log('Waiting for Artplayer...');
  await page.waitForSelector('.artplayer-app', { timeout: 30000 });

  // Wait a bit for the player to initialize and maybe load some video
  await page.waitForTimeout(5000);

  console.log('Watch page verified');
});
