import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { Grid, Item } from './Grid';

const demoItemStyles = css`
	background: ${semantic.colors.fill.blueWeak};
	border: 1px solid ${semantic.colors.border.information};
	border-radius: 6px;
	color: ${semantic.colors.text.strong};
	padding: 16px;
	text-align: center;
`;

const meta = {
	title: 'Stand/Tools Design System/Components/Grid',
	component: Grid,
	parameters: {},
} satisfies Meta<typeof Grid>;

type Story = StoryObj<typeof Grid>;

export default meta;

export const Basic = {
	name: 'Basic',
	render: (args) => (
		<Grid {...args}>
			<Item size={8} dangerouslyOverrideCss={demoItemStyles}>
				size=8
			</Item>
			<Item size={4} dangerouslyOverrideCss={demoItemStyles}>
				size=4
			</Item>
			<Item size={4} dangerouslyOverrideCss={demoItemStyles}>
				size=4
			</Item>
			<Item size={8} dangerouslyOverrideCss={demoItemStyles}>
				size=8
			</Item>
		</Grid>
	),
} satisfies Story;

export const Responsive = {
	name: 'Responsive',
	render: (args) => (
		<Grid {...args}>
			<Item
				size={{ sm: 12, md: 6, lg: 4 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				sm=12 md=6 lg=4
			</Item>
			<Item
				size={{ sm: 12, md: 6, lg: 4 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				sm=12 md=6 lg=4
			</Item>
			<Item
				size={{ sm: 12, md: 6, lg: 4 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				sm=12 md=6 lg=4
			</Item>
		</Grid>
	),
} satisfies Story;

export const AutoSize = {
	name: 'Auto size',
	render: (args) => (
		<Grid {...args}>
			<Item size="auto" dangerouslyOverrideCss={demoItemStyles}>
				size=auto (shrinks to content)
			</Item>
			<Item size={6} dangerouslyOverrideCss={demoItemStyles}>
				size=6
			</Item>
			<Item size="auto" dangerouslyOverrideCss={demoItemStyles}>
				size=auto (shrinks to content)
			</Item>
		</Grid>
	),
} satisfies Story;

export const GrowSize = {
	name: 'Grow size',
	render: (args) => (
		<Grid {...args}>
			<Item size="grow" dangerouslyOverrideCss={demoItemStyles}>
				size=grow
			</Item>
			<Item size={6} dangerouslyOverrideCss={demoItemStyles}>
				size=6
			</Item>
			<Item size="grow" dangerouslyOverrideCss={demoItemStyles}>
				size=grow
			</Item>
		</Grid>
	),
} satisfies Story;

export const Offset = {
	name: 'Offset',
	render: (args) => (
		<Grid {...args}>
			<Item size={6} offset={3} dangerouslyOverrideCss={demoItemStyles}>
				size=6 offset=3
			</Item>
			<Item size={4} offset={4} dangerouslyOverrideCss={demoItemStyles}>
				size=4 offset=4
			</Item>
			<Item size={4} dangerouslyOverrideCss={demoItemStyles}>
				size=4
			</Item>
			<Item size={4} offset="auto" dangerouslyOverrideCss={demoItemStyles}>
				size=4 offset=auto
			</Item>
		</Grid>
	),
} satisfies Story;

export const ResponsiveOffset = {
	name: 'Responsive offset',
	render: (args) => (
		<Grid {...args}>
			<Item
				size={6}
				offset={{ sm: 0, md: 3, lg: 0 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				size=6 offset=&#123;sm:0 md:3 lg:0&#125;
			</Item>
			<Item
				size={4}
				offset={{ sm: 0, md: 'auto', lg: 4 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				size=4 offset=&#123;sm:0 md:auto lg:4&#125;
			</Item>
		</Grid>
	),
} satisfies Story;

export const ResponsiveOffsetAndSize = {
	name: 'Responsive offset and size',
	render: (args) => (
		<Grid {...args}>
			<Item
				size={{ sm: 12, md: 6, lg: 4 }}
				offset={{ sm: 0, md: 3, lg: 2 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				size=&#123;sm:12 md:6 lg:4&#125; offset=&#123;sm:0 md:3 lg:2&#125;
			</Item>
			<Item
				size={{ sm: 12, md: 6, lg: 4 }}
				offset={{ sm: 0, md: 0, lg: 2 }}
				dangerouslyOverrideCss={demoItemStyles}
			>
				size=&#123;sm:12 md:6 lg:4&#125; offset=&#123;sm:0 md:0 lg:2&#125;
			</Item>
		</Grid>
	),
} satisfies Story;

export const CustomTheme = {
	name: 'Custom theme',
	render: (args) => (
		<Grid
			{...args}
			theme={{
				sm: { gap: '8px' },
				md: { gap: '16px' },
				lg: { gap: '16px' },
			}}
		>
			<Item size={6} dangerouslyOverrideCss={demoItemStyles}>
				Column one
			</Item>
			<Item size={6} dangerouslyOverrideCss={demoItemStyles}>
				Column two
			</Item>
		</Grid>
	),
} satisfies Story;

export const DangerouslyOverrideCss = {
	name: 'dangerouslyOverrideCss',
	render: (args) => (
		<Grid
			{...args}
			dangerouslyOverrideCss={css`
				padding-block: 24px;
			`}
		>
			<Item size={8} dangerouslyOverrideCss={demoItemStyles}>
				Primary content
			</Item>
			<Item size={4} dangerouslyOverrideCss={demoItemStyles}>
				Sidebar
			</Item>
		</Grid>
	),
} satisfies Story;
