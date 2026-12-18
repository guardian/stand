import React from 'react';
import {
	Button as ReactAriaButton,
	DialogTrigger as ReactAriaDialogTrigger,
	Popover as ReactAriaPopover,
} from 'react-aria-components';
import { AvatarButton } from '../../AvatarButton';
import { AvatarLink } from '../../AvatarLink';
import type { TopBarToolNameProps } from '../../TopBar';
import { mergeDeep } from '../../util/mergeDeep';
import { useResize } from '../../util/useResize';
import { Avatar } from '../Avatar/Avatar';
import { Icon } from '../Icon/Icon';
import type { TopBarTheme } from './styles';
import {
	defaultTopBarTheme,
	topBarCollapsedNavMenuButtonStyles,
	topBarCollapsedNavMenuPopoverStyles,
	topBarContainerStyles,
	topBarSpacerStyles,
	topBarStyles,
} from './styles';
import { TopBarItem } from './TopBarItem/TopBarItem';
import type { TopBarItemProps } from './TopBarItem/types';
import { TopBarNavigation } from './TopBarNavigation/TopBarNavigation';
import type { TopBarNavigationProps } from './TopBarNavigation/types';
import { TopBarToolName } from './TopBarToolName/TopBarToolName';
import type { TopBarProps } from './types';

function TopBarSide({
	children,
	alignment,
	theme,
	inverse,
}: {
	children: TopBarProps['children'];
	alignment: 'left' | 'right';
	theme?: TopBarTheme;
	inverse?: boolean;
}) {
	const items: React.ReactElement[] = [];

	React.Children.forEach(children, (child, i) => {
		if (!React.isValidElement(child)) {
			return;
		}

		if (child.type === TopBarItem) {
			items.push(
				React.cloneElement(child as React.ReactElement<TopBarItemProps>, {
					key: `${child.key}-${i}`,
					theme: theme?.item,
					alignment,
				}),
			);
		}

		if (child.type === TopBarNavigation) {
			items.push(
				React.cloneElement(child as React.ReactElement<TopBarNavigationProps>, {
					key: `${child.key}-${i}`,
					theme: theme?.navigation,
					inverse,
					alignment,
				}),
			);
		}
	});

	return <>{items}</>;
}

export function TopBarContainerRight({
	children,
	theme,
	inverse,
}: {
	children: TopBarProps['children'];
	theme?: TopBarTheme;
	inverse?: boolean;
}) {
	return (
		<TopBarSide alignment="right" theme={theme} inverse={inverse}>
			{children}
		</TopBarSide>
	);
}

export function TopBarContainerLeft({
	children,
	theme,
	inverse,
}: {
	children: TopBarProps['children'];
	theme?: TopBarTheme;
	inverse?: boolean;
}) {
	return (
		<TopBarSide alignment="left" theme={theme} inverse={inverse}>
			{children}
		</TopBarSide>
	);
}

