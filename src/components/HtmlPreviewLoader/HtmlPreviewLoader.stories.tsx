import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { articleEmail } from './fixtures/article';
import { BreakingNewsAustralia_Red_2_email } from './fixtures/breakingNews';
import { HtmlPreviewLoader } from './HtmlPreviewLoader';

const meta = {
	title: 'Stand/Shareable non-Design System Components/HtmlPreviewLoader',
	component: HtmlPreviewLoader,
	parameters: {},
} satisfies Meta<typeof HtmlPreviewLoader>;

type Story = StoryObj<typeof HtmlPreviewLoader>;

const delay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

const fetchBreakingNewsHtml = async () => {
	await delay();
	return Promise.resolve(BreakingNewsAustralia_Red_2_email);
};
const fetchArticleHtml = async () => {
	await delay();
	return Promise.resolve(articleEmail);
};
const failToFetch = async () => {
	await delay();
	return Promise.reject(new Error('Could not fetch preview'));
};

export const Default = {
	args: {
		fetchHtml: fetchBreakingNewsHtml,
	},
} satisfies Story;

export const WithReloadButton = {
	args: {
		fetchHtml: fetchBreakingNewsHtml,
		allowReloading: true,
	},
} satisfies Story;

export const WithCustomWidthOptions = {
	args: {
		fetchHtml: fetchArticleHtml,
		widthOptions: [200, 400],
		defaultWidth: 400,
	},
} satisfies Story;

export const WithoutWidthOptions = {
	args: {
		fetchHtml: fetchBreakingNewsHtml,
		widthOptions: [],
		defaultWidth: 500,
	},
} satisfies Story;

export const Loading = {
	args: {
		fetchHtml: () => {
			return new Promise<string>(() => {});
		},
	},
} satisfies Story;

export const WithError = {
	args: {
		fetchHtml: failToFetch,
	},
} satisfies Story;

export const CustomTheme = {
	args: {
		fetchHtml: fetchBreakingNewsHtml,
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

export const DangerouslyOverrideCss = {
	args: {
		fetchHtml: fetchBreakingNewsHtml,
		dangerouslyOverrideCss: css`
			margin: 0 auto;
			max-width: 700px;
			border: 4px dotted ${semantic.colors.border.strong};
			padding: 5px;
		`,
	},
} satisfies Story;

export default meta;
