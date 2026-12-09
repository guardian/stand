/**
 * @jest-environment node
 */
import { renderToString } from 'react-dom/server';
import { Stand, useStandTheme } from './Stand';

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

	test('includes the root background color in server-rendered global styles', () => {
		const markup = renderToString(
			<Stand>
				<ThemeDetails />
			</Stand>,
		);

		expect(markup).toMatch(
			/:root\s*\{\s*background-color:\s*var\(--stand-semantic-colors-bg-base\);?\s*\}/,
		);
	});
});
