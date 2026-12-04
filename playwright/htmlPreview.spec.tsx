/* eslint-disable @typescript-eslint/unbound-method -- playwright mount */
import {
	HtmlPreviewWithCallbackRef,
	HtmlPreviewWithObjectRef,
	SwitchableHtmlPreview,
} from './htmlPreview.mock';
import playwrightComponentTestReact from './playwrightImport';

const { expect, test } = playwrightComponentTestReact;

// WebKit won't run listeners on documents in a sandbox without `allow-scripts`
const skipWebkit = (browserName: string) =>
	test.skip(browserName === 'webkit', 'link blocking is unsupported in WebKit');

test('clicking a link in the preview does not navigate the iframe', async ({
	mount,
	page,
	browserName,
}) => {
	skipWebkit(browserName);
	await mount(<SwitchableHtmlPreview />);
	const frame = page.frameLocator('iframe[title="preview"]');
	const link = frame.locator('#one');
	await expect(link).toBeVisible();

	await link.click();
	await link.click({ button: 'middle' });
	await frame.locator('#one-child').click();

	await expect(link).toBeVisible();
	await expect(page.locator('iframe[title="preview"]')).toHaveAttribute(
		'srcdoc',
		/id="one"/,
	);
	expect(page.frames().map((f) => f.url())).not.toContain(
		'https://example.com/one',
	);
});

test('links stay blocked after the html changes', async ({ mount, page, browserName }) => {
	skipWebkit(browserName);
	await mount(<SwitchableHtmlPreview />);
	const frame = page.frameLocator('iframe[title="preview"]');
	await expect(frame.locator('#one')).toBeVisible();

	await page.getByRole('button', { name: 'Load second' }).click();
	const link = frame.locator('#two');
	await expect(link).toBeVisible();

	await link.click();
	await link.click({ button: 'middle' });

	await expect(link).toBeVisible();
	expect(page.frames().map((f) => f.url())).not.toContain(
		'https://example.com/two',
	);
});

test('links navigate the iframe when blockLinks is false', async ({
	mount,
	page,
	browserName,
}) => {
	skipWebkit(browserName);
	await page.route('https://example.com/**', (route) =>
		route.fulfill({ body: '<p id="navigated">navigated</p>' }),
	);
	await mount(<SwitchableHtmlPreview blockLinks={false} />);
	const frame = page.frameLocator('iframe[title="preview"]');

	await frame.locator('#one').click();

	await expect(frame.locator('#navigated')).toBeVisible();
});

test('supports an object iframeRef', async ({ mount }) => {
	const component = await mount(<HtmlPreviewWithObjectRef />);

	await expect(component.getByTestId('has-ref')).toHaveText('true');
});

test('supports a callback iframeRef', async ({ mount }) => {
	const component = await mount(<HtmlPreviewWithCallbackRef />);

	await expect(component.getByTestId('has-ref')).toHaveText('true');
});
