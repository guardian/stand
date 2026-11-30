import { component } from '../../terrazzo/build/stand';
import { gridStyles, itemStyles } from './styles';

const theme = component.grid;

describe('Grid - gridStyles', () => {
	it('always serializes width: 100%', () => {
		const styles = gridStyles(theme).styles;

		expect(styles).toContain('width: var(--component-grid-shared-width);');
	});
});

describe('Grid - itemStyles', () => {
	it('serializes a numeric column span', () => {
		const styles = itemStyles(theme, { size: '6' }).styles.replaceAll(
			/\s/g,
			'',
		);
		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;;}`,
		);
	});

	it('serializes auto sizing', () => {
		const styles = itemStyles(theme, { size: 'auto' }).styles.replaceAll(
			/\s/g,
			'',
		);

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-basis:auto;flex-grow:0;flex-shrink:0;width:auto;max-width:none;;;}@media(min-width:830px){flex-basis:auto;flex-grow:0;flex-shrink:0;width:auto;max-width:none;;;}@media(min-width:1056px){flex-basis:auto;flex-grow:0;flex-shrink:0;width:auto;max-width:none;;;}`,
		);
	});

	it('serializes grow sizing', () => {
		const styles = itemStyles(theme, { size: 'grow' }).styles.replaceAll(
			/\s/g,
			'',
		);

		expect(styles).toBe(
			'min-width:0;@media(min-width:0px){flex-basis:0;flex-grow:1;max-width:100%;;;}@media(min-width:830px){flex-basis:0;flex-grow:1;max-width:100%;;;}@media(min-width:1056px){flex-basis:0;flex-grow:1;max-width:100%;;;}',
		);
	});

	it('defaults undefined size to full column span', () => {
		const styles = itemStyles(theme, {}).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;;}`,
		);
	});

	it('serializes responsive breakpoint sizes', () => {
		const styles = itemStyles(theme, {
			size: { sm: 12, md: 6, lg: 4 },
		}).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,12,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,12,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,12,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,12,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,12,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,12,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,4,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,4,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,4,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,4,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,4,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,4,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;;}`,
		);
	});

	it('serializes a numeric offset as margin-left', () => {
		const styles = itemStyles(theme, { offset: 3 }).styles.replaceAll(
			/\s/g,
			'',
		);

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;margin-left:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,3,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+clamp(0,3,var(--component-grid-sm-columns))*var(--component-grid-sm-gap));;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;margin-left:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,3,var(--component-grid-md-columns))/var(--component-grid-md-columns))+clamp(0,3,var(--component-grid-md-columns))*var(--component-grid-md-gap));;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;margin-left:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,3,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+clamp(0,3,var(--component-grid-lg-columns))*var(--component-grid-lg-gap));;}`,
		);
	});

	it('clamps numeric size above theme.shared.columns', () => {
		const styles = itemStyles(theme, { size: 13 }).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,13,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,13,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,13,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,13,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,13,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,13,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,13,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,13,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,13,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,13,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,13,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,13,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,13,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,13,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,13,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,13,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,13,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,13,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;;}`,
		);
	});

	it('clamps numeric offset above theme.shared.columns', () => {
		const styles = itemStyles(theme, { offset: 13 }).styles.replaceAll(
			/\s/g,
			'',
		);

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;margin-left:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,13,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+clamp(0,13,var(--component-grid-sm-columns))*var(--component-grid-sm-gap));;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;margin-left:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,13,var(--component-grid-md-columns))/var(--component-grid-md-columns))+clamp(0,13,var(--component-grid-md-columns))*var(--component-grid-md-gap));;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;margin-left:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,13,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+clamp(0,13,var(--component-grid-lg-columns))*var(--component-grid-lg-gap));;}`,
		);
	});

	it('serializes offset=auto as margin-left: auto', () => {
		const styles = itemStyles(theme, { offset: 'auto' }).styles.replaceAll(
			/\s/g,
			'',
		);

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;margin-left:auto;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;margin-left:auto;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;margin-left:auto;;}`,
		);
	});

	it('serializes responsive offsets with media queries', () => {
		const styles = itemStyles(theme, {
			offset: { sm: 0, md: 2, lg: 3 },
		}).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,var(--component-grid-sm-columns),var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;margin-left:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,0,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+clamp(0,0,var(--component-grid-sm-columns))*var(--component-grid-sm-gap));;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,var(--component-grid-md-columns),var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;margin-left:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,2,var(--component-grid-md-columns))/var(--component-grid-md-columns))+clamp(0,2,var(--component-grid-md-columns))*var(--component-grid-md-gap));;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,var(--component-grid-lg-columns),var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;margin-left:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,3,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+clamp(0,3,var(--component-grid-lg-columns))*var(--component-grid-lg-gap));;}`,
		);
	});

	it('does not emit offset styles when offset is undefined', () => {
		const styles = itemStyles(theme, { size: 6 }).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));max-width:calc(((100%-(var(--component-grid-sm-columns)-1)*var(--component-grid-sm-gap))*clamp(0,6,var(--component-grid-sm-columns))/var(--component-grid-sm-columns))+(clamp(0,6,var(--component-grid-sm-columns))-1)*var(--component-grid-sm-gap));;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));max-width:calc(((100%-(var(--component-grid-md-columns)-1)*var(--component-grid-md-gap))*clamp(0,6,var(--component-grid-md-columns))/var(--component-grid-md-columns))+(clamp(0,6,var(--component-grid-md-columns))-1)*var(--component-grid-md-gap));;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));max-width:calc(((100%-(var(--component-grid-lg-columns)-1)*var(--component-grid-lg-gap))*clamp(0,6,var(--component-grid-lg-columns))/var(--component-grid-lg-columns))+(clamp(0,6,var(--component-grid-lg-columns))-1)*var(--component-grid-lg-gap));;;}`,
		);
	});

	it('absolute values set in the theme object are output as is in the grid calculations', () => {
		const styles = itemStyles(
			{
				sm: {
					columns: '12',
					gap: '16px',
					padding: '16px',
				},
				md: {
					columns: '12',
					gap: '16px',
					padding: '24px',
				},
				lg: {
					columns: '12',
					gap: '16px',
					padding: '24px',
				},
				shared: {
					width: '100%',
				},
			},
			{},
		).styles.replaceAll(/\s/g, '');

		expect(styles).toBe(
			`min-width:0;@media(min-width:0px){flex-grow:0;flex-basis:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);max-width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);;;}@media(min-width:830px){flex-grow:0;flex-basis:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);max-width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);;;}@media(min-width:1056px){flex-grow:0;flex-basis:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);max-width:calc(((100%-(12-1)*16px)*clamp(0,12,12)/12)+(clamp(0,12,12)-1)*16px);;;}`,
		);
	});
});
