import { css, Global } from '@emotion/react';
import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react';
import materialSymbolsOutlined from '../../fonts/MaterialSymbolsOutlined.css?inline';
import materialSymbolsRound from '../../fonts/MaterialSymbolsRound.css?inline';
import materialSymbolsSharp from '../../fonts/MaterialSymbolsSharp.css?inline';
import openSans from '../../fonts/OpenSans.css?inline';
import standStyles from '../../terrazzo/build/stand.css?inline';
import { modes, themes, typographies } from '../../terrazzo/themes';
import type { Mode, Theme, Typography } from '../../terrazzo/themes';
import { GlobalResetStyles } from '../../util/reset';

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

const iconFonts = {
	outlined: materialSymbolsOutlined,
	rounded: materialSymbolsRound,
	sharp: materialSymbolsSharp,
};

const guardianHeadline = css`
	@font-face {
		font-family: 'GH Guardian Headline';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-headline/full-not-hinted/GHGuardianHeadline-Bold.woff2')
			format('woff2');
		font-weight: 700;
		font-style: normal;
		font-display: swap;
	}
`;

const guardianTextEgyptian = css`
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-Regular.woff2')
			format('woff2');
		font-weight: 400;
		font-style: normal;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-RegularItalic.woff2')
			format('woff2');
		font-weight: 400;
		font-style: italic;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-Bold.woff2')
			format('woff2');
		font-weight: 700;
		font-style: normal;
		font-display: swap;
	}
	@font-face {
		font-family: 'GuardianTextEgyptian';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-textegyptian/full-not-hinted/GuardianTextEgyptian-BoldItalic.woff2')
			format('woff2');
		font-weight: 700;
		font-style: italic;
		font-display: swap;
	}
`;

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
 * Use once at the top level of the application.
 *
 * Theme props take precedence over existing HTML root attributes, then defaults.
 * Root attributes are read after hydration; for SSR, pass the same values to
 * this provider and the HTML root to avoid a theme change after hydration.
 * Font settings are independent of `includeStandCss`.
 */
export const Stand = ({
	theme,
	mode,
	typography,
	includeStandCss = true,
	includeResetCss = true,
	includeOpenSansFont = true,
	includeGuardianHeadlineFont = false,
	includeGuardianTextEgyptianFont = false,
	includeIconsFont = 'outlined',
	setRootBackgroundColor = true,
	setRootTextColor = true,
	children,
}: {
	/**
	 * Colour theme. Falls back to the root's `data-stand-theme`, then `blue`.
	 */
	theme?: Theme;
	/**
	 * Colour mode. Falls back to the root's `data-stand-mode`, then `system`,
	 * which follows the user's preferred colour scheme.
	 */
	mode?: Mode;
	/**
	 * Typography density. Falls back to the root's `data-stand-typography`,
	 * then `normal`.
	 */
	typography?: Typography;
	/**
	 * Inject the `stand.css` design tokens. Set to false if they are loaded
	 * separately; this does not remove the stylesheet from the JS bundle.
	 * @default true
	 */
	includeStandCss?: boolean;
	/**
	 * Inject the global CSS reset. Set to false if it is loaded separately or
	 * you manage resets yourself; this does not remove it from the JS bundle.
	 * @default true
	 */
	includeResetCss?: boolean;
	/**
	 * Include the Open Sans font faces hosted on the Guardian CDN.
	 * Set to false to provide the font yourself.
	 * @default true
	 */
	includeOpenSansFont?: boolean;
	/**
	 * Include the Guardian Headline bold font face hosted on the Guardian CDN.
	 * @default false
	 */
	includeGuardianHeadlineFont?: boolean;
	/**
	 * Include regular and bold Guardian Text Egyptian font faces, including
	 * italics. Enable for `article-body-*` typography tokens.
	 * @default false
	 */
	includeGuardianTextEgyptianFont?: boolean;
	/**
	 * Select the Material Symbols font style, or false to provide it yourself.
	 * Font files are hosted on the Guardian CDN.
	 * @default 'outlined'
	 */
	includeIconsFont?: keyof typeof iconFonts | false;
	/**
	 * Set the HTML root background to the theme's base colour. Set to false
	 * to manage the background yourself.
	 * @default true
	 */
	setRootBackgroundColor?: boolean;
	/**
	 * Set the HTML root text colour to the theme's base colour. Set to false
	 * to manage the text colour yourself.
	 * @default true
	 */
	setRootTextColor?: boolean;
	/** Application content receiving the theme. */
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

	// Apply the resolved theme and mode to the HTML root element.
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
					includeResetCss && GlobalResetStyles,
					includeOpenSansFont && openSans,
					includeGuardianHeadlineFont && guardianHeadline,
					includeGuardianTextEgyptianFont && guardianTextEgyptian,
					includeIconsFont && iconFonts[includeIconsFont],
					includeStandCss && standStyles,
					setRootBackgroundColor &&
						css`
							:root {
								background-color: var(--semantic-colors-bg-base);
							}
						`,
					setRootTextColor &&
						css`
							:root {
								color: var(--semantic-colors-text-strong);
							}
						`,
				]}
			/>
			{children}
		</StandThemeContext.Provider>
	);
};
