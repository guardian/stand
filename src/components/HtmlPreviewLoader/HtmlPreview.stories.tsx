import type { Meta, StoryObj } from '@storybook/react-vite';
import { articleEmail } from './fixtures/article';
import { HtmlPreview } from './HtmlPreview';

const meta = {
	title: 'Stand/Shareable non-Design System Components/Components/HtmlPreview',
	component: HtmlPreview,
	parameters: {},
} satisfies Meta<typeof HtmlPreview>;

type Story = StoryObj<typeof HtmlPreview>;

export const Default = {
	args: {
		html: articleEmail,
	},
} satisfies Story;

export const Loading = {
	args: {
		isLoading: true,
	},
} satisfies Story;

export const Reloading = {
	args: {
		html: articleEmail,
		isLoading: true,
	},
} satisfies Story;

export const WithError = {
	args: {
		errorMessage: 'failed to load',
	},
} satisfies Story;

export const WithContentAndError = {
	args: {
		html: articleEmail,
		errorMessage: 'failed to load',
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		html: articleEmail,
		theme: {
			shared: {
				color: {
					background: 'skyblue',
				},
			},
			paddingBottom: '20px',
			borderColor: 'lime',
		},
	},
} satisfies Story;

export default meta;
