import { css } from '@emotion/react';
import { convertTypographyToEmotionStringStyle } from '../../../utils';
import { base, semantic } from '../../build/stand';
import { ColorItem, ColorPalette } from './StorybookColorPalette';

const Palette = ({ colors }: { colors: Record<number, string> }) => (
	<ColorPalette>
		{Object.entries(colors).map(([category, shades]) => {
			if (category === 'transparent') {
				return null;
			}
			return (
				<ColorItem
					key={category}
					title={category}
					colors={typeof shades === 'string' ? { [category]: shades } : shades}
				/>
			);
		})}
	</ColorPalette>
);

export const BasePalette = {
	render: () => (
		<div
			css={css`
				display: flex;
				flex-direction: column;
				gap: ${semantic.spacing.stackMd};
				h3 {
					${convertTypographyToEmotionStringStyle(semantic.typography.headingMd)};
				}
			`}
		>
			<h3>Light palette</h3>
			<Palette colors={base.light.colors} />
			<h3>Dark palette</h3>
			<Palette colors={base.dark.colors} />
		</div>
	),
};

export default {
	title: 'Stand/Tools Design System/Base/Color',
	component: BasePalette,
	parameters: {
		previewTabs: {
			canvas: {
				hidden: true,
			},
		},

		viewMode: 'docs',
	},
};
