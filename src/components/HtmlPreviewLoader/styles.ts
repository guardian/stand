import type { SerializedStyles } from '@emotion/react';
import { css, keyframes } from '@emotion/react';
import {
	componentHtmlPreviewLoader,
	type ComponentHtmlPreviewLoader,
} from '../../styleD/build/typescript/component/htmlPreviewLoader';
import type { DeepPartial, Prettify } from '../../util/types';

export type HtmlPreviewLoaderTheme = Prettify<ComponentHtmlPreviewLoader>;
export type PartialHtmlPreviewLoaderTheme = Prettify<
	DeepPartial<HtmlPreviewLoaderTheme>
>;
export const defaultHtmlPreviewLoaderTheme: HtmlPreviewLoaderTheme =
	componentHtmlPreviewLoader;

export const htmlPreviewLoaderStyles = (
	theme: HtmlPreviewLoaderTheme,
): SerializedStyles => {
	return css`
		background-color: ${theme.shared.color.background};
		color: ${theme.shared.color.text};
		padding-top: ${theme.paddingTop};
		padding-bottom: ${theme.paddingBottom};
		padding-left: ${theme.paddingLeft};
		padding-right: ${theme.paddingRight};
		border-color: ${theme.borderColor};
		border-style: ${theme.borderStyle};
		border-width: ${theme.borderWidth};
		display: flex;
		justify-content: flex-start;
		overflow-x: auto;
		position: relative;
	`;
};

export const previewColumnStyle = ({
	gap,
}: HtmlPreviewLoaderTheme): SerializedStyles => {
	return css`
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex: 1 0 auto;
		width: 100%;
		min-width: fit-content;
		gap: ${gap};
	`;
};

export const iframeStyle = (isNotLoaded: boolean): SerializedStyles => {
	return css`
		border: none;
		flex: 1;
		align-self: flex-start;
		margin-inline: auto;
		transition: filter 0.25s;
		${
			isNotLoaded
				? `
			filter: blur(3px);
			pointer-events: none;	
		`
				: ''
		}
	`;
};

export const reloadButtonStyle = ({
	paddingBottom,
	paddingRight,
}: HtmlPreviewLoaderTheme): SerializedStyles => {
	return css`
		position: absolute;
		bottom: ${paddingBottom};
		right: ${paddingRight};
	`;
};

export const loadingIconStyle = ({
	loadingIcon,
}: HtmlPreviewLoaderTheme): SerializedStyles => {
	return css`
		font-size: ${loadingIcon.size};
		color: ${loadingIcon.color};
	`;
};

export const spinAnimationStyle = (): SerializedStyles => {
	const spin = keyframes({
		from: { transform: 'rotate(0deg)' },
		to: { transform: 'rotate(360deg)' },
	});

	return css`
		animation: ${spin} 1s linear infinite;
	`;
};

export const centeredStyle = (): SerializedStyles => {
	return css`
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translateX(-50%) translateY(-50%);
	`;
};

export const alertBannerContentsStyle = (): SerializedStyles => {
	return css`
		display: flex;
		gap: 10px;
		align-items: center;
	`;
};
