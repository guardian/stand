/**
 * Be careful what you import here (and in other Storybook config files)!
 *
 * If Chromatic detects changes to this file's dependencies, this will force
 * all snapshots to be recaptured
 *
 * See https://www.chromatic.com/docs/turbosnap/troubleshooting/#changedstorybookfiles
 */
import { Global, css } from '@emotion/react';
import {
	DocsContainer,
	type DocsContainerProps,
} from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { themes as storybookThemes } from 'storybook/theming';
import { StandProvider } from '../src/StandProvider';
import { semantic } from '../src/terrazzo/build/stand';
import { convertTypographyToEmotionStringStyle } from '../src/utils';
import { modes, themes, typographies } from '../src/terrazzo/themes';

const globalStyles = css`
	body {
		color: ${semantic.colors.text.strong};
		${convertTypographyToEmotionStringStyle(semantic.typography.bodySm)};
	}
`;

/**
 * Set up Storybook to use Stand global theming
 */
const channel = addons.getChannel();
let docsGlobals: Record<string, unknown> = {};
// Capture globals before a standalone MDX page mounts, as it has no story context.
channel.on(
	GLOBALS_UPDATED,
	({ userGlobals }: { userGlobals: Record<string, unknown> }) => {
		docsGlobals = userGlobals;
	},
);

const ThemedDocsContainer = ({
	context,
	children,
}: PropsWithChildren<DocsContainerProps>) => {
	const [globals, setGlobals] = useState(docsGlobals);
	const [systemDark, setSystemDark] = useState(
		() => window.matchMedia('(prefers-color-scheme: dark)').matches,
	);

	useEffect(() => {
		const updateGlobals = ({
			userGlobals,
		}: {
			userGlobals: Record<string, unknown>;
		}) => setGlobals(userGlobals);
		channel.on(GLOBALS_UPDATED, updateGlobals);
		setGlobals(docsGlobals);
		return () => channel.off(GLOBALS_UPDATED, updateGlobals);
	}, []);

	useEffect(() => {
		const media = window.matchMedia('(prefers-color-scheme: dark)');
		const updateSystemDark = (event: MediaQueryListEvent) =>
			setSystemDark(event.matches);
		media.addEventListener('change', updateSystemDark);
		return () => media.removeEventListener('change', updateSystemDark);
	}, []);

	const mode = modes.find((value) => value === globals.mode) ?? modes[0];
	const theme = themes.find((value) => value === globals.theme) ?? themes[0];
	const typography =
		typographies.find((value) => value === globals.typography) ?? typographies[0];
	const dark = mode === 'dark' || (mode === 'system' && systemDark);

	return (
		<StandProvider theme={theme} mode={mode} typography={typography}>
			<Global styles={globalStyles} />
			<DocsContainer
				context={context}
				theme={dark ? storybookThemes.dark : storybookThemes.light}
			>
				{children}
			</DocsContainer>
		</StandProvider>
	);
};

const preview: Preview = {
	globalTypes: {
		theme: {
			description: 'Colour theme for Stand',
			toolbar: {
				title: 'Theme',
				icon: 'paintbrush',
				items: themes.map(theme => ({ value: theme, title: `Color Theme: ${theme}` })),
				dynamicTitle: true,
			}
		},
		mode: {
			description: 'Mode for Stand',
			toolbar: {
				title: 'Mode',
				icon: 'circlehollow',
				items: modes.map(mode => ({ value: mode, title: `Mode: ${mode}` })),
				dynamicTitle: true,
			}
		},
		typography: {
			description: 'Typography for Stand',
			toolbar: {
				title: 'Typography',
				icon: 'type',
				items: typographies.map(typography => ({ value: typography, title: `Typography: ${typography}` })),
				dynamicTitle: true,
			}
		}
	},
	initialGlobals: {
		theme: themes[0],
		mode: modes[0],
		typography: typographies[0]
	},
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		layout: 'fullscreen',
		docs: {
			codePanel: true,
			container: ThemedDocsContainer,
		}
	},
	decorators: [
		// Apply default colour theme and mode to all stories
		(Story, context) =>
			<StandProvider theme={context.globals.theme} mode={context.globals.mode} typography={context.globals.typography} includeResetCss={context.parameters.includeResetCss !== false} includeGuardianHeadlineFont includeGuardianTextEgyptianFont>
				<Global styles={globalStyles} />
				<Story />
			</StandProvider>
		,
	],
};

// eslint-disable-next-line import/no-default-export -- storybook expects default
export default preview;
