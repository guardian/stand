import type { SerializedStyles } from '@emotion/react';
import { css } from '@emotion/react';
import { component } from '../../terrazzo/build/stand';
import type { DeepPartial, Prettify } from '../../util/types';

export type TemplateComponentTheme = Prettify<
	typeof component.templateComponent
>;
export type PartialTemplateComponentTheme = Prettify<
	DeepPartial<TemplateComponentTheme>
>;
export const defaultTemplateComponentTheme: TemplateComponentTheme =
	component.templateComponent;

export const templateComponentStyles = (
	theme: TemplateComponentTheme,
): SerializedStyles => {
	return css`
		background-color: ${theme.color.background};
		color: ${theme.color.text};
	`;
};
