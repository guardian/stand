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
		).toContain('blue:light');
		expect(
			renderToString(
				<Stand theme="teal" mode="dark">
					<ThemeDetails />
				</Stand>,
			),
		).toContain('teal:dark');
	});
});
