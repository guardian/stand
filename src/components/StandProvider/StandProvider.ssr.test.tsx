/**
 * @jest-environment node
 */
import { renderToString } from 'react-dom/server';
import { LocalStandProvider, StandProvider } from '../../StandProvider';
import { useStandTheme } from './StandProvider';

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

describe('StandProvider server rendering', () => {
	test('renders on the server using props or defaults without a document', () => {
		expect(
			renderToString(
				<StandProvider>
					<ThemeDetails />
				</StandProvider>,
			),
		).toContain('blue:system');
		expect(
			renderToString(
				<StandProvider theme="teal" mode="dark">
					<ThemeDetails />
				</StandProvider>,
			),
		).toContain('teal:dark');
	});

	test('renders nested scopes with inherited settings without duplicating globals', () => {
		const markup = renderToString(
			<StandProvider
				theme="teal"
				mode="dark"
				typography="compact"
				includeOpenSansFont={false}
				includeIconsFont={false}
			>
				<LocalStandProvider theme="magenta">
					<ThemeDetails />
					<LocalStandProvider mode="system">
						<ThemeDetails />
					</LocalStandProvider>
				</LocalStandProvider>
			</StandProvider>,
		);

		expect(markup).toContain(
			'data-stand-local-scope="" data-stand-theme="magenta" data-stand-mode="dark" data-stand-typography="compact"',
		);
		expect(markup).toContain(
			'data-stand-local-scope="" data-stand-theme="magenta" data-stand-mode="system" data-stand-typography="compact"',
		);
		expect(markup).toContain('magenta:dark');
		expect(markup).toContain('magenta:system');
		expect(markup.match(/--stand-test-token/g)).toHaveLength(1);
	});

	test('requires a root provider for local scopes', () => {
		expect(() =>
			renderToString(<LocalStandProvider>Content</LocalStandProvider>),
		).toThrow('LocalStandProvider requires an enclosing StandProvider.');
	});

	test('rejects nested document-wide providers', () => {
		expect(() =>
			renderToString(
				<StandProvider>
					<StandProvider includeStandCss={false}>Content</StandProvider>
				</StandProvider>,
			),
		).toThrow('Use LocalStandProvider to theme a subtree.');
	});

	test('includes the root background and text colors in server-rendered global styles', () => {
		const markup = renderToString(
			<StandProvider>
				<ThemeDetails />
			</StandProvider>,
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
			<StandProvider
				setRootBackgroundColor={false}
				setRootTextColor={false}
				theme="teal"
			>
				<ThemeDetails />
			</StandProvider>,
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
			<StandProvider setRootBackgroundColor={false}>Content</StandProvider>,
		);
		expect(withoutBackground).not.toContain(
			'background-color:var(--stand-semantic-colors-bg-base)',
		);
		expect(withoutBackground).toContain(
			'color:var(--stand-semantic-colors-text-strong)',
		);

		const withoutTextColor = renderToString(
			<StandProvider setRootTextColor={false}>Content</StandProvider>,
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
				<StandProvider
					includeStandCss={includeStandCss}
					includeOpenSansFont={false}
					includeIconsFont={false}
					theme="teal"
				>
					<ThemeDetails />
				</StandProvider>,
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
			renderToString(
				<StandProvider includeResetCss={includeResetCss}>
					Content
				</StandProvider>,
			);

		expect(render()).toContain('p{margin:0;}');
		expect(render(true)).toContain('p{margin:0;}');
		const markup = render(false);
		expect(markup).not.toContain('p{margin:0;}');
		expect(markup).toContain('--stand-test-token:123');
	});

	test('renders optional Guardian font faces on the server', () => {
		const defaults = renderToString(<StandProvider>Content</StandProvider>);
		expect(defaults).not.toContain('GH Guardian Headline');
		expect(defaults).not.toContain('GuardianTextEgyptian');

		const markup = renderToString(
			<StandProvider
				includeGuardianHeadlineFont
				includeGuardianTextEgyptianFont
			>
				Content
			</StandProvider>,
		);
		expect(markup).toContain('GHGuardianHeadline-Bold.woff2');
		expect(markup).toContain('GuardianTextEgyptian-Regular.woff2');
		expect(markup).toContain('GuardianTextEgyptian-RegularItalic.woff2');
		expect(markup).toContain('GuardianTextEgyptian-Bold.woff2');
		expect(markup).toContain('GuardianTextEgyptian-BoldItalic.woff2');
	});
});
