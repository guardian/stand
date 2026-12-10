/**
 * @jest-environment node
 */
import { renderToString } from 'react-dom/server';
import { Stand, useStandTheme } from './Stand';

jest.mock(
	'../../terrazzo/build/stand.css?inline',
	() => ':root { --stand-test-token: 123; }',
);

jest.mock('../../util/reset', () => ({
	GlobalResetStyles: 'p { margin: 0; }',
}));

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>{`${theme}:${mode}`}</p>;
};

describe('Stand server rendering', () => {
	test('renders on the server using props or defaults without a document', () => {
		expect(
			renderToString(
				<Stand>
					<ThemeDetails />
				</Stand>,
			),
		).toContain('blue:system');
		expect(
			renderToString(
				<Stand theme="teal" mode="dark">
					<ThemeDetails />
				</Stand>,
			),
		).toContain('teal:dark');
	});

	test('includes the root background and text colors in server-rendered global styles', () => {
		const markup = renderToString(
			<Stand>
				<ThemeDetails />
			</Stand>,
		);

		expect(markup).toMatch(
			/:root\s*\{\s*background-color:\s*var\(--stand-semantic-colors-bg-base\);?\s*\}/,
		);
		expect(markup).toMatch(
			/:root\s*\{\s*color:\s*var\(--stand-semantic-colors-text-strong\);?\s*\}/,
		);
	});

	test('omits the root background color and text color when disabled', () => {
		const markup = renderToString(
			<Stand
				setRootBackgroundColor={false}
				setRootTextColor={false}
				theme="teal"
			>
				<ThemeDetails />
			</Stand>,
		);

		expect(markup).not.toContain(
			'background-color:var(--stand-semantic-colors-bg-base)',
		);
		expect(markup).not.toContain(
			'color:var(--stand-semantic-colors-text-strong)',
		);
		expect(markup).toContain('teal:system');
	});

	test('can disable the root background and text colors independently', () => {
		const withoutBackground = renderToString(
			<Stand setRootBackgroundColor={false}>Content</Stand>,
		);
		expect(withoutBackground).not.toContain(
			'background-color:var(--stand-semantic-colors-bg-base)',
		);
		expect(withoutBackground).toContain(
			'color:var(--stand-semantic-colors-text-strong)',
		);

		const withoutTextColor = renderToString(
			<Stand setRootTextColor={false}>Content</Stand>,
		);
		expect(withoutTextColor).toContain(
			'background-color:var(--stand-semantic-colors-bg-base)',
		);
		expect(withoutTextColor).not.toContain(
			'color:var(--stand-semantic-colors-text-strong)',
		);
	});

	test('optionally omits token styles without removing the root background or theme', () => {
		const render = (includeStandCss?: boolean) =>
			renderToString(
				<Stand
					includeStandCss={includeStandCss}
					includeOpenSansFont={false}
					includeIconsFont={false}
					theme="teal"
				>
					<ThemeDetails />
				</Stand>,
			);

		expect(render()).toContain('--stand-test-token:123');
		expect(render(true)).toContain('--stand-test-token:123');
		const markup = render(false);
		expect(markup).not.toContain('--stand-test-token');
		expect(markup).toContain(
			'background-color:var(--stand-semantic-colors-bg-base)',
		);
		expect(markup).toContain('teal:system');
	});

	test('includes the reset by default and can disable it independently of tokens', () => {
		const render = (includeResetCss?: boolean) =>
			renderToString(<Stand includeResetCss={includeResetCss}>Content</Stand>);

		expect(render()).toContain('p{margin:0;}');
		expect(render(true)).toContain('p{margin:0;}');
		const markup = render(false);
		expect(markup).not.toContain('p{margin:0;}');
		expect(markup).toContain('--stand-test-token:123');
	});

	test('renders optional Guardian font faces on the server', () => {
		const defaults = renderToString(<Stand>Content</Stand>);
		expect(defaults).not.toContain('GH Guardian Headline');
		expect(defaults).not.toContain('GuardianTextEgyptian');

		const markup = renderToString(
			<Stand includeGuardianHeadlineFont includeGuardianTextEgyptianFont>
				Content
			</Stand>,
		);
		expect(markup).toContain('GHGuardianHeadline-Bold.woff2');
		expect(markup).toContain('GuardianTextEgyptian-Regular.woff2');
		expect(markup).toContain('GuardianTextEgyptian-RegularItalic.woff2');
		expect(markup).toContain('GuardianTextEgyptian-Bold.woff2');
		expect(markup).toContain('GuardianTextEgyptian-BoldItalic.woff2');
	});
});
