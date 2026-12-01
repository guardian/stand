import type { CSSProperties, Ref } from 'react';
import type { DefaultProps } from '../../util/types';
import type { HtmlPreviewLoaderTheme } from './styles';

type CommonProps = {
	minHeight?: number;
	widthOptions?: number[];
	defaultWidth?: number;
	frameBackground?: CSSProperties['background'];
	allowReloading?: boolean;
	/**
	 * Ref to the preview iframe element. The iframe is sandboxed with
	 * `allow-same-origin` (but not `allow-scripts`), so the parent can access
	 * `contentWindow` / `contentDocument`, e.g. to scroll the content.
	 */
	iframeRef?: Ref<HTMLIFrameElement>;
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
