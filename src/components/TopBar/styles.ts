import type { SerializedStyles } from '@emotion/react';
import { css } from '@emotion/react';
import { component } from '../../terrazzo/build/stand';
import { type Breakpoint, from, until } from '../../terrazzo/utils/mq';
import type { TopBarProps } from '../../TopBar';
import type { DeepPartial, Prettify } from '../../util/types';

export type TopBarTheme = Prettify<typeof component.topBar>;
export type PartialTopBarTheme = Prettify<DeepPartial<TopBarTheme>>;

export const defaultTopBarTheme: TopBarTheme = component.topBar;

export const topBarStyles = (
	theme: TopBarTheme,
	{ variant }: Required<Pick<TopBarProps, 'variant'>>,
): SerializedStyles => {
	return css`
		background-color: ${theme[variant].backgroundColor};
		height: ${theme.shared.height};
		border-top: ${theme.shared.borderTop};
		border-right: ${theme.shared.borderRight};
		border-bottom: ${theme.shared.borderBottom};
		border-left: ${theme.shared.borderLeft};
		display: flex;
		justify-content: flex-start;
	`;
};

export const topBarContainerStyles = ({
	collapseBelow,
	showUntil,
}: {
	collapseBelow?: Breakpoint;
	showUntil?: Breakpoint;
} = {}): SerializedStyles => {
	return css`
		display: flex;

		${
			collapseBelow &&
			css`
				${until[collapseBelow]} {
					display: none;
				}
			`
		}

		${
			showUntil &&
			css`
				${from[showUntil]} {
					display: none;
				}
			`
		}
	`;
};

export const topBarSpacerStyles = (): SerializedStyles => {
	return css`
		margin-left: auto;
	`;
};

export const topBarCollapsedNavMenuButtonStyles = (
	theme: TopBarTheme,
	{ variant }: Required<Pick<TopBarProps, 'variant'>>,
	menuOpen?: boolean,
): SerializedStyles => {
	return css`
		margin: ${theme.collapsedNavMenu.button.margin};
		padding: ${theme.collapsedNavMenu.button.padding};
		color: ${theme[variant].collapsedNavMenu.button.color};
		background: ${theme.collapsedNavMenu.button.background};
		border: ${theme.collapsedNavMenu.button.border};
		cursor: pointer;

		&[data-hovered] {
			background-color: ${
				theme[variant].collapsedNavMenu.button.hovered.backgroundColor
			};
		}

		${
			menuOpen &&
			css`
				background-color: ${theme[variant].collapsedNavMenu.button.active.backgroundColor};
			`
		}
	`;
};

export const topBarCollapsedNavMenuPopoverStyles = (
	theme: TopBarTheme,
	{ variant }: Required<Pick<TopBarProps, 'variant'>>,
): SerializedStyles => {
	return css`
		background-color: ${theme[variant].backgroundColor};
		border-left: ${theme.collapsedNavMenu.popover.border};
		border-right: ${theme.collapsedNavMenu.popover.border};
	`;
};
