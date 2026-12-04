import { css, Global } from '@emotion/react';
import { createContext, type ReactNode, useContext, useEffect } from 'react';
import standStyles from '../../terrazzo/build/stand.css?inline';
import type { Mode, Theme } from '../../terrazzo/themes';

export type StandTheme = {
	theme: Theme;
	mode: Mode;
	isRoot: boolean;
};

export const StandThemeContext = createContext<StandTheme>({
	theme: 'blue',
	mode: 'light',
	isRoot: true,
});

export const useStandTheme = () => useContext(StandThemeContext);

export const Stand = ({
	theme,
	mode,
	children,
}: {
	theme?: Theme;
	mode?: Mode;
	children: ReactNode;
}) => {
	const globalTheme = useStandTheme();
	const localTheme = theme ?? globalTheme.theme;
	const localMode = mode ?? globalTheme.mode;
	const isRoot = globalTheme.isRoot;

	useEffect(() => {
		if (!isRoot) {
			return;
		}
		const rootElement = document.documentElement;
		rootElement.setAttribute('data-stand-theme', localTheme);
		rootElement.setAttribute('data-stand-mode', localMode);
		rootElement.style.backgroundColor = 'var(--semantic-colors-bg-base)';
	}, [localTheme, localMode, isRoot]);

	return (
		<StandThemeContext.Provider
			value={{
				theme: localTheme,
				mode: localMode,
				isRoot: false,
			}}
		>
			{isRoot ? (
				<>
					<Global
						styles={[
							standStyles,
							css`
								background-color: var(--semantic-colors-bg-base);
							`,
						]}
					/>
					{children}
				</>
			) : (
				<div
					data-stand-theme={localTheme}
					data-stand-mode={localMode}
					css={css`
						display: contents;
					`}
				>
					{children}
				</div>
			)}
		</StandThemeContext.Provider>
	);
};
