import { css, Global } from '@emotion/react';
import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react';
import standStyles from '../../terrazzo/build/stand.css?inline';
import { modes, themes, typographies } from '../../terrazzo/themes';
import type { Mode, Theme, Typography } from '../../terrazzo/themes';

export type StandTheme = {
	theme: Theme;
	mode: Mode;
	typography: Typography;
	isRoot: boolean;
};

const StandThemeContext = createContext<StandTheme>({
	theme: 'blue',
	mode: 'system',
	typography: 'normal',
	isRoot: true,
});

export const useStandTheme = () => useContext(StandThemeContext);

// Read and validate HTML attributes for the root element.
const readRootAttribute = <T extends string>(
	root: HTMLElement,
	name: string,
	values: readonly T[],
): T | undefined => {
	const attribute = root.getAttribute(name);
	const value = values.find((candidate) => candidate === attribute);
	if (attribute !== null && value === undefined) {
		console.warn(`Invalid ${name} value "${attribute}"; ignoring it.`);
	}
	return value;
};

/**
 * Apply the document-wide theme and provide it to descendants, including portals.
 * If mode is omitted and the HTML root has no mode attribute, follow the user's
 * prefers-color-scheme setting, the same applies if mode is "system".
 * Use once at the top level. For SSR, pass the same values to this provider and
 * the HTML root to avoid a theme change after hydration.
 */
export const Stand = ({
	theme,
	mode,
	typography,
	children,
}: {
	theme?: Theme;
	mode?: Mode;
	typography?: Typography;
	children: ReactNode;
}) => {
	const { isRoot } = useStandTheme();

	const [rootTheme, setRootTheme] = useState<{
		theme?: Theme;
		mode?: Mode;
		typography?: Typography;
	} | null>(null);

	const resolvedTheme = theme ?? rootTheme?.theme ?? 'blue';
	const resolvedMode = mode ?? rootTheme?.mode ?? 'system';
	const resolvedTypography = typography ?? rootTheme?.typography ?? 'normal';

	// Capture attributes after hydration and before the provider writes to HTML.
	// Server rendering and the first client render therefore use props or defaults.
	useEffect(() => {
		if (rootTheme === null) {
			const rootElement = document.documentElement;
			// eslint-disable-next-line react-hooks/set-state-in-effect -- Read the DOM after hydration.
			setRootTheme({
				theme: readRootAttribute(rootElement, 'data-stand-theme', themes),
				mode: readRootAttribute(rootElement, 'data-stand-mode', modes),
				typography: readRootAttribute(
					rootElement,
					'data-stand-typography',
					typographies,
				),
			});
		}
	}, [rootTheme, typography, mode, theme]);

	// Apply the resolved theme and mode to the HTML root element and set the background color.
	useEffect(() => {
		if (rootTheme === null) {
			return;
		}
		const rootElement = document.documentElement;
		rootElement.setAttribute('data-stand-theme', resolvedTheme);
		if (resolvedMode === 'system') {
			rootElement.removeAttribute('data-stand-mode');
		} else {
			rootElement.setAttribute('data-stand-mode', resolvedMode);
		}
		rootElement.setAttribute('data-stand-typography', resolvedTypography);
		rootElement.style.backgroundColor = 'var(--stand-semantic-colors-bg-base)';
	}, [rootTheme, resolvedTheme, resolvedMode, resolvedTypography]);

	if (!isRoot) {
		throw new Error('Stand must be used once at the root of your application.');
	}

	return (
		<StandThemeContext.Provider
			value={{
				theme: resolvedTheme,
				mode: resolvedMode,
				typography: resolvedTypography,
				isRoot: false,
			}}
		>
			<Global
				styles={[
					standStyles,
					css`
						:root {
							background-color: var(--stand-semantic-colors-bg-base);
						}
					`,
				]}
			/>
			{children}
		</StandThemeContext.Provider>
	);
};
