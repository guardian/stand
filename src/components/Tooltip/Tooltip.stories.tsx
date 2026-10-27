import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { baseColors } from '../../styleD/build/typescript/base/colors';
import { semanticRadius } from '../../styleD/build/typescript/semantic/radius';
import { Tooltip } from './Tooltip';

const meta = {
	title: 'Stand/Tools Design System/Components/Tooltip',
	component: Tooltip,
	args: {
		children:
			'Which region (AUS, UK, US or EUR) is the newsletter targeted at?',
	},
	parameters: {
		layout: 'centered',
	},
} satisfies Meta<typeof Tooltip>;

type Story = StoryObj<typeof Tooltip>;

export const Default = {
	name: 'Default - Placement End',
} satisfies Story;

export const PlacementStart = {
	args: {
		placement: 'start',
	},
} satisfies Story;

export const PlacementTop = {
	args: {
		placement: 'top',
	},
} satisfies Story;

export const PlacementBottom = {
	args: {
		placement: 'bottom',
	},
} satisfies Story;

export const CustomIcon = {
	args: {
		icon: 'info_i',
	},
} satisfies Story;

export const CustomSvgIcon = {
	name: 'Custom SVG Icon',
	args: {
		icon: (
			<svg viewBox="-3 -3 30 30" xmlns="http://www.w3.org/2000/svg">
				<path
					fillRule="evenodd"
					clipRule="evenodd"
					d="M12.36 2.5h-.905l-7.6 7.69-.905.905v.453h.905v9.056l.904.896h5.872v-6.333h2.715V21.5h5.89l.904-.932v-9.02h.905v-.453l-1.357-1.357-.001.005zm5.97 8.447-6.412-6.34-6.254 6.326v8.758h3.158V13.81l.452-.453h5.438l.443.453v5.88h3.176z"
				/>
			</svg>
		),
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		theme: {
			shared: {
				color: baseColors.orange[900],
				backgroundColor: baseColors.orange[50],
			},
			tooltip: {
				borderRadius: semanticRadius.cornerMd,
			},
		},
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	args: {
		dangerouslyOverrideCss: css(css`
			span {
				font-size: 1.25rem;
			}
			&[data-placement='right'] {
				margin-left: 1.5rem;
			}
			svg {
				width: 18px;
				height: 28px;
			}
		`),
	},
} satisfies Story;

export default meta;
