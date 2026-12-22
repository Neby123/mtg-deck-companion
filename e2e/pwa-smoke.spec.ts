import { expect, test } from '@playwright/test';

test('mobile PWA end-to-end: deck library, tabs, edit persistence, simulator, and game log', async ({ page }) => {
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

  // Open Kaalia and check live ban alert
  await page.getByRole('button', { name: /Kaalia/i }).click();
  await expect(page.getByText('Live Scryfall Banned:')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Mana Crypt' }).first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-kaalia.png', fullPage: false });

  // Edit piloting note and verify reload persistence in IndexedDB
  const noteBox = page.getByPlaceholder(/Jot down matchups/i);
  await noteBox.fill('Play Kaalia with haste or protection ready.');
  await page.waitForTimeout(300);

  // Switch to Hands simulator and deal a new hand
  await page.getByRole('button', { name: 'Hands' }).click();
  await expect(page.getByText('Opening Hand Simulator')).toBeVisible();
  await page.getByRole('button', { name: 'Mulligan' }).click();
  await expect(page.getByText('Hand #2')).toBeVisible();

  // Switch to Mechanics, Tutors, Insights, Cards
  await page.getByRole('button', { name: 'Mechanics' }).click();
  await expect(page.getByText('Core Mechanics & Rules Reminders')).toBeVisible();

  await page.getByRole('button', { name: 'Tutors' }).click();
  await expect(page.getByText('Tutor & Search Cheat Sheet')).toBeVisible();

  await page.getByRole('button', { name: 'Insights' }).click();
  await expect(page.getByText('Draw Odds Calculator (Hypergeometric)')).toBeVisible();

  await page.getByRole('button', { name: 'Cards' }).click();
  await expect(page.getByPlaceholder(/Search cards/i)).toBeVisible();

  // Switch to Tracker, log a game, reload and confirm persistence
  await page.getByRole('button', { name: 'Tracker' }).click();
  await page.getByRole('button', { name: 'Save Game Log' }).click();
  await expect(page.getByText('Match History (1)')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /Kaalia/i }).click();
  await expect(page.getByPlaceholder(/Jot down matchups/i)).toHaveValue(
    'Play Kaalia with haste or protection ready.',
  );
  await page.getByRole('button', { name: 'Tracker' }).click();
  await expect(page.getByText('Match History (1)')).toBeVisible();

  // Clean up test log
  await page.getByRole('button', { name: 'Delete game log' }).click();
  await expect(page.getByText('Match History (0)')).toBeVisible();

  // Open Backup dialog and check persistence UI
  await page.getByRole('button', { name: /Backup/i }).click();
  await expect(page.getByRole('heading', { name: 'Backup & Sync' })).toBeVisible();
  await expect(page.getByText('Download backup JSON')).toBeVisible();
  await page.getByRole('button', { name: 'Close backup dialog' }).click();

  // Navigate back to library and verify Kykar rewritten guide + tutors
  await page.getByRole('button', { name: /Back to/i }).click();
  await page.getByRole('button', { name: /Kykar/i }).click();
  await expect(page.getByText(/Polymorph lottery deck/i).first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-kykar-overview.png', fullPage: false });
  await page.getByRole('button', { name: 'Tutors' }).click();
  await expect(page.getByRole('button', { name: 'Mystical Tutor' }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Gamble' }).first()).toBeVisible();
  await page.screenshot({ path: 'test-results/mobile-kykar-tutors.png', fullPage: false });

  // Verify inline mana pips render (no raw {1}{U}{B}{R} text in Marchesa)
  await page.getByRole('button', { name: /Back to/i }).click();
  await page.getByRole('button', { name: /Marchesa/i }).click();
  await expect(page.getByText('{1}{U}{B}{R}')).toHaveCount(0);
  await page.getByText('Early (turns 1 to 3)').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/mobile-marchesa-pips.png', fullPage: false });

  expect(consoleErrors).toEqual([]);
});
