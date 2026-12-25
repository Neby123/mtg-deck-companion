import { expect, test } from '@playwright/test';

test('mobile PWA end-to-end: library, card finder, card guide, mechanics links, live state persistence, and inline pips', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Spellbook Pilot' })).toBeVisible();
  await expect(page.getByText(/9 paper decks/i)).toBeVisible();

  // Confirm MTGA decks excluded & print-list badge shown
  await expect(page.getByText('AclazotzControl')).toHaveCount(0);
  await expect(page.getByText('Print list', { exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-library.png', fullPage: false });

  // Open global Card Finder, search Sol Ring, filter spares, and jump straight to a deck
  await page.getByRole('button', { name: /Card Finder/i }).click();
  const finderSearch = page.getByLabel('Search collection cards');
  await expect(finderSearch).toBeVisible();
  await finderSearch.fill('Sol Ring');
  await expect(page.getByRole('button', { name: 'Sol Ring', exact: true })).toBeVisible();
  await expect(page.getByText(/\d+ owned/).first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-card-finder.png', fullPage: false });
  await finderSearch.fill('');
  await page.getByRole('button', { name: /^Spares \(/i }).click();
  await expect(page.getByText(/\d+ spare/).first()).toBeVisible();
  await page.getByRole('button', { name: /^Decks \(9\)/i }).click();

  // Verify sort dropdown works
  await page.getByLabel('Sort decks').selectOption('rating');
  await page.getByLabel('Sort decks').selectOption('name');

  // Open Kaalia, verify Commander spotlight & live ban alert, and verify Pending Print-List Buffs UI is removed
  await page.getByRole('button', { name: /Kaalia/i }).click();
  await expect(page.getByText('Commander', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Live Scryfall Banned:')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Mana Crypt' }).first()).toBeVisible();
  await expect(page.getByText(/Pending Print-List Buffs/i)).toHaveCount(0);
  await expect(page.getByText(/Preview upgraded list/i)).toHaveCount(0);
  await page.screenshot({ path: 'test-results/mobile-kaalia-overview.png', fullPage: false });

  // Edit piloting note and verify reload persistence in IndexedDB
  const noteBox = page.getByPlaceholder(/Jot down matchups/i);
  await noteBox.fill('Play Kaalia with haste or protection ready.');
  await page.waitForTimeout(300);

  // Switch to Card Guide tab, verify Special & Utility Lands and card modal Role callout
  await page.getByRole('tab', { name: 'Card Guide' }).click();
  await expect(page.getByText('Mana Base & Land Plan')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Special & Utility Lands' })).toBeVisible();
  await expect(page.getByText('When & how to play:').first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-card-guide.png', fullPage: false });
  await page.getByRole('button', { name: /^Special Lands \(/i }).click();
  await page.getByLabel('Search card guide').fill('Command Beacon');
  await expect(page.getByRole('button', { name: 'Command Beacon', exact: true })).toBeVisible();
  await page.getByLabel('Search card guide').fill('');
  await page.getByRole('button', { name: /^All \(/i }).click();
  await page.getByRole('button', { name: /Kaalia of the Vast/i }).first().click();
  await expect(page.getByRole('dialog').getByText(/Role in Kaalia/i)).toBeVisible();
  await page.getByRole('button', { name: 'Close card dialog' }).click();

  // Switch to Hands simulator, deal/mulligan, and step through a draw
  await page.getByRole('tab', { name: 'Hands' }).click();
  await expect(page.getByText('Opening Hand Simulator')).toBeVisible();
  await page.getByRole('button', { name: 'Mulligan' }).click();
  await expect(page.getByText(/hand #2/i)).toBeVisible();
  await page.getByRole('button', { name: /Draw next card/i }).click();
  await expect(page.getByText('T1', { exact: true })).toBeVisible();

  // Switch to Mechanics tab and verify inline definitions + MTG Wiki explainer links
  await page.getByRole('tab', { name: 'Mechanics' }).click();
  await expect(page.getByText('Core Mechanics & Rules Reminders')).toBeVisible();
  const wikiLinks = page.locator('a[href^="https://mtg.wiki/page/"]');
  await expect(wikiLinks.first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-mechanics-links.png', fullPage: false });

  await page.getByRole('tab', { name: 'Tutors' }).click();
  await expect(page.getByText('Tutor & Search Cheat Sheet')).toBeVisible();

  await page.getByRole('tab', { name: 'Insights' }).click();
  await expect(page.getByText('Draw Odds Calculator (Hypergeometric)')).toBeVisible();

  // Click a role pill in Insights to jump directly into Cards pre-filtered
  await page.getByRole('button', { name: /^Ramp\s+\d+/i }).click();
  const cardsSearch = page.getByPlaceholder(/Search name, type, or rules text/i);
  await expect(cardsSearch).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-cards-grouped.png', fullPage: false });

  // Search by oracle text ("treasure") and open a card modal to confirm inline tap/mana pips
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await cardsSearch.fill('treasure');
  await expect(page.getByText('Ancient Copper Dragon').first()).toBeVisible();
  await page.getByRole('button', { name: /Ancient Copper Dragon/i }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').getByText('{T}')).toHaveCount(0);
  await page.getByRole('button', { name: 'Close card dialog' }).click();
  await cardsSearch.fill('');

  // Switch to Tracker, adjust life, navigate away to Cards and back to verify live state persists
  await page.getByRole('tab', { name: 'Tracker' }).click();
  await page.getByRole('button', { name: '-5' }).click();
  await expect(page.getByText('35', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Increase commander casts' }).click();
  await expect(page.getByText('(+2 tax)')).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-tracker-live.png', fullPage: false });

  await page.getByRole('tab', { name: 'Cards' }).click();
  await page.getByRole('tab', { name: 'Tracker' }).click();
  await expect(page.getByText('35', { exact: true })).toBeVisible();
  await expect(page.getByText('(+2 tax)')).toBeVisible();

  // Log a game, reload and confirm persistence
  await page.getByRole('button', { name: 'Save Game Log' }).click();
  await expect(page.getByText('Match History (1)')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /Kaalia/i }).click();
  await expect(page.getByPlaceholder(/Jot down matchups/i)).toHaveValue(
    'Play Kaalia with haste or protection ready.',
  );
  await page.getByRole('tab', { name: 'Tracker' }).click();
  await expect(page.getByText('Match History (1)')).toBeVisible();
  await expect(page.getByText('35', { exact: true })).toBeVisible();

  // Clean up test log and live game state
  await page.getByRole('button', { name: 'Delete game log' }).click();
  await expect(page.getByText('Match History (0)')).toBeVisible();
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText('40', { exact: true })).toBeVisible();

  // Open Backup dialog and check persistence UI
  await page.getByRole('button', { name: /Backup/i }).click();
  await expect(page.getByRole('heading', { name: 'Backup & Sync' })).toBeVisible();
  await expect(page.getByText('Download backup JSON')).toBeVisible();
  await page.getByRole('button', { name: 'Close backup dialog' }).click();

  // Navigate back to library and verify Kykar spotlight + tutors + rewritten guide
  await page.getByRole('button', { name: /Back to/i }).click();
  await page.getByRole('button', { name: /Kykar/i }).click();
  await expect(page.getByText(/Polymorph lottery deck/i).first()).toBeVisible();
  await expect(page.getByText('36 lands', { exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Tutors' }).click();
  await expect(page.getByRole('button', { name: 'Mystical Tutor' }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gamble' }).first()).toBeVisible();

  // Verify inline mana pips render (no raw {1}{U}{B}{R} text in Marchesa)
  await page.getByRole('button', { name: /Back to/i }).click();
  await page.getByRole('button', { name: /Marchesa/i }).click();
  await expect(page.getByText('{1}{U}{B}{R}')).toHaveCount(0);

  // Confirm zero console errors and test CardModal tap-icon rendering via Sol Ring
  await page.getByRole('tab', { name: 'Cards' }).click();
  await page.getByPlaceholder(/Search name, type, or rules text/i).fill('Sol Ring');
  await page.getByRole('button', { name: /Sol Ring/i }).first().click();
  await expect(page.getByRole('dialog').getByLabel('Tap')).toBeVisible();
  await page.getByRole('button', { name: 'Close card dialog' }).click();

  expect(consoleErrors).toEqual([]);
});
