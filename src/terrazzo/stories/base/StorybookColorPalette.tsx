import { css } from '@emotion/react';

/**
 * Copied from CSNX which copied from Storybook but using emotion rather than styled-components:
 * https://github.com/storybookjs/storybook/blob/7035ea7389393da041985ebc491ee58dedb50d06/code/lib/blocks/src/components/ColorPalette.tsx
 *
 */

const ItemTitleStyles = css`
	font-weight: 700;
	color: #333333;
	font-size: 14px;
`;

const ItemDescriptionStyles = css`
	flex: 0 0 20%;
	line-height: 1;
	margin-top: 5px;
`;

const SwatchLabelStyles = css`
	font-size: 12px;
	line-height: 1.4;
	color: #333333;
	overflow-wrap: anywhere;
`;

const SwatchStyles = css`
	position: relative;
	height: 50px;
	margin-bottom: 5px;
	background-color: white;
	background-image: repeating-linear-gradient(
		-45deg,
		#ccc,
		#ccc 1px,
		#fff 1px,
		#fff 16px
	);
	box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 3px 0px;
`;

const SwatchColorStyles = css`
	position: absolute;
	inset: 0;
`;

const SwatchesStyles = css`
	flex: 1;
	min-width: 0;
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
	gap: 16px;
`;

const ItemStyles = css`
	display: flex;
	align-items: flex-start;
	margin-bottom: 30px;
`;

const ListNameStyles = css`
	flex: 0 0 20%;
`;

const ListSwatchesStyles = css`
	flex: 1;
`;

const ListHeadingStyles = css`
	display: flex;
	flex-direction: row;
	align-items: center;
	padding-bottom: 20px;
	font-weight: 700;
	color: #333333;
	font-size: 14px;
`;

const ListStyles = css`
	font-size: 12px;
	line-height: 1;
	display: flex;
	flex-direction: column;
`;

type Colors = string[] | Record<string, string>;

/**
 * A single color row your styleguide showing title, subtitle and one or more colors, used
 * as a child of `ColorPalette`.
 */
export const ColorItem = ({
	title,
	colors,
}: {
	title: string;
	colors: Colors;
}) => {
	return (
		<div css={ItemStyles}>
			<div css={ItemDescriptionStyles}>
				<div css={ItemTitleStyles}>{title}</div>
			</div>
			<div css={SwatchesStyles}>
				{Object.entries(colors).map(([name, color]) => (
					<div key={name}>
						<div css={SwatchStyles}>
							<div css={SwatchColorStyles} style={{ backgroundColor: color }} />
						</div>
						<div css={SwatchLabelStyles}>
							<strong>{Array.isArray(colors) ? color : name}</strong>
							{!Array.isArray(colors) && <div>{color}</div>}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

interface ColorPaletteProps {
	children?: React.ReactNode;
}

/**
 * Styleguide documentation for colors, including names, captions, and color swatches,
 * all specified as `ColorItem` children of this wrapper component.
 */
export const ColorPalette = ({ children, ...props }: ColorPaletteProps) => (
	<div css={ListStyles} {...props}>
		<div css={ListHeadingStyles}>
			<div css={ListNameStyles}>Name</div>
			<div css={ListSwatchesStyles}>Swatches</div>
		</div>
		{children}
	</div>
);
