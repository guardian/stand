import type { SerializedStyles } from '@emotion/react';
import { css } from '@emotion/react';
import {
	componentSegmentedControl,
	type ComponentSegmentedControl,
} from '../../styleD/build/typescript/component/segmentedControl';
import { convertTypographyToEmotionStringStyle } from '../../styleD/utils/semantic/typography';
import type { DeepPartial, Prettify } from '../../util/types';
import type { SegmentedControlProps } from './types';

export type SegmentedControlTheme = Prettify<ComponentSegmentedControl>;
export type PartialSegmentedControlTheme = Prettify<
	DeepPartial<ComponentSegmentedControl>
>;
export const defaultSegmentedControlTheme: SegmentedControlTheme =
	componentSegmentedControl;

export const segmentedControlStyles = (
	theme: SegmentedControlTheme,
): SerializedStyles => css`
	display: inline-flex;
	align-items: stretch;
	border-radius: ${theme.group.borderRadius};
	background-color: ${theme.group.backgroundColor};
`;

export const segmentedControlItemStyles = (
	theme: SegmentedControlTheme,
	{ size }: Required<Pick<SegmentedControlProps, 'size'>>,
): SerializedStyles => css`
	appearance: none;
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	position: relative;
	margin: 0;
	height: ${theme.item[size].height};
	padding: 0
		calc(${theme.item[size].paddingInline} - ${theme.item.shared.borderWidth});
	border: ${theme.item.shared.borderWidth} solid
		${theme.item.shared.borderColor};
	border-inline-color: transparent;
	border-radius: 0;
	background-color: ${theme.group.backgroundColor};
	color: ${theme.item.shared.color};
	${convertTypographyToEmotionStringStyle(theme.item[size].typography)}
	line-height: ${theme.item.shared.lineHeight};
	white-space: nowrap;
	cursor: pointer;

	&:first-child {
		border-inline-start-color: ${theme.item.shared.borderColor};
		border-start-start-radius: ${theme.group.borderRadius};
		border-end-start-radius: ${theme.group.borderRadius};
	}

	&:last-child {
		border-inline-end-color: ${theme.item.shared.borderColor};
		border-start-end-radius: ${theme.group.borderRadius};
		border-end-end-radius: ${theme.group.borderRadius};
	}

	&:not(:last-child)::after {
		content: '';
		position: absolute;
		inset-block: calc(
			${theme.item[size].separatorInset} - ${theme.item.shared.borderWidth}
		);
		inset-inline-end: 0;
		border-inline-end: ${theme.item.shared.borderWidth} solid
			${theme.item.shared.borderColor};
		pointer-events: none;
	}

	&[data-selected]::after,
	&:has(+ [data-selected])::after {
		display: none;
	}

	&[data-hovered] {
		background-color: ${theme.item.shared.hover.backgroundColor};
	}

	&[data-pressed] {
		background-color: ${theme.item.shared.pressed.backgroundColor};
	}

	&[data-selected] {
		z-index: 1;
		background-color: ${theme.item.shared.selected.backgroundColor};
		border-color: ${theme.item.shared.selected.borderColor};
		color: ${theme.item.shared.selected.color};
	}

	&[data-selected][data-hovered] {
		background-color: ${theme.item.shared.selected.hover.backgroundColor};
	}

	&[data-selected][data-pressed] {
		background-color: ${theme.item.shared.selected.pressed.backgroundColor};
	}

	&[data-focus-visible] {
		z-index: 2;
		outline: ${theme.item.shared.focusVisible.outlineWidth} solid
			${theme.item.shared.focusVisible.outlineColor};
		outline-offset: ${theme.item.shared.focusVisible.outlineOffset};
	}

	@media (forced-colors: active) {
		&[data-selected] {
			border-color: Highlight;
			color: Highlight;
		}

		&[data-focus-visible] {
			outline-color: Highlight;
		}
	}
`;
