import { base } from '../../build/stand';
import { ColorItem, ColorPalette } from './StorybookColorPalette';

export const BasePalette = {
	render: () => (
		<ColorPalette>
			{Object.entries(base.colors).map(([category, shades]) => {
				if (category === 'transparent') {
					return null;
				}
				return (
					<ColorItem
						key={category}
						title={category}
						colors={
							typeof shades === 'string' ? { [category]: shades } : shades
						}
					/>
				);
			})}
		</ColorPalette>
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
