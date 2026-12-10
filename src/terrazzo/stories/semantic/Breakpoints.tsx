import { css } from '@emotion/react';
import { useEffect, useState } from 'react';
import { tableStyles } from '../../../util/storybook/styles';
import { semantic } from '../../build/stand';
import { between, breakpoints, from, until } from '../../utils/mq';
import type { Breakpoint } from '../../utils/mq';
import { convertTypographyToEmotionStringStyle } from '../../utils/typography';

const sectionCss = css`
	margin-bottom: 32px;

	h2 {
		margin-bottom: 16px;
		border-bottom: 2px solid ${semantic.colors.border.strong};
		padding-bottom: 8px;
		${convertTypographyToEmotionStringStyle(semantic.typography.headingMd)}
	}
`;

const tokenNameCss = css`
	font-weight: 700;
	white-space: nowrap;
`;

const tokenValueCss = css`
	color: ${semantic.colors.text.weak};
	font-family: monospace;
	font-size: 0.9em;
`;

const activeRowCss = css`
	background: ${semantic.colors.bg.raisedLevel1};
`;

const activeBadgeCss = css`
	display: inline-block;
	padding: 2px 8px;
	border-radius: 2px;
	background: ${semantic.colors.fill.accentStrong};
	color: ${semantic.colors.text.strongerInverse};
	${convertTypographyToEmotionStringStyle(semantic.typography.headingXs)}
`;

const viewportWidthCss = css`
	color: ${semantic.colors.text.weak};
	font-family: monospace;
	font-size: 0.9em;
	margin-bottom: 16px;
`;

const getActiveBreakpoint = (width: number): string | null => {
	let active: string | null = null;
	const sortedBreakpoints = Object.entries(breakpoints).sort(
		([, a], [, b]) => a - b,
	);
	for (const [name, min] of sortedBreakpoints) {
		if (width >= min) {
			active = name;
		}
	}
	return active;
};

