import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { articleEmail } from './fixtures/article';
import { HtmlPreview } from './HtmlPreview';

const meta = {
	title: 'Stand/Shareable non-Design System Components/Components/HtmlPreview',
	component: HtmlPreview,
	parameters: {},
} satisfies Meta<typeof HtmlPreview>;

const htmlWithLinks = `<div style="font-family: sans-serif; padding: 16px;">
	<p>Clicking these links does not navigate the preview by default.</p>
	<p><a href="https://www.theguardian.com">A link</a></p>
	<p><a href="https://www.theguardian.com"><strong>A link containing nested elements</strong></a></p>
</div>`;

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

export const WithLinks = {
	args: {
		html: htmlWithLinks,
	},
} satisfies Story;

export const WithLinksNotBlocked = {
	args: {
		html: htmlWithLinks,
		blockLinks: false,
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		html: articleEmail,
		theme: {
			shared: {
				color: {
					background: semantic.colors.fill.blueWeak,
				},
			},
			paddingBottom: '20px',
		},
	},
} satisfies Story;

export default meta;
