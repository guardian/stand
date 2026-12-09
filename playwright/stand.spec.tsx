/* eslint-disable @typescript-eslint/unbound-method -- playwright mount */
import { StandExample } from './stand.mock';
import playwrightComponentTestReact from './playwrightImport';

const { expect, test } = playwrightComponentTestReact;

test.describe('Stand', () => {
	test('provides normal typography variables without a typography attribute', async ({
		page,
	}) => {
		const root = page.locator('html');
		await root.evaluate((element) =>
			element.removeAttribute('data-stand-typography'),
		);
		const normalFontWidth = await root.evaluate((element) =>
			getComputedStyle(element)
				.getPropertyValue('--stand-semantic-typography-body-md-font-width')
				.trim(),
		);

		await root.evaluate((element) =>
			element.setAttribute('data-stand-typography', 'compact'),
		);
		const compactFontWidth = await root.evaluate((element) =>
			getComputedStyle(element)
				.getPropertyValue('--stand-semantic-typography-body-md-font-width')
				.trim(),
		);

		expect(normalFontWidth).not.toBe('');
		expect(compactFontWidth).not.toBe(normalFontWidth);
	});

	test('applies and updates the root theme, including for portals', async ({
		mount,
		page,
	}) => {
		const component = await mount(<StandExample />);
		const root = page.locator('html');

		await expect(root).toHaveAttribute('data-stand-theme', 'blue');
		await expect(root).toHaveAttribute('data-stand-mode', 'light');
		await expect(page.getByText('Theme: blue, mode: light')).toHaveCount(2);

		await component.update(<StandExample theme="teal" mode="dark" />);

		await expect(root).toHaveAttribute('data-stand-theme', 'teal');
		await expect(root).toHaveAttribute('data-stand-mode', 'dark');
		await expect(page.getByText('Theme: teal, mode: dark')).toHaveCount(2);

		await component.update(<StandExample />);
		await expect(root).toHaveAttribute('data-stand-theme', 'blue');
		await expect(root).toHaveAttribute('data-stand-mode', 'light');
		await expect(page.getByText('Theme: blue, mode: light')).toHaveCount(2);
	});

	test('follows the system color scheme when mode is omitted', async ({
		mount,
		page,
	}) => {
		await page.emulateMedia({ colorScheme: 'light' });
		await page.evaluate(() => {
			document.documentElement.removeAttribute('data-stand-mode');
		});
		const component = await mount(<StandExample />);

		const root = page.locator('html');
		await expect(root).not.toHaveAttribute('data-stand-mode');
		await expect(page.getByText('Theme: blue, mode: system')).toHaveCount(2);
		const lightBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);

		await page.emulateMedia({ colorScheme: 'dark' });
		const darkBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);

		expect(darkBackground).not.toBe(lightBackground);

		await component.update(<StandExample mode="light" />);
		await expect(root).toHaveAttribute('data-stand-mode', 'light');
		const explicitLightBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);
		expect(explicitLightBackground).toBe(lightBackground);

		await page.emulateMedia({ colorScheme: 'light' });
		await component.update(<StandExample mode="dark" />);
		await expect(root).toHaveAttribute('data-stand-mode', 'dark');
		const explicitDarkBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);
		expect(explicitDarkBackground).toBe(darkBackground);
	});

	test('rejects nested providers', async ({ mount, page }) => {
		await mount(<StandExample nested />);

		await expect(page.getByRole('alert')).toHaveText(
			'Stand must be used once at the root of your application.',
		);
	});

	test('prefers props, then initial root attributes, independently for each value', async ({
		mount,
		page,
	}) => {
		await page.evaluate(() => {
			document.documentElement.setAttribute('data-stand-theme', 'orange');
			document.documentElement.setAttribute('data-stand-mode', 'dark');
		});

		const component = await mount(<StandExample mode="light" />);
		const root = page.locator('html');
		await expect(root).toHaveAttribute('data-stand-theme', 'orange');
		await expect(root).toHaveAttribute('data-stand-mode', 'light');
		await expect(page.getByText('Theme: orange, mode: light')).toHaveCount(2);

		await component.update(<StandExample theme="teal" />);
		await expect(root).toHaveAttribute('data-stand-theme', 'teal');
		await expect(root).toHaveAttribute('data-stand-mode', 'dark');
		await expect(page.getByText('Theme: teal, mode: dark')).toHaveCount(2);

		await component.update(<StandExample />);
		await expect(root).toHaveAttribute('data-stand-theme', 'orange');
		await expect(root).toHaveAttribute('data-stand-mode', 'dark');
		await expect(page.getByText('Theme: orange, mode: dark')).toHaveCount(2);
	});

	test('warns about invalid root attributes and uses defaults', async ({
		mount,
		page,
	}) => {
		const warnings: string[] = [];
		page.on('console', (message) => {
			if (message.type() === 'warning') warnings.push(message.text());
		});
		await page.evaluate(() => {
			document.documentElement.setAttribute('data-stand-theme', 'invalid');
			document.documentElement.setAttribute('data-stand-mode', 'invalid');
		});

		await mount(<StandExample />);

		await expect(page.locator('html')).toHaveAttribute(
			'data-stand-theme',
			'blue',
		);
		await expect(page.locator('html')).not.toHaveAttribute('data-stand-mode');
		await expect(page.getByText('Theme: blue, mode: system')).toHaveCount(2);
		expect(warnings).toContain(
			'Invalid data-stand-theme value "invalid"; ignoring it.',
		);
		expect(warnings).toContain(
			'Invalid data-stand-mode value "invalid"; ignoring it.',
		);
	});
});
