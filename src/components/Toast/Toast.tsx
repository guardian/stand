import { useContext } from 'react';
import {
	Text as ReactAriaText,
	UNSTABLE_Toast as ReactAriaToast,
	UNSTABLE_ToastContent as ReactAriaToastContent,
	UNSTABLE_ToastQueue as ReactAriaToastQueue,
	UNSTABLE_ToastRegion as ReactAriaToastRegion,
} from 'react-aria-components';
import { Icon } from '../../Icon';
import { IconButton } from '../../IconButton';
import { mergeDeep } from '../../util/mergeDeep';
import { StandThemeContext } from '../Stand/Stand';
import {
	defaultToastTheme,
	toastAdditionalInfoStyles,
	toastContentStyles,
	toastDescriptionStyles,
	toastDismissStyles,
	toastIconStyles,
	toastMediaStyles,
	toastRegionStyles,
	toastStyles,
	toastSubjectStyles,
	toastTitleStyles,
} from './styles';
import type {
	ToastContent,
	ToastLevel,
	ToastProps,
	ToastRegionProps,
} from './types';

export const ToastQueue = ReactAriaToastQueue;
export const toastQueue = new ToastQueue<ToastContent>();

const defaultIcons: Record<ToastLevel, NonNullable<ToastContent['icon']>> = {
	error: 'warning',
	warning: 'flag',
	success: 'sentiment_satisfied',
	information: 'info',
};

const mergeToastTheme = (theme: ToastProps['theme']) =>
	mergeDeep(structuredClone(defaultToastTheme), theme ?? {});

export function ToastRegion({
	queue = toastQueue,
	toastProps,
	className,
	...props
}: ToastRegionProps) {
	const mergedTheme = mergeToastTheme(toastProps?.theme);
	const globalTheme = useContext(StandThemeContext);

	return (
		<ReactAriaToastRegion
			queue={queue}
			css={toastRegionStyles(mergedTheme)}
			className={className}
			data-stand-theme={globalTheme.theme}
			data-stand-mode={globalTheme.mode}
			{...props}
		>
			{({ toast }) => <Toast toast={toast} {...toastProps} />}
		</ReactAriaToastRegion>
	);
}

export function Toast({
	toast,
	theme = {},
	dangerouslyOverrideCss,
	className,
	...props
}: ToastProps) {
	const mergedTheme = mergeToastTheme(theme);
	const {
		level,
		title,
		subject,
		additionalInfo,
		thumbnail,
		showIcon = false,
		icon = defaultIcons[level],
		dismissButtonProps,
	} = toast.content;
	const hasIcon = showIcon && !thumbnail;
	const hasLeadingVisual = Boolean(thumbnail) || hasIcon;
	const {
		dangerouslyOverrideCss: dismissDangerouslyOverrideCss,
		...remainingDismissButtonProps
	} = dismissButtonProps ?? {};

	return (
		<ReactAriaToast
			toast={toast}
			css={[
				toastStyles(mergedTheme, {
					hasLeadingVisual,
					level,
				}),
				dangerouslyOverrideCss,
			]}
			className={className}
			{...props}
		>
			{thumbnail ? (
				<div css={toastMediaStyles(mergedTheme)}>{thumbnail}</div>
			) : hasIcon ? (
				<Icon
					size="md"
					dangerouslyOverrideCss={toastIconStyles(mergedTheme, { level })}
				>
					{icon}
				</Icon>
			) : null}
			<ReactAriaToastContent css={toastContentStyles(mergedTheme)}>
				<ReactAriaText slot="title" css={toastTitleStyles(mergedTheme)}>
					{title}
				</ReactAriaText>
				<ReactAriaText
					slot="description"
					css={toastDescriptionStyles(mergedTheme)}
				>
					<span css={toastSubjectStyles(mergedTheme)}>{subject}</span>
					{additionalInfo !== undefined && additionalInfo !== null ? (
						<span css={toastAdditionalInfoStyles(mergedTheme)}>
							{additionalInfo}
						</span>
					) : null}
				</ReactAriaText>
			</ReactAriaToastContent>
			<IconButton
				slot="close"
				variant="tertiary"
				size="xs"
				symbol="close"
				ariaLabel="Dismiss notification"
				{...remainingDismissButtonProps}
				dangerouslyOverrideCss={
					dismissDangerouslyOverrideCss
						? [
								toastDismissStyles(),
								...(Array.isArray(dismissDangerouslyOverrideCss)
									? dismissDangerouslyOverrideCss
									: [dismissDangerouslyOverrideCss]),
							]
						: toastDismissStyles()
				}
			/>
		</ReactAriaToast>
	);
}