const useViewportWidth = (): number => {
	const [width, setWidth] = useState(() => window.innerWidth);

	useEffect(() => {
		const handleResize = () => setWidth(window.innerWidth);
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	return width;
};

export const SemanticBreakpoints = () => {
	const viewportWidth = useViewportWidth();
	const activeBreakpoint = getActiveBreakpoint(viewportWidth);

	return (
		<div css={sectionCss}>
			<p css={viewportWidthCss}>
				Current viewport width: <strong>{viewportWidth}px</strong>
				{activeBreakpoint && (
					<>
						{' '}
						- active breakpoint: <strong>{activeBreakpoint}</strong>
					</>
				)}
			</p>
			<table css={tableStyles}>
				<thead>
					<tr>
						<th>Breakpoint</th>
						<th>Min</th>
						<th>Active</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(breakpoints)
						.sort(([, a], [, b]) => a - b)
						.map(([name, min]) => {
							const isActive = name === activeBreakpoint;
							return (
								<tr key={name} css={isActive ? activeRowCss : undefined}>
									<td css={tokenNameCss}>{name}</td>
									<td css={tokenValueCss}>{min}px</td>
									<td>
										{isActive && <span css={activeBadgeCss}>Current</span>}
									</td>
								</tr>
							);
						})}
				</tbody>
			</table>
		</div>
	);
};

// Media query API demos
const demoWrapperCss = css`
	padding: 24px;
	font-family: sans-serif;
`;

const demoLabelCss = css`
	display: block;
	margin-bottom: 16px;
	color: ${semantic.colors.text.weak};
	font-family: monospace;
	font-size: 0.85em;
`;

const demoHeadingCss = css`
	margin: 0 0 4px;
	${convertTypographyToEmotionStringStyle(semantic.typography.headingSm)}
`;

const demoDescCss = css`
	margin: 0;
	${convertTypographyToEmotionStringStyle(semantic.typography.bodySm)}
	color: ${semantic.colors.text.weak};
`;

// from demo

const fromGridCss = css`
	display: grid;
	gap: 8px;
	grid-template-columns: 1fr;

	${from.md} {
		grid-template-columns: repeat(2, 1fr);
	}

	${from.lg} {
		grid-template-columns: repeat(3, 1fr);
	}
`;

const fromCardCss = css`
	padding: 16px;
	border-radius: 4px;
	background: ${semantic.colors.bg.raisedLevel1};
	border: 1px solid ${semantic.colors.border.weak};
	transition: background 0.2s;
`;

const fromCardBreakpoints: Breakpoint[] = ['sm', 'md', 'lg'];

/**
 * Demonstrates `from` - each card becomes highlighted once the viewport
 * reaches or exceeds that breakpoint's minimum width.
 */
export const FromDemo = () => (
	<div css={demoWrapperCss}>
		<span css={demoLabelCss}>from.sm / from.md / from.lg</span>
		<div css={fromGridCss}>
			{fromCardBreakpoints.map((bp) => {
				const cardActiveCss = css`
					${from[bp]} {
						background: ${semantic.colors.fill.accentStrong};
						border-color: ${semantic.colors.fill.accentStrong};
						color: ${semantic.colors.text.strongerInverse};

						p {
							color: ${semantic.colors.text.strongerInverse};
						}
					}
				`;
				return (
					<div key={bp} css={[fromCardCss, cardActiveCss]}>
						<p css={demoHeadingCss}>{bp}</p>
						<p css={demoDescCss}>{breakpoints[bp]}px +</p>
					</div>
				);
			})}
		</div>
		<p
			css={css`
				margin-top: 16px;
				${demoDescCss.styles}
			`}
		>
			Resize the viewport - cards highlight as their breakpoint is reached.
		</p>
	</div>
);

// until demo

const untilBoxBaseCss = css`
	padding: 20px 24px;
	border-radius: 4px;
	border: 1px solid ${semantic.colors.border.weak};
	background: ${semantic.colors.bg.raisedLevel1};
`;

/**
 * Demonstrates `until` - each box is highlighted below the named breakpoint.
 */
export const UntilDemo = () => (
	<div css={demoWrapperCss}>
		<span css={demoLabelCss}>until.md / until.lg</span>
		<div
			css={css`
				display: flex;
				flex-direction: column;
				gap: 12px;
			`}
		>
			<div
				css={css`
					${untilBoxBaseCss}
					${until.md} {
						background: ${semantic.colors.fill.accentStrong};
						border-color: ${semantic.colors.fill.accentStrong};
						color: ${semantic.colors.text.strongerInverse};

						p {
							color: ${semantic.colors.text.strongerInverse};
						}
					}
				`}
			>
				<p css={demoHeadingCss}>Highlighted below md</p>
				<p css={demoDescCss}>
					<code>until.md</code> - highlighted below {breakpoints.md}px
				</p>
			</div>
			<div
				css={css`
					${untilBoxBaseCss}
					${until.lg} {
						background: ${semantic.colors.fill.accentStrong};
						border-color: ${semantic.colors.fill.accentStrong};
						color: ${semantic.colors.text.strongerInverse};

						p {
							color: ${semantic.colors.text.strongerInverse};
						}
					}
				`}
			>
				<p css={demoHeadingCss}>Highlighted below lg</p>
				<p css={demoDescCss}>
					<code>until.lg</code> - highlighted below {breakpoints.lg}px
				</p>
			</div>
		</div>
		<p
			css={css`
				margin-top: 16px;
				${demoDescCss.styles}
			`}
		>
			Resize the viewport - boxes highlight while the viewport is below their
			threshold.
		</p>
	</div>
);

// between demo

const betweenPairs = [
	{ from: 'sm', to: 'md', query: between.sm.and.md },
	{ from: 'md', to: 'lg', query: between.md.and.lg },
] as const;

/**
 * Demonstrates `between` - each box is highlighted only when the viewport
 * falls within the stated range.
 */
export const BetweenDemo = () => (
	<div css={demoWrapperCss}>
		<span css={demoLabelCss}>between.A.and.B</span>
		<div
			css={css`
				display: flex;
				flex-direction: column;
				gap: 12px;
			`}
		>
			{betweenPairs.map(({ from: a, to: b, query }) => (
				<div
					key={`${a}-${b}`}
					css={css`
						${untilBoxBaseCss}
						${query} {
							background: ${semantic.colors.fill.accentStrong};
							border-color: ${semantic.colors.fill.accentStrong};
							color: ${semantic.colors.text.strongerInverse};

							p {
								color: ${semantic.colors.text.strongerInverse};
							}
						}
					`}
				>
					<p css={demoHeadingCss}>
						{a} → {b}
					</p>
					<p css={demoDescCss}>
						<code>
							between.{a}.and.{b}
						</code>{' '}
						- {breakpoints[a]}px up to {breakpoints[b]}px
					</p>
				</div>
			))}
		</div>
		<p
			css={css`
				margin-top: 16px;
				${demoDescCss.styles}
			`}
		>
			Resize the viewport - one box highlights at a time as you move through
			each range.
		</p>
	</div>
);
