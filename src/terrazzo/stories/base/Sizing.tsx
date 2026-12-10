import { css } from '@emotion/react';
import { sortEntriesByValue } from '../../../util/storybook/sort';
import { base, semantic } from '../../build/stand';

const sectionCss = css`
	margin-bottom: 32px;

	h1 {
		margin-bottom: 16px;
		border-bottom: 2px solid ${semantic.colors.border.strong};
		padding-bottom: 8px;
	}
`;

const tableCss = css`
	width: 100%;
	border-collapse: collapse;

	th {
		text-align: left;
		font-weight: 700;
		padding: 8px;
		border-bottom: 2px solid ${semantic.colors.border.strong};
		background: ${semantic.colors.bg.raisedLevel1};
	}

	td {
		padding: 8px;
		border-bottom: 1px solid ${semantic.colors.border.weak};
		vertical-align: middle;
	}

	tr:hover {
		background: ${semantic.colors.bg.raisedLevel1};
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

// Group by px and rem
const pxTokens = sortEntriesByValue(Object.entries(base.sizing)).filter(
	([key]) => key.endsWith('Px'),
);

const remTokens = sortEntriesByValue(Object.entries(base.sizing)).filter(
	([key]) => key.endsWith('Rem'),
);

export const Sizing = () => (
	<div>
		<div css={sectionCss}>
			<h1>Sizing Tokens (rem)</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Visualization</th>
					</tr>
				</thead>
				<tbody>
					{remTokens.map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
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
					))}
				</tbody>
			</table>
		</div>
		<div css={sectionCss}>
			<h1>Sizing Tokens (px)</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Visualization</th>
					</tr>
				</thead>
				<tbody>
					{pxTokens.map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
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
					))}
				</tbody>
			</table>
		</div>
	</div>
);