export function TopBar({
	children,
	collapseBelow = {
		toolName: 'lg',
		containerLeft: 'lg',
	},
	variant = 'neutral',
	theme = {},
	dangerouslyOverrideCss,
	className,
	navAriaLabel = 'Top bar',
	offset = 1,
	containerPadding = 0,
	...props
}: TopBarProps) {
	const [menuOpen, setMenuOpen] = React.useState(false);
	const buttonRef = React.useRef<HTMLButtonElement>(null);
	const mergedTheme = mergeDeep(defaultTopBarTheme, theme);

	let leftSide: React.ReactElement | null | undefined;
	let rightSide: React.ReactElement | null | undefined;
	let toolName: React.ReactElement | null | undefined;
	let avatar: React.ReactElement | null | undefined;

	React.Children.forEach(children, (child) => {
		if (!React.isValidElement(child)) {
			return;
		}

		/**
		 * Accepts a tool name that will always be rendered on the left hand side
		 */
		if (child.type === TopBarToolName) {
			toolName ??= React.cloneElement(
				child as React.ReactElement<TopBarToolNameProps>,
				{
					theme: mergedTheme.toolName,
					collapseBelow: collapseBelow.toolName,
					inverse: variant === 'accent',
				},
			);
		}

		/**
		 * Accepts an avatar that will always be rendered on the right hand side, within an item for styling
		 */
		if (
			child.type === Avatar ||
			child.type === AvatarLink ||
			child.type === AvatarButton
		) {
			avatar ??= (
				<TopBarItem theme={mergedTheme.item} alignment="right">
					{child}
				</TopBarItem>
			);
		}

		/**
		 * Other items must be defined as part of the LHS or RHS
		 */
		if (child.type === TopBarContainerLeft) {
			leftSide ??= React.cloneElement(
				child as React.ReactElement<{
					theme?: TopBarTheme;
					inverse?: boolean;
				}>,
				{ theme: mergedTheme, inverse: variant === 'accent' },
			);
		}
		if (child.type === TopBarContainerRight) {
			rightSide ??= React.cloneElement(
				child as React.ReactElement<{
					theme?: TopBarTheme;
					inverse?: boolean;
				}>,
				{ theme: mergedTheme, inverse: variant === 'accent' },
			);
		}
	});

	const leftSideMenuItems: React.ReactElement[] = [];

	if (leftSide) {
		React.Children.forEach(
			(leftSide as React.ReactElement<{ children?: React.ReactNode }>).props
				.children as React.ReactElement[],
			(child) => {
				if (!React.isValidElement(child)) {
					return;
				}

				if (child.type === TopBarNavigation) {
					leftSideMenuItems.push(
						React.cloneElement(
							child as React.ReactElement<TopBarNavigationProps>,
							{
								theme: mergedTheme.navigation,
								alignment: 'left',
								inverse: variant === 'accent',
								_menuOpen: menuOpen,
							},
						),
					);
				}

				if (child.type === TopBarItem) {
					leftSideMenuItems.push(
						React.cloneElement(child as React.ReactElement<TopBarItemProps>, {
							theme: mergedTheme.item,
							alignment: 'left',
							_menuOpen: menuOpen,
						}),
					);
				}
			},
		);
	}

	useResize(() => {
		if (menuOpen) {
			setMenuOpen(false);
		}
	});

	return (
		<div
			css={[topBarStyles(mergedTheme, { variant }), dangerouslyOverrideCss]}
			className={className}
			{...props}
		>
			{/* LHS */}
			{leftSideMenuItems.length > 0 && (
				<nav
					aria-label={navAriaLabel}
					css={topBarContainerStyles({
						showUntil: collapseBelow.containerLeft,
					})}
				>
					<ReactAriaDialogTrigger
						isOpen={menuOpen}
						onOpenChange={(isOpen) => {
							setMenuOpen(isOpen);
						}}
					>
						<ReactAriaButton
							aria-label="Navigation Menu"
							ref={buttonRef}
							css={topBarCollapsedNavMenuButtonStyles(mergedTheme, menuOpen)}
						>
							<TopBarItem
								alignment="left"
								size="sm"
								theme={mergedTheme.item}
								aria-label="Navigation Menu"
							>
								<Icon
									fill={mergedTheme.collapsedNavMenu.button.color}
									size="lg"
								>
									{menuOpen ? 'close' : 'menu'}
								</Icon>
							</TopBarItem>
						</ReactAriaButton>
						<ReactAriaPopover
							css={topBarCollapsedNavMenuPopoverStyles(mergedTheme)}
							offset={offset}
							containerPadding={containerPadding}
							shouldFlip={false}
						>
							{leftSideMenuItems}
						</ReactAriaPopover>
					</ReactAriaDialogTrigger>
				</nav>
			)}
			<div css={topBarContainerStyles()}>{toolName}</div>
			<nav
				aria-label={navAriaLabel}
				css={topBarContainerStyles({
					collapseBelow: collapseBelow.containerLeft,
				})}
			>
				{leftSide}
			</nav>
			{/* RHS - topBarSpacerStyles pushes content to the right */}
			<div css={[topBarSpacerStyles(), topBarContainerStyles()]}>
				{rightSide}
			</div>
			<div css={topBarContainerStyles()}>{avatar}</div>
		</div>
	);
}
