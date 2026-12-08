import { test, expect } from '@playwright/test';
import { assertPlaybookPdfComplete, hasPdftotext } from './playbook-print-helpers';

test.describe('Benji go-home playbook (Find My Puppy Academy handoff)', () => {
	test('loads cover, shows key content, and navigates slides', async ({ page }) => {
		await page.goto('/benji-go-home-playbook/');

		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
		await expect(page.getByRole('heading', { level: 1, name: /Benji/ })).toBeVisible();

		const cover = page.locator('.cover-photo');
		await expect(cover).toBeVisible();
		const naturalWidth = await cover.evaluate((img: HTMLImageElement) => img.naturalWidth);
		expect(naturalWidth).toBeGreaterThan(0);

		await page.getByRole('button', { name: /Next slide/i }).click();
		await expect(page.getByRole('heading', { level: 2, name: /Who Benji is/i })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3, name: /Stay calm, patient, and soft/i })).toBeVisible();

		await page.getByRole('button', { name: 'Go to slide 3' }).click();
		const water = page.locator('[data-slide="3"]');
		await expect(water.getByRole('heading', { level: 3, name: /Control his water/i })).toBeVisible();
		await expect(water.getByText('Stop water by 8:00 PM.', { exact: true })).toBeVisible();

		await page.getByRole('button', { name: 'Go to slide 4' }).click();
		await expect(page.getByRole('heading', { level: 3, name: 'Break' })).toBeVisible();

		await page.getByRole('button', { name: 'Go to slide 6' }).click();
		await expect(page.getByRole('heading', { level: 3, name: 'Stay', exact: true })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3, name: 'Scht' })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3, name: 'Leave it' })).toBeVisible();
	});

	test('slide dots jump to closing section', async ({ page }) => {
		await page.goto('/benji-go-home-playbook/');
		await page.getByRole('button', { name: 'Go to slide 8' }).click();
		await expect(page.getByRole('heading', { level: 2, name: /not on your own/i })).toBeVisible();
		await expect(page.getByRole('heading', { level: 3, name: /homework plan/i })).toBeVisible();
	});

	test('no horizontal overflow on mobile viewport', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto('/benji-go-home-playbook/');
		const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
		const clientW = await page.evaluate(() => document.documentElement.clientWidth);
		expect(scrollW).toBeLessThanOrEqual(clientW + 1);
	});

	test('print PDF includes full handoff content', async ({ page }, testInfo) => {
		test.skip(testInfo.project.name !== 'chromium-desktop', 'PDF checks run on desktop Chromium only');
		test.skip(!hasPdftotext(), 'pdftotext is required for PDF completeness checks');

		await page.goto('/benji-go-home-playbook/');
		await assertPlaybookPdfComplete(page, 'benji', [
			'Stay calm, patient, and soft',
			'Stop water by 8:00 PM',
			'Break',
			'Scht',
			'Leave it',
			'Your homework plan',
		]);
	});
});
