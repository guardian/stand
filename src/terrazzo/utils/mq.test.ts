import { breakpoints } from '../../utils';
import { between, from, until } from './mq';

describe('mq', () => {
	it('exports numeric breakpoint minimums consistent with the media queries', () => {
		expect(breakpoints).toEqual({ sm: 0, md: 830, lg: 1056 });
		for (const name of Object.keys(breakpoints) as Array<
			keyof typeof breakpoints
		>) {
			expect(from[name]).toBe(`@media (min-width: ${breakpoints[name]}px)`);
		}
	});

	describe('from', () => {
		it('produces a min-width query for each breakpoint', () => {
			expect(from.sm).toBe('@media (min-width: 0px)');
			expect(from.md).toBe('@media (min-width: 830px)');
			expect(from.lg).toBe('@media (min-width: 1056px)');
		});

		it('has an entry for each supported breakpoint', () => {
			expect(Object.keys(from).sort()).toEqual(['lg', 'md', 'sm']);
		});
	});

	describe('until', () => {
		it('produces a max-width query 0.1px below the breakpoint min', () => {
			expect(until.sm).toBe('@media (max-width: -0.1px)');
			expect(until.md).toBe('@media (max-width: 829.9px)');
			expect(until.lg).toBe('@media (max-width: 1055.9px)');
		});

		it('has an entry for each supported breakpoint', () => {
			expect(Object.keys(until).sort()).toEqual(['lg', 'md', 'sm']);
		});
	});

	describe('between', () => {
		it('produces a min-width + max-width query for a range', () => {
			expect(between.md.and.lg).toBe(
				'@media (min-width: 830px) and (max-width: 1055.9px)',
			);
			expect(between.sm.and.md).toBe(
				'@media (min-width: 0px) and (max-width: 829.9px)',
			);
		});

		it('produces a correct query for non-adjacent breakpoints', () => {
			expect(between.sm.and.lg).toBe(
				'@media (min-width: 0px) and (max-width: 1055.9px)',
			);
		});

		it('produces a correct query when lg is the lower bound', () => {
			expect(between.lg.and.md).toBe(
				'@media (min-width: 1056px) and (max-width: 829.9px)',
			);
		});

		it('has an entry for each supported breakpoint', () => {
			expect(Object.keys(between).sort()).toEqual(['lg', 'md', 'sm']);
		});

		it('contains each other breakpoint in and', () => {
			expect(Object.keys(between.sm.and).sort()).toEqual(['lg', 'md']);
			expect(Object.keys(between.md.and).sort()).toEqual(['lg', 'sm']);
			expect(Object.keys(between.lg.and).sort()).toEqual(['md', 'sm']);
		});

		it('between.A.and.B min matches from.A', () => {
			const minMatch = between.md.and.lg.match(/min-width: (\S+)/)?.[1];
			const fromMin = from.md.match(/min-width: (\S+)/)?.[1];
			expect(minMatch).toBe(fromMin);
		});

		it('between.A.and.B max matches until.B', () => {
			const betweenMax = between.md.and.lg.match(/max-width: (\S+)/)?.[1];
			const untilMax = until.lg.match(/max-width: (\S+)/)?.[1];
			expect(betweenMax).toBe(untilMax);
		});
	});
});
