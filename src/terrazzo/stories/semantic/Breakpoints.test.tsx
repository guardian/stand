import { renderToStaticMarkup } from 'react-dom/server';
import { SemanticBreakpoints } from './Breakpoints';

describe('SemanticBreakpoints', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it.each([
		[0, 'sm'],
		[829, 'sm'],
		[830, 'md'],
		[1055, 'md'],
		[1056, 'lg'],
	])('shows %s px as %s', (width, breakpoint) => {
		jest.replaceProperty(window, 'innerWidth', width);

		const markup = renderToStaticMarkup(<SemanticBreakpoints />);

		expect(markup).toContain(
			`active breakpoint: <strong>${breakpoint}</strong>`,
		);
	});
});
