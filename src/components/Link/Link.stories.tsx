import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { Link } from './Link';

const meta = {
	title: 'Stand/Tools Design System/Components/Link',
	component: Link,
	parameters: {},
	args: {},
} satisfies Meta<typeof Link>;

type Story = StoryObj<typeof Link>;

export default meta;

export const Default = {
	name: 'Default',
	args: {
		children: 'Link',
		href: 'https://www.theguardian.com',
	},
} satisfies Story;

export const Disabled = {
	args: {
		children: 'Link',
		isDisabled: true,
		href: 'https://www.theguardian.com',
	},
} satisfies Story;

export const BodyItalicBold = {
	args: {
		children: 'Link',
		href: 'https://www.theguardian.com',
		typography: 'bodyItalicBoldSm',
	},
} satisfies Story;

export const BodyBold = {
	args: {
		children: 'Link',
		href: 'https://www.theguardian.com',
		typography: 'bodyBoldSm',
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	args: {
		children: 'Link',
		href: 'https://www.theguardian.com',
		dangerouslyOverrideCss: css`
			text-decoration: none;
			color: ${semantic.colors.text.orange};
		`,
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		children: 'Link',
		href: 'https://www.theguardian.com',
		typography: 'bodyBoldSm',
		theme: {
			shared: {
				hover: {
					color: semantic.colors.text.magenta,
				},
			},
		},
	},
} satisfies Story;
