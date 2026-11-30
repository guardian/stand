import type { CSSProperties } from 'react';
import type { DefaultProps } from '../../util/types';
import type { HtmlPreviewLoaderTheme } from './styles';

type CommonProps = {
	minHeight?: number;
	widthOptions?: number[];
	defaultWidth?: number;
	frameBackground?: CSSProperties['background'];
	/** Accessible title for the preview iframe. */
	title?: string;
	allowReloading?: boolean;
};

export type HtmlPreviewLoaderProps = DefaultProps<HtmlPreviewLoaderTheme> &
	CommonProps & {
		fetchHtml: { (): Promise<string> };
	};

export type HtmlPreviewProps = DefaultProps<HtmlPreviewLoaderTheme> &
	CommonProps & {
		html?: string;
		isLoading?: boolean;
		errorMessage?: string;
		attemptLoad?: { (): void };
	};
