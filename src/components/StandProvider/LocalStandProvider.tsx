import type { ReactNode } from 'react';
import type { Mode, Theme, Typography } from '../../terrazzo/themes';
import {
	getStandScopeAttributes,
	StandThemeContext,
	useStandTheme,
} from './context';

export type LocalStandProviderProps = {
	/** Colour theme. Inherits from the nearest provider when omitted. */
	theme?: Theme;
	/** Colour mode. Inherits from the nearest provider when omitted. */
	mode?: Mode;
	/** Typography density. Inherits from the nearest provider when omitted. */
	typography?: Typography;
	/** Content receiving the local theme. */
	children: ReactNode;
};

/**
 * Apply a local theme within a StandProvider or another LocalStandProvider.
 * Renders a div with display: contents; allowing the local theme to be applied without affecting layout.
 */
export const LocalStandProvider = ({
	theme,
	mode,
	typography,
	children,
}: LocalStandProviderProps) => {
	const parentTheme = useStandTheme();
	if (parentTheme.isRoot) {
		throw new Error('LocalStandProvider requires an enclosing StandProvider.');
	}

	const resolvedTheme = theme ?? parentTheme.theme;
	const resolvedMode = mode ?? parentTheme.mode;
	const resolvedTypography = typography ?? parentTheme.typography;

	return (
		<StandThemeContext.Provider
			value={{
				theme: resolvedTheme,
				mode: resolvedMode,
				typography: resolvedTypography,
				isRoot: false,
				isLocal: true,
			}}
		>
			<div
				style={{ display: 'contents' }}
				{...getStandScopeAttributes({
					theme: resolvedTheme,
					mode: resolvedMode,
					typography: resolvedTypography,
				})}
			>
				{children}
			</div>
		</StandThemeContext.Provider>
	);
};
