import { createContext, useContext } from 'react';
import type { Mode, Theme, Typography } from '../../terrazzo/themes';

export type StandTheme = {
	theme: Theme;
	mode: Mode;
	typography: Typography;
	isRoot: boolean;
	isLocal?: boolean;
};

export const StandThemeContext = createContext<StandTheme>({
	theme: 'blue',
	mode: 'system',
	typography: 'normal',
	isRoot: true,
});

/**
 * Hook to access the current Stand theme context.
 * @returns The current Stand theme context.
 */
export const useStandTheme = () => useContext(StandThemeContext);

/**
 * Returns the data attributes for the current Stand local scope.
 * @param theme The theme to apply.
 * @param mode The mode to apply.
 * @param typography The typography to apply.
 * @returns The data attributes for the current Stand local scope.
 */
export const getStandScopeAttributes = ({
	theme,
	mode,
	typography,
}: Pick<StandTheme, 'theme' | 'mode' | 'typography'>) => ({
	'data-stand-local-scope': '',
	'data-stand-theme': theme,
	'data-stand-mode': mode,
	'data-stand-typography': typography,
});

/**
 * Hook to access the current Stand local scope attributes.
 * @returns The data attributes for the current Stand local scope if within a local scope, otherwise undefined.
 */
export const useStandLocalScope = () => {
	const theme = useStandTheme();
	return theme.isLocal ? getStandScopeAttributes(theme) : undefined;
};
