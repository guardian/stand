import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { TemplateComponent } from './TemplateComponent';

const meta = {
	title: 'Stand/Tools Design System/Components/TemplateComponent',
	component: TemplateComponent,
	parameters: {},
} satisfies Meta<typeof TemplateComponent>;

type Story = StoryObj<typeof TemplateComponent>;

export const Default = {
	args: {},
} satisfies Story;

export const CustomMessage = {
	args: {
		message: 'hi there',
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		theme: {
			color: {
				background: semantic.colors.fill.blueWeak,
				text: semantic.colors.text.strong,
			},
		},
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	args: {
		dangerouslyOverrideCss: css({
			color: semantic.colors.text.error,
			border: `4px dotted ${semantic.colors.border.strong}`,
			padding: 5,
		}),
	},
} satisfies Story;

export default meta;
