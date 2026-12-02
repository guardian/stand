import { renderToStaticMarkup } from 'react-dom/server';
import { SemanticPalette } from '../semantic/Colors.stories';
import { BasePalette } from './Colors.stories';

describe('colour palettes', () => {
	it('renders base colour variables as swatches and omits transparent', () => {
		const markup = renderToStaticMarkup(BasePalette.render());

		expect(markup).toContain(
			'background-color:var(--base-light-colors-blue-500)',
		);
		expect(markup).toContain('<strong>500</strong>');
		expect(markup).toContain('var(--base-light-colors-blue-500)');
		expect(markup).not.toContain('var(--base-light-colors-transparent)');
	});

	it('renders semantic colour variables as swatches with token names', () => {
		const markup = renderToStaticMarkup(SemanticPalette.render());

		expect(markup).toContain('background-color:var(--semantic-colors-bg-base)');
		expect(markup).toContain('<strong>base</strong>');
		expect(markup).toContain('var(--semantic-colors-bg-base)');
		expect(markup).toContain('var(--semantic-colors-text-strong)');
	});
});
