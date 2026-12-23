/* eslint-disable @typescript-eslint/unbound-method -- playwright mount */
import { StandExample } from './standProvider.mock';
import playwrightComponentTestReact from './playwrightImport';
import { themes } from '../src/terrazzo/themes';

const { expect, test } = playwrightComponentTestReact;

test.describe('StandProvider', () => {
	test('recomputes tokens for nested CSS theme scopes', async ({ page }) => {
		await page.evaluate(() => {
			document.body.insertAdjacentHTML('beforeend', `
			<div id="outer" data-stand-local-scope data-stand-theme="teal"
				data-stand-mode="light" data-stand-typography="compact">
				<div id="inner" data-stand-local-scope data-stand-theme="magenta"
					data-stand-mode="dark" data-stand-typography="normal">
					<div id="system" data-stand-local-scope data-stand-theme="blue"
						data-stand-mode="system" data-stand-typography="compact"></div>
				</div>
			</div>
		`);
		});

		const snapshot = (selector: string) =>
			page.locator(selector).evaluate((element) => {
				const style = getComputedStyle(element);
				return [
					'--stand-semantic-colors-fill-accent-strong',
					'--stand-semantic-colors-bg-base',
					'--stand-semantic-typography-body-md-font-width',
					'--stand-component-button-primary-shared-background-color',
					'--stand-component-button-primary-md-typography-font-width',
				].map((property) => style.getPropertyValue(property).trim());
			});
		const setRoot = (theme: string, mode: string, typography: string) =>
			page.locator('html').evaluate(
				(root, attributes) => {
					root.setAttribute('data-stand-theme', attributes.theme);
					if (attributes.mode === 'system') {
						root.removeAttribute('data-stand-mode');
					} else {
						root.setAttribute('data-stand-mode', attributes.mode);
					}
					root.setAttribute('data-stand-typography', attributes.typography);
				},
				{ theme, mode, typography },
			);

		let lightSystem: string[] | undefined;
		for (const scheme of ['light', 'dark'] as const) {
			await page.emulateMedia({ colorScheme: scheme });
			await setRoot('teal', 'light', 'compact');
			const light = await snapshot('html');
			await setRoot('magenta', 'dark', 'normal');
			const dark = await snapshot('html');
			await setRoot('blue', 'system', 'compact');
			const system = await snapshot('html');
			expect(light.every(Boolean)).toBe(true);
			expect(dark.every(Boolean)).toBe(true);
			expect(system.every(Boolean)).toBe(true);
			expect(light[0]).not.toBe(dark[0]);
			expect(light[2]).not.toBe(dark[2]);
			if (scheme === 'light') {
				lightSystem = system;
			} else {
				expect(system[1]).not.toBe(lightSystem?.[1]);
			}

			await setRoot('orange', 'dark', 'normal');
			const root = await snapshot('html');
			expect(await snapshot('#outer')).toEqual(light);
			expect(await snapshot('#inner')).toEqual(dark);
			expect(await snapshot('#system')).toEqual(system);
			expect(await snapshot('html')).toEqual(root);

			await page.locator('#inner').evaluate((element) => {
				element.setAttribute('data-stand-theme', 'teal');
				element.setAttribute('data-stand-mode', 'light');
				element.setAttribute('data-stand-typography', 'compact');
			});
			expect(await snapshot('#inner')).toEqual(light);
			expect(await snapshot('#system')).toEqual(system);
			await page.locator('#inner').evaluate((element) => {
				element.setAttribute('data-stand-theme', 'magenta');
				element.setAttribute('data-stand-mode', 'dark');
				element.setAttribute('data-stand-typography', 'normal');
			});
		}
	});

	test('defaults CSS-only accents to blue and preserves explicit themes', async ({
		page,
	}) => {
		await page.emulateMedia({ colorScheme: 'light' });
		const root = page.locator('html');
		const colors = () =>
			page.evaluate(() => {
				const rootStyle = getComputedStyle(document.documentElement);
				const button = document.createElement('button');
				button.style.backgroundColor =
					'var(--stand-component-button-primary-shared-background-color)';
				document.body.appendChild(button);
				const background = getComputedStyle(button).backgroundColor;
				button.remove();
				return {
					accent: rootStyle
						.getPropertyValue('--stand-semantic-colors-fill-accent-strong')
						.trim(),
					background,
				};
			});

		for (const mode of ['light', 'dark'] as const) {
			await root.evaluate((element, value) => {
				element.setAttribute('data-stand-mode', value);
				element.removeAttribute('data-stand-theme');
			}, mode);
			const defaultColors = await colors();
			expect(defaultColors.accent).not.toBe('');
			expect(defaultColors.background).not.toBe('rgba(0, 0, 0, 0)');

			await root.evaluate((element) =>
				element.setAttribute('data-stand-theme', 'blue'),
			);
			expect(await colors()).toEqual(defaultColors);

			for (const theme of themes) {
				const palette = theme.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
				const result = await root.evaluate(
					(element, { theme, mode, palette }) => {
						element.setAttribute('data-stand-theme', theme);
						const style = getComputedStyle(element);
						return {
							actual: style.getPropertyValue(`--stand-theme-${mode}-color-500`).trim(),
							expected: style
								.getPropertyValue(`--stand-base-${mode}-colors-${palette}-500`)
								.trim(),
						};
					},
					{ theme, mode, palette },
				);
				expect(result.expected).not.toBe('');
				expect(result.actual).toBe(result.expected);
				expect((await colors()).background).not.toBe('rgba(0, 0, 0, 0)');
			}
		}
	});

	test('applies the reset by default and can toggle it independently of tokens', async ({
		mount,
		page,
	}) => {
		const component = await mount(<StandExample includeStandCss={false} />);
		const paragraph = component.getByText('Theme: blue, mode: light');

		await expect(paragraph).toHaveCSS('margin-top', '0px');
		await component.update(
			<StandExample includeStandCss={false} includeResetCss={false} />,
		);
		await expect(paragraph).not.toHaveCSS('margin-top', '0px');
		await component.update(
			<StandExample includeStandCss={false} includeResetCss />,
		);
		await expect(paragraph).toHaveCSS('margin-top', '0px');
		await expect(page.locator('html')).toHaveAttribute('data-stand-theme', 'blue');
	});

	test('optionally leaves the root background and text color to the application', async ({
		mount,
		page,
	}) => {
		const root = page.locator('html');
		await root.evaluate((element) =>
			element.style.setProperty('background-color', 'rgb(1, 2, 3)', 'important'),
		);
		const component = await mount(
			<StandExample setRootBackgroundColor={false} setRootTextColor={false} theme="teal" />,
		);
		const background = () =>
			root.evaluate((element) => ({
				value: element.style.getPropertyValue('background-color'),
				priority: element.style.getPropertyPriority('background-color'),
			}));
		const hasInjectedBackground = () =>
			page.evaluate(() =>
				Array.from(document.querySelectorAll('style[data-emotion^="css-global"]'))
					.some((element) =>
						Array.from((element as HTMLStyleElement).sheet?.cssRules ?? []).some(
							(rule) =>
								rule instanceof CSSStyleRule &&
								rule.selectorText === ':root' &&
								rule.style.backgroundColor === 'var(--stand-semantic-colors-bg-base)',
						),
					),
			);
		const hasInjectedTextColor = () =>
			page.evaluate(() =>
				Array.from(document.querySelectorAll('style[data-emotion^="css-global"]'))
					.some((element) =>
						Array.from((element as HTMLStyleElement).sheet?.cssRules ?? []).some(
							(rule) =>
								rule instanceof CSSStyleRule &&
								rule.selectorText === ':root' &&
								rule.style.color === 'var(--stand-semantic-colors-text-strong)',
						),
					),
			);
		await expect.poll(background).toEqual({ value: 'rgb(1, 2, 3)', priority: 'important' });
		await expect.poll(hasInjectedBackground).toBe(false);
		await expect.poll(hasInjectedTextColor).toBe(false);
		await expect(root).toHaveAttribute('data-stand-theme', 'teal');

		await component.update(<StandExample theme="teal" />);
		await expect.poll(background).toEqual({ value: 'rgb(1, 2, 3)', priority: 'important' });
		await expect.poll(hasInjectedBackground).toBe(true);
		await component.update(<StandExample setRootBackgroundColor={false} setRootTextColor={false} theme="teal" />);
		await expect.poll(background).toEqual({ value: 'rgb(1, 2, 3)', priority: 'important' });
		await expect.poll(hasInjectedBackground).toBe(false);
		await expect.poll(hasInjectedTextColor).toBe(false);

		await component.update(<StandExample theme="teal" />);
		await root.evaluate((element) => {
			element.style.removeProperty('background-color');
			element.style.removeProperty('color');
		});
		await expect.poll(background).toEqual({ value: '', priority: '' });
		await expect.poll(hasInjectedBackground).toBe(true);
		await expect.poll(hasInjectedTextColor).toBe(true);
		await expect(root).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
		await component.update(<StandExample setRootBackgroundColor={false} setRootTextColor={false} theme="teal" />);
		await expect.poll(background).toEqual({ value: '', priority: '' });
		await expect.poll(hasInjectedBackground).toBe(false);
		await expect.poll(hasInjectedTextColor).toBe(false);
		await expect(root).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
		await component.update(<StandExample theme="teal" />);
		await expect.poll(background).toEqual({ value: '', priority: '' });
		await expect.poll(hasInjectedBackground).toBe(true);
		await expect.poll(hasInjectedTextColor).toBe(true);
	});

	test('configures font faces and the Material Symbols variant independently of tokens', async ({
		mount,
		page,
	}) => {
		const component = await mount(<StandExample includeStandCss={false} />);
		const fontFamilies = () =>
			page.evaluate(() => {
				const families: string[] = [];
				document.fonts.forEach((font) => {
					families.push(font.family.replaceAll('"', ''));
				});
				return families;
			});
		const iconFamily = () =>
			page.evaluate(() => {
				const icon = document.createElement('span');
				icon.className = 'material-symbols';
				document.body.appendChild(icon);
				const family = getComputedStyle(icon).fontFamily;
				icon.remove();
				return family.replaceAll('"', '');
			});

		await expect.poll(fontFamilies).toContain('Open Sans');
		await expect.poll(iconFamily).toBe('Material Symbols Outlined');
		expect(await fontFamilies()).not.toContain('GH Guardian Headline');
		expect(await fontFamilies()).not.toContain('GuardianTextEgyptian');

		await component.update(
			<StandExample
				includeStandCss={false}
				includeOpenSansFont={false}
				includeGuardianHeadlineFont
				includeGuardianTextEgyptianFont
				includeIconsFont="rounded"
			/>,
		);
		await expect.poll(fontFamilies).not.toContain('Open Sans');
		await expect.poll(fontFamilies).toContain('GH Guardian Headline');
		await expect.poll(fontFamilies).toContain('GuardianTextEgyptian');
		await expect.poll(iconFamily).toBe('Material Symbols Round');
		expect(await fontFamilies()).not.toContain('Material Symbols Outlined');

		await component.update(<StandExample includeIconsFont="sharp" />);
		await expect.poll(iconFamily).toBe('Material Symbols Sharp');
		await expect.poll(fontFamilies).not.toContain('GuardianTextEgyptian');

		await component.update(<StandExample includeOpenSansFont={false} includeIconsFont={false} />);
		await expect.poll(fontFamilies).not.toContain('Open Sans');
		await expect.poll(fontFamilies).not.toContain('Material Symbols Sharp');
	});

	test('can toggle token injection while retaining theme behavior', async ({
		mount,
		page,
	}) => {
		const component = await mount(<StandExample theme="teal" mode="light" />);
		const hasInjectedTokens = () =>
			page.evaluate(() =>
				Array.from(document.querySelectorAll('style[data-emotion^="css-global"]'))
					.some((element) =>
						Array.from((element as HTMLStyleElement).sheet?.cssRules ?? []).some(
							(rule) => rule.cssText.includes('--stand-base-dark-colors-blue-50'),
						),
					),
			);

		await expect.poll(hasInjectedTokens).toBe(true);
		await component.update(
			<StandExample theme="teal" mode="light" includeStandCss={false} />,
		);
		await expect.poll(hasInjectedTokens).toBe(false);
		await expect(page.locator('html')).toHaveAttribute('data-stand-theme', 'teal');
		await expect(page.getByText('Theme: teal, mode: light')).toHaveCount(2);
		await component.update(<StandExample theme="teal" mode="light" includeStandCss />);
		await expect.poll(hasInjectedTokens).toBe(true);
	});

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
		const lightTextColor = await root.evaluate((element) => getComputedStyle(element).color);

		await page.emulateMedia({ colorScheme: 'dark' });
		const darkBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);
		const darkTextColor = await root.evaluate((element) => getComputedStyle(element).color);

		expect(darkBackground).not.toBe(lightBackground);
		expect(darkTextColor).not.toBe(lightTextColor);

		await component.update(<StandExample mode="light" />);
		await expect(root).toHaveAttribute('data-stand-mode', 'light');
		const explicitLightBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);
		expect(explicitLightBackground).toBe(lightBackground);
		await expect(root).toHaveCSS('color', lightTextColor);

		await page.emulateMedia({ colorScheme: 'light' });
		await component.update(<StandExample mode="dark" />);
		await expect(root).toHaveAttribute('data-stand-mode', 'dark');
		const explicitDarkBackground = await root.evaluate((element) =>
			getComputedStyle(element).getPropertyValue('--stand-semantic-colors-bg-base'),
		);
		expect(explicitDarkBackground).toBe(darkBackground);
		await expect(root).toHaveCSS('color', darkTextColor);
	});

	test('rejects nested providers', async ({ mount, page }) => {
		await mount(<StandExample nested />);

		await expect(page.getByRole('alert')).toHaveText(
			'StandProvider must be used once at the root of your application.',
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
