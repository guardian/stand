import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { mergeDeep } from '../../util/mergeDeep';
import { AlertBanner } from '../AlertBanner/AlertBanner';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import {
	SegmentedControl,
	SegmentedControlItem,
} from '../SegmentedControl/SegmentedControl';
import {
	alertBannerContentsStyle,
	centeredStyle,
	defaultHtmlPreviewLoaderTheme,
	htmlPreviewLoaderStyles,
	iframeStyle,
	loadingIconStyle,
	previewColumnStyle,
	reloadButtonStyle,
	spinAnimationStyle,
} from './styles';
import type { HtmlPreviewProps } from './types';

const defaultWidthOptions = [320, 375, 425, 650];

const preventLinkNavigation = (event: Event) => {
	// the target belongs to the iframe's realm, so `instanceof Element` is unreliable
	const target = event.target as Partial<Element> | null;
	if (target?.closest?.('a')) {
		event.preventDefault();
	}
};

// each srcDoc load creates a new document, so old listeners are discarded with it
const blockLinksOnLoad = (event: SyntheticEvent<HTMLIFrameElement>) => {
	const doc = event.currentTarget.contentDocument;
	doc?.addEventListener('click', preventLinkNavigation);
	doc?.addEventListener('auxclick', preventLinkNavigation);
};

export const HtmlPreview = ({
	html,
	isLoading = false,
	errorMessage,
	attemptLoad,
	minHeight = 600,
	widthOptions = defaultWidthOptions,
	defaultWidth = 650,
	frameBackground = 'white',
	allowReloading = false,
	iframeRef,
	blockLinks = true,
	dangerouslyOverrideCss,
	theme,
}: HtmlPreviewProps) => {
	const mergedTheme = mergeDeep(defaultHtmlPreviewLoaderTheme, theme ?? {});
	const [frameWidth, setFrameWidth] = useState(defaultWidth);
	const showReloadButton =
		allowReloading && !errorMessage && !isLoading && !!attemptLoad;

	return (
		<div
			css={[htmlPreviewLoaderStyles(mergedTheme), dangerouslyOverrideCss]}
			style={{ minHeight }}
		>
			<div css={previewColumnStyle(mergedTheme)}>
				{widthOptions.length > 0 && (
					<SegmentedControl
						aria-label="Preview width"
						selectedKey={frameWidth}
						onSelectionChange={(key) => setFrameWidth(Number(key))}
					>
						{widthOptions.map((width) => (
							<SegmentedControlItem key={width} id={width}>
								{width}
							</SegmentedControlItem>
						))}
					</SegmentedControl>
				)}

				{html && (
					<iframe
						ref={iframeRef}
						onLoad={blockLinks ? blockLinksOnLoad : undefined}
						sandbox="allow-same-origin"
						style={{
							minWidth: frameWidth,
							maxWidth: frameWidth,
							background: frameBackground,
						}}
						css={iframeStyle(isLoading || !!errorMessage)}
						title="preview"
						srcDoc={html}
					/>
				)}
			</div>

			{showReloadButton && (
				<div css={reloadButtonStyle(mergedTheme)}>
					<Button
						icon="refresh"
						size="md"
						variant="primary"
						onPress={attemptLoad}
					>
						reload
					</Button>
				</div>
			)}

			{isLoading && (
				<div css={centeredStyle()}>
					<Icon
						css={loadingIconStyle(mergedTheme)}
						symbol="progress_activity"
						dangerouslyOverrideCss={spinAnimationStyle()}
					/>
				</div>
			)}

			{errorMessage && (
				<div css={centeredStyle()}>
					<AlertBanner showIcon={true} level="error">
						<div css={alertBannerContentsStyle()}>
							{errorMessage}
							{attemptLoad && (
								<Button
									icon="refresh"
									size="sm"
									variant="secondary"
									onPress={attemptLoad}
								>
									retry
								</Button>
							)}
						</div>
					</AlertBanner>
				</div>
			)}
		</div>
	);
};
