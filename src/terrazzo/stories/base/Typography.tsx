import { css } from '@emotion/react';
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

const sampleCss = css`
	min-width: 200px;
`;

export const Typography = () => (
	<div>
		<div css={sectionCss}>
			<h1>Family</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.family).map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
							<td css={tokenValueCss}>{value}</td>
							<td css={sampleCss}>
								<span
									css={css`
										font-family: '${value}';
										font-weight: 460;
										font-size: ${base.typography.size['18Rem']};
										font-style: ${base.typography.style.normal};
										line-height: ${base.typography.lineHeight.normal};
										letter-spacing: ${base.typography.letterSpacing.defaultRem};
										font-variation-settings: 'wdth'
											${
												base.typography.width[
													name as keyof typeof base.typography.width
												]
											};
									`}
									contentEditable
								>
									For facts&apos; sake
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div css={sectionCss}>
			<h1>Size</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.size).map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
							<td css={tokenValueCss}>{value}</td>
							<td css={sampleCss}>
								<span
									css={css`
										font-family: '${base.typography.family.openSans}';
										font-weight: ${base.typography.weight.openSans.normal};
										font-size: ${value};
										font-style: ${base.typography.style.normal};
										line-height: ${base.typography.lineHeight.normal};
										letter-spacing: ${base.typography.letterSpacing.defaultRem};
										font-variation-settings: 'wdth'
											${base.typography.width.openSans};
									`}
									contentEditable
								>
									For facts&apos; sake
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div css={sectionCss}>
			<h1>Weight</h1>
			{Object.entries(base.typography.weight).map(([familyName, weights]) => (
				<div
					key={familyName}
					css={css`
						margin-bottom: 24px;
					`}
				>
					<h2>{familyName}</h2>
					<table css={tableCss}>
						<thead>
							<tr>
								<th>Name</th>
								<th>Value</th>
								<th>Sample</th>
							</tr>
						</thead>
						<tbody>
							{Object.entries(weights).map(([weightName, weightValue]) => (
								<tr key={weightName}>
									<td css={tokenNameCss}>{weightName}</td>
									<td css={tokenValueCss}>{weightValue}</td>
									<td css={sampleCss}>
										<span
											css={css`
												font-family: '${
													base.typography.family[
														familyName as keyof typeof base.typography.family
													]
												}';
												font-weight: ${weightValue};
												font-size: ${base.typography.size['18Rem']};
												font-style: ${base.typography.style.normal};
												line-height: ${base.typography.lineHeight.normal};
												letter-spacing: ${
													base.typography.letterSpacing.defaultRem
												};
												font-variation-settings: 'wdth'
													${
														base.typography.width[
															familyName as keyof typeof base.typography.width
														]
													};
											`}
											contentEditable
										>
											For facts&apos; sake
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			))}
		</div>

		<div css={sectionCss}>
			<h1>Width</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.width).map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
							<td css={tokenValueCss}>{value}</td>
							<td css={sampleCss}>
								<span
									css={css`
										font-family: '${
											base.typography.family[
												name as keyof typeof base.typography.family
											]
										}';
										font-weight: ${base.typography.weight.openSans.normal};
										font-size: ${base.typography.size['18Rem']};
										font-style: ${base.typography.style.normal};
										line-height: ${base.typography.lineHeight.normal};
										letter-spacing: ${base.typography.letterSpacing.defaultRem};
										font-variation-settings: 'wdth' ${value};
									`}
									contentEditable
								>
									For facts&apos; sake
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div css={sectionCss}>
			<h1>Style</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.style).map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
							<td css={tokenValueCss}>{value}</td>
							<td css={sampleCss}>
								<span
									css={css`
										font-family: '${base.typography.family.openSans}';
										font-weight: ${base.typography.weight.openSans.normal};
										font-size: ${base.typography.size['18Rem']};
										font-style: ${value};
										line-height: ${base.typography.lineHeight.normal};
										letter-spacing: ${base.typography.letterSpacing.defaultRem};
										font-variation-settings: 'wdth'
											${base.typography.width.openSans};
									`}
									contentEditable
								>
									For facts&apos; sake
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div css={sectionCss}>
			<h1>Line Height</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.lineHeight).map(([name, value]) => (
						<tr key={name}>
							<td css={tokenNameCss}>{name}</td>
							<td css={tokenValueCss}>{value}</td>
							<td css={sampleCss}>
								<span
									css={css`
										font-family: '${base.typography.family.openSans}';
										font-weight: ${base.typography.weight.openSans.normal};
										font-size: ${base.typography.size['18Rem']};
										font-style: ${base.typography.style.normal};
										line-height: ${value};
										letter-spacing: ${base.typography.letterSpacing.defaultRem};
										font-variation-settings: 'wdth'
											${base.typography.width.openSans};
									`}
									contentEditable
								>
									For facts&apos; sake
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>

		<div css={sectionCss}>
			<h1>Letter Spacing</h1>
			<table css={tableCss}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Value</th>
						<th>Sample</th>
					</tr>
				</thead>
				<tbody>
					{Object.entries(base.typography.letterSpacing).map(
						([name, value]) => (
							<tr key={name}>
								<td css={tokenNameCss}>{name}</td>
								<td css={tokenValueCss}>{value}</td>
								<td css={sampleCss}>
									<span
										css={css`
											font-family: '${base.typography.family.openSans}';
											font-weight: ${base.typography.weight.openSans.normal};
											font-size: ${base.typography.size['18Rem']};
											font-style: ${base.typography.style.normal};
											line-height: ${base.typography.lineHeight.normal};
											letter-spacing: ${value};
											font-variation-settings: 'wdth'
												${base.typography.width.openSans};
										`}
										contentEditable
									>
										For facts&apos; sake
									</span>
								</td>
							</tr>
						),
					)}
				</tbody>
			</table>
		</div>
	</div>
);
