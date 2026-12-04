import React, { useContext } from 'react';
import {
	Dialog as ReactAriaDialog,
	DialogTrigger as ReactAriaDialogTrigger,
	Heading as ReactAriaHeading,
	Modal as ReactAriaModal,
	ModalOverlay as ReactAriaModalOverlay,
} from 'react-aria-components';
import { mergeDeep } from '../../util/mergeDeep';
import { AvatarButton } from '../AvatarButton/AvatarButton';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { StandThemeContext } from '../Stand/Stand';
import { defaultTypographyTheme, typographyStyles } from '../Typography/styles';
import {
	defaultDialogTheme,
	defaultModalTheme,
	dialogButtonsStyles,
	dialogContentStyles,
	dialogDismissStyles,
	dialogHeadingStyles,
	dialogStyles,
	modalOverlayStyles,
	modalStyles,
} from './styles';
import type {
	DialogButtonsProps,
	DialogContentProps,
	DialogDismissProps,
	DialogHeaderProps,
	DialogProps,
	DialogTriggerProps,
	ModalProps,
} from './types';

export const Modal = ({
	theme = {},
	children,
	dangerouslyOverrideCss,
	...props
}: ModalProps) => {
	const mergedTheme = mergeDeep(defaultModalTheme, theme);
	const globalTheme = useContext(StandThemeContext);

	return (
		<ReactAriaModalOverlay
			css={modalOverlayStyles(mergedTheme)}
			data-stand-theme={globalTheme.theme}
			data-stand-mode={globalTheme.mode}
			{...props}
		>
			<ReactAriaModal css={[modalStyles(mergedTheme), dangerouslyOverrideCss]}>
				{children}
			</ReactAriaModal>
		</ReactAriaModalOverlay>
	);
};

export const DialogTrigger = (props: DialogTriggerProps) => {
	return <ReactAriaDialogTrigger {...props} />;
};

const DialogRoot = ({
	children,
	dangerouslyOverrideCss,
	...props
}: DialogProps) => {
	const filteredChildren = React.Children.toArray(
		// React.Children.toArray doesn't accept a render-prop function; pass undefined if children is a function
		// In all cases anyway we'll be passing in component children and not a render-prop function, so this is just to satisfy the type checker
		typeof children === 'function' ? undefined : children,
	)
		.map((child) => {
			if (!React.isValidElement(child)) {
				return false;
			}

			switch (child.type) {
				case Dialog.Header:
				case Dialog.Buttons:
				case Dialog.Content:
				case Dialog.Dismiss:
					return child;
				default:
					return false;
			}
		})
		.filter((child) => child !== false);

	return (
		<ReactAriaDialog css={[dialogStyles(), dangerouslyOverrideCss]} {...props}>
			{filteredChildren}
		</ReactAriaDialog>
	);
};

const DialogHeader = ({
	variant = 'headingLg',
	element = 'h2',
	theme = {},
	dangerouslyOverrideCss,
	...props
}: DialogHeaderProps) => {
	const mergedTheme = mergeDeep(defaultDialogTheme.title, theme);
	return (
		<ReactAriaHeading
			{...props}
			// Set after the spread so consumers can't override them.
			// slot="title" makes the heading label the Dialog.
			slot="title"
			level={Number(element[1])}
			css={[
				typographyStyles(defaultTypographyTheme, { variant }),
				dialogHeadingStyles(mergedTheme),
				...(dangerouslyOverrideCss == null
					? []
					: Array.isArray(dangerouslyOverrideCss)
						? dangerouslyOverrideCss
						: [dangerouslyOverrideCss]),
			]}
		/>
	);
};

const DialogButtons = ({
	children,
	theme = {},
	dangerouslyOverrideCss,
	...props
}: DialogButtonsProps) => {
	const mergedTheme = mergeDeep(defaultDialogTheme.ctas, theme);
	const buttons = React.Children.toArray(children)
		.map((child) => {
			if (!React.isValidElement<{ slot?: string }>(child)) {
				return false;
			}

			switch (child.type) {
				case Button:
				case AvatarButton:
				case IconButton:
					return child;
				default:
					return false;
			}
		})
		.filter((child) => child !== false);

	return (
		<div
			css={[dialogButtonsStyles(mergedTheme), dangerouslyOverrideCss]}
			{...props}
		>
			{buttons}
		</div>
	);
};

const DialogContent = ({
	children,
	theme = {},
	dangerouslyOverrideCss,
	...props
}: DialogContentProps) => {
	const mergedTheme = mergeDeep(defaultDialogTheme.children, theme);
	return (
		<div
			css={[dialogContentStyles(mergedTheme), dangerouslyOverrideCss]}
			{...props}
		>
			{children}
		</div>
	);
};

const DialogDismiss = ({
	theme = {},
	size = 'lg',
	symbol = 'close',
	variant = 'tertiary',
	...props
}: DialogDismissProps) => {
	const mergedTheme = mergeDeep(defaultDialogTheme.dismiss, theme);
	return (
		<IconButton
			size={size}
			symbol={symbol}
			variant={variant}
			dangerouslyOverrideCss={dialogDismissStyles(mergedTheme)}
			slot="close"
			{...props}
		/>
	);
};

interface DialogCompound {
	(props: DialogProps): React.ReactElement;
	Header: (props: DialogHeaderProps) => React.ReactElement;
	Buttons: (props: DialogButtonsProps) => React.ReactElement;
	Content: (props: DialogContentProps) => React.ReactElement;
	Dismiss: (props: DialogDismissProps) => React.ReactElement;
}

export const Dialog: DialogCompound = Object.assign(DialogRoot, {
	Header: DialogHeader,
	Buttons: DialogButtons,
	Content: DialogContent,
	Dismiss: DialogDismiss,
});
