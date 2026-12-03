import { css } from '@emotion/react';
import { sortEntriesByValue } from '../../../util/storybook/sort';
import { tableStyles } from '../../../util/storybook/styles';
import { semantic } from '../../build/stand';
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

const visualizationCss = css`
	display: flex;
	align-items: center;
	gap: 8px;
`;

const sizingBoxCss = css`
	background: ${semantic.colors.border.strong};
	border-radius: 2px;
`;

const usageCss = css`
	color: ${semantic.colors.text.weak};
	font-size: 0.9em;
`;

const renderSizingCategory = (
	categoryName: string,
	categoryTokens: Record<string, string>,
	usage: string,
) => (
	<div css={sectionCss}>
		<h2>{categoryName}</h2>
		<p css={usageCss}>{usage}</p>
		<table css={tableStyles}>
			<thead>
				<tr>
					<th>Token</th>
					<th>Value</th>
					<th>Visualization</th>
				</tr>
			</thead>
			<tbody>
				{sortEntriesByValue(Object.entries(categoryTokens)).map(
					([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>
								{categoryName}.{name}
							</td>
							<td css={tokenValueCss}>{value}</td>
							<td>
								<div css={visualizationCss}>
									<div
										css={css`
											${sizingBoxCss}
											width: ${value};
											height: ${value};
										`}
									/>
									<span css={tokenValueCss}>
										{value} × {value}
									</span>
								</div>
							</td>
						</tr>
					),
				)}
			</tbody>
		</table>
	</div>
);

export const SemanticSizingTokens = () => (
	<div>
		{renderSizingCategory(
			'height',
			semantic.sizing.height,
			'Standard heights for interactive elements like buttons, inputs, and controls.',
		)}
		{renderSizingCategory(
			'icon',
			semantic.sizing.icon,
			'Standard sizes for icons to ensure consistency across the interface.',
		)}
		{renderSizingCategory(
			'border',
			semantic.sizing.border,
			'Standard border widths for consistent visual boundaries.',
		)}
	</div>
);
