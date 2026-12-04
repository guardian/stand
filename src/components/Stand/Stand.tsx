import { css } from '@emotion/react';
import { createContext, type ReactNode, useContext } from 'react';
import type { Mode, Theme } from '../../terrazzo/themes';

export type StandTheme = {
	theme: Theme;
	mode: Mode;
};

export const StandThemeContext = createContext<StandTheme>({
	theme: 'blue',
	mode: 'light',
});

export const Stand = ({
	theme,
	mode,
	children,
}: {
	theme?: Theme;
	mode?: Mode;
	children: ReactNode;
}) => {
	const currentTheme = useContext(StandThemeContext);
	theme ??= currentTheme.theme;
	mode ??= currentTheme.mode;

	return (
		<StandThemeContext.Provider
			value={{
				theme: theme,
				mode: mode,
			}}
		>
			<div
				data-stand-theme={theme}
				data-stand-mode={mode}
				css={css`
					display: contents;
				`}
			>
				{children}
			</div>
		</StandThemeContext.Provider>
	);
};
