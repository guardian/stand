/**
 * Be careful what you import here (and in other Storybook config files)!
 *
 * If Chromatic detects changes to this file's dependencies, this will force
 * all snapshots to be recaptured
 *
 * See https://www.chromatic.com/docs/turbosnap/troubleshooting/#changedstorybookfiles
 */
import { Global, css } from '@emotion/react';
import type { Preview } from '@storybook/react-vite';
import { Stand } from '../src/Stand';
import { semantic } from '../src/terrazzo/build/stand';
import { convertTypographyToEmotionStringStyle } from '../src/utils';
import { modes, themes, typographies } from '../src/terrazzo/themes';

const globalStyles = css`
	body {
		color: #292929;
		${convertTypographyToEmotionStringStyle(semantic.typography.bodySm)};
	}
`;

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
		}
	},
	decorators: [
		// Apply default colour theme and mode to all stories
		(Story, context) =>
			<Stand theme={context.globals.theme} mode={context.globals.mode} typography={context.globals.typography} includeResetCss={context.parameters.includeResetCss !== false} includeGuardianHeadlineFont includeGuardianTextEgyptianFont>
				<Global styles={globalStyles} />
				<Story />
			</Stand>
		,
	],
};

// eslint-disable-next-line import/no-default-export -- storybook expects default
export default preview;
