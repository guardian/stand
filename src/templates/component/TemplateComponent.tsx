import { mergeDeep } from '../../util/mergeDeep';
import {
	defaultTemplateComponentTheme,
	templateComponentStyles,
} from './styles';
import type { TemplateComponentProps } from './types';

export const TemplateComponent = ({
	theme = {},
	...props
}: TemplateComponentProps) => {
	const mergedTheme = mergeDeep(defaultTemplateComponentTheme, theme);

	return (
		<div
			css={[templateComponentStyles(mergedTheme), props.dangerouslyOverrideCss]}
			{...props}
		>
			<p>template component</p>
			<p>{props.message ?? 'hello world'}</p>
		</div>
	);
};
