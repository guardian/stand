import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { base, semantic } from '../../terrazzo/build/stand';
import { tableStyles } from '../../util/storybook/styles';
import { IconButton } from './IconButton';

const meta = {
	title: 'Stand/Tools Design System/Components/IconButton',
	component: IconButton,
	parameters: {},
	args: {
		children: 'IconButton Label',
		isDisabled: false,
	},
} satisfies Meta<typeof IconButton>;

type Story = StoryObj<typeof IconButton>;

export default meta;

const variants = ['primary', 'secondary', 'tertiary'] as const;
const sizes = ['xs', 'sm', 'md', 'lg'] as const;

export const IconButtonTable = {
	name: 'IconButton Variants and Sizes',
	render: () => (
		<table css={tableStyles}>
			<thead>
				<tr>
					<th>
						<code>variant</code> / <code>size</code>
					</th>
					{sizes.map((size) => (
						<th key={size}>
							<code>{size}</code>
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{variants.map((variant) => (
					<>
						<tr key={`${variant}-enabled`}>
							<td>
								<code>{variant}</code> (enabled)
							</td>
							{sizes.map((size) => (
								<td key={`${variant}-${size}-enabled`}>
									<IconButton variant={variant} size={size} ariaLabel="Add">
										add
									</IconButton>
								</td>
							))}
						</tr>
						<tr key={`${variant}-disabled`}>
							<td>
								<code>{variant}</code> (disabled)
							</td>
							{sizes.map((size) => (
								<td key={`${variant}-${size}-disabled`}>
									<IconButton
										variant={variant}
										size={size}
										isDisabled
										ariaLabel="Add"
									>
										add
									</IconButton>
								</td>
							))}
						</tr>
					</>
				))}
			</tbody>
		</table>
	),
} satisfies Story;

export const CustomTheme = {
	name: 'custom theme',
	args: {
		children: 'add',
		variant: 'primary',
		size: 'md',
		ariaLabel: 'Add',
		theme: {
			primary: {
				shared: {
					backgroundColor: semantic.colors.fill.coolPurpleWeak,
					color: semantic.colors.text.coolPurple,
					border: `2px solid ${semantic.colors.border.strong}`,
					hover: {
						backgroundColor: semantic.colors.fill.coolPurpleWeakHover,
						border: `2px solid ${semantic.colors.border.strong}`,
					},
					active: {
						backgroundColor: semantic.colors.fill.coolPurpleWeakPressed,
						border: `2px solid ${semantic.colors.border.strong}`,
					},
				},
			},
		},
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	name: 'dangerouslyOverrideCss',
	args: {
		children: 'add',
		variant: 'primary',
		size: 'md',
		ariaLabel: 'Add',
		dangerouslyOverrideCss: css`
			width: 100%;
			padding-inline: ${base.spacing['24Rem']};
		`,
	},
} satisfies Story;
