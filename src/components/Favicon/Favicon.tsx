import { useState } from 'react';
import { mergeDeep } from '../../util/mergeDeep';
import { Icon } from '../Icon/Icon';
import {
	defaultFaviconTheme,
	faviconImageStyles,
	faviconStyles,
	faviconTypographyStyles,
} from './styles';
import type { FaviconProps } from './types';

export const Favicon = ({
	letter,
	icon,
	src,
	alt,
	inverse = false,
	theme,
	dangerouslyOverrideCss,
}: FaviconProps) => {
	const mergedTheme = mergeDeep(defaultFaviconTheme, theme ?? {});

	const [imageError, setImageError] = useState(false);

	const handleImageError = () => {
		setImageError(true);
	};

	const displayLetter = letter?.slice(0, 1).toUpperCase() ?? '';

	if (src && !imageError) {
		return (
			<div css={[faviconStyles(mergedTheme, inverse), dangerouslyOverrideCss]}>
				<img
					src={src}
					alt={alt}
					title={alt}
					onError={handleImageError}
					css={faviconImageStyles}
				/>
			</div>
		);
	}
	if (letter || imageError) {
		return (
			<div
				css={[
					faviconStyles(mergedTheme, inverse),
					faviconTypographyStyles(mergedTheme, inverse),
					dangerouslyOverrideCss,
				]}
			>
				{displayLetter}
			</div>
		);
	}
	if (icon) {
		return (
			<div css={[faviconStyles(mergedTheme, inverse), dangerouslyOverrideCss]}>
				<Icon fill={mergedTheme.color.text}>{icon}</Icon>
			</div>
		);
	}

	return null;
};
