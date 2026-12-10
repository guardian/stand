import { semantic } from '../../build/stand';
import { ColorItem, ColorPalette } from '../base/StorybookColorPalette';

export const SemanticPalette = {
	render: () => (
		<ColorPalette>
			{Object.entries(semantic.colors).map(([category, shades]) => (
				<ColorItem key={category} title={category} colors={shades} />
			))}
		</ColorPalette>
	),
};

export default {
	title: 'Stand/Tools Design System/Semantic/Color',
	component: SemanticPalette,

	parameters: {
		previewTabs: {
			canvas: {
				hidden: true,
			},
		},

		viewMode: 'docs',
	},
};
