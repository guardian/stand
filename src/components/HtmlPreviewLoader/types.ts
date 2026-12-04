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
	/**
	 * Prevents clicks (including middle clicks) on links inside the preview
	 * from navigating the iframe, which would otherwise replace the previewed
	 * content. The sandbox already blocks popups and top-level navigation, but
	 * not the iframe navigating itself. Defaults to `true`; set to `false` to
	 * allow links to navigate the frame.
	 * Not supported in WebKit/Safari, which doesn't run event listeners on
	 * documents in a sandboxed iframe without `allow-scripts`.
	 */
	blockLinks?: boolean;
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
