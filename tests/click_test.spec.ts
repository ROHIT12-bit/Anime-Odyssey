import { test, expect } from '@playwright/test';

test('verify anime cards are clickable', async ({ page }) => {
  await page.goto('/');

  // Wait for some trending anime to load
  await page.waitForSelector('h2:has-text("Trending Now")');

  const animeCards = page.locator('a[href^="/anime/"]');
  const count = await animeCards.count();
  console.log(`Found ${count} anime cards`);

  expect(count).toBeGreaterThan(0);

  const firstCard = animeCards.first();
  const href = await firstCard.getAttribute('href');
  console.log(`First card href: ${href}`);

  // Try to click the first card
  await firstCard.click();

  // Verify we navigated
  await expect(page).toHaveURL(new RegExp(href || ''));
  console.log('Successfully navigated to anime detail page');
});
