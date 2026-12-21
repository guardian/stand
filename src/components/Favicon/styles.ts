import type { SerializedStyles } from '@emotion/react';
import { css } from '@emotion/react';
import { component } from '../../terrazzo/build/stand';
import type { DeepPartial, Prettify } from '../../util/types';
import { convertTypographyToEmotionStringStyle } from '../../utils';

export type FaviconTheme = Prettify<(typeof component)['favicon']>;
export type PartialFaviconTheme = Prettify<DeepPartial<FaviconTheme>>;
export const defaultFaviconTheme: FaviconTheme = component.favicon;

export const faviconStyles = (
	theme: FaviconTheme,
	inverse: boolean,
): SerializedStyles => {
	return css`
		background-color: ${inverse ? theme.color.backgroundInverse : theme.color.background};
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: ${theme.size};
		height: ${theme.size};
		user-select: none;
	`;
};

export const faviconTypographyStyles = (
	theme: FaviconTheme,
	inverse: boolean,
): SerializedStyles => {
	return css`
		color: ${inverse ? theme.color.textInverse : theme.color.text};
		${convertTypographyToEmotionStringStyle(theme.typography)}
	`;
};

export const faviconImageStyles = css`
	width: 100%;
	height: 100%;
	object-fit: cover;
`;
