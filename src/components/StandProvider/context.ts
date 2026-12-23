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

export const useStandTheme = () => useContext(StandThemeContext);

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

export const useStandLocalScope = () => {
	const theme = useStandTheme();
	return theme.isLocal ? getStandScopeAttributes(theme) : undefined;
};
