import { mergeDeep } from '../../util/mergeDeep';
import {
	defaultTemplateComponentTheme,
	templateComponentStyles,
} from './styles';
import type { TemplateComponentProps } from './types';

export const TemplateComponent = ({
	theme = {},
	dangerouslyOverrideCss,
	message,
	...props
}: TemplateComponentProps) => {
	const mergedTheme = mergeDeep(defaultTemplateComponentTheme, theme);

	return (
		<div
			css={[templateComponentStyles(mergedTheme), dangerouslyOverrideCss]}
			{...props}
		>
			<p>template component</p>
			<p>{message ?? 'hello world'}</p>
		</div>
	);
};
