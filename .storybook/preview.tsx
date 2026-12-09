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
import '../src/util/reset.css';
import { convertTypographyToEmotionStringStyle } from '../src/utils';
import { modes, themes, typographies } from '../src/terrazzo/themes';

const Fonts = css`
	@import url('https://assets.guim.co.uk/fonts/material-symbols/MaterialSymbolsOutlined.css');
	@import url('https://assets.guim.co.uk/fonts/open-sans/OpenSans.css');
	@font-face {
		font-family: 'GH Guardian Headline';
		src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-headline/full-not-hinted/GHGuardianHeadline-Bold.woff2')
			format('woff2');
		font-weight: 700;
		font-style: normal;
		font-display: swap;
	}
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
		(Story, context) => (
			<Stand theme={context.globals.theme} mode={context.globals.mode} typography={context.globals.typography}>
				<Global styles={[Fonts, globalStyles]} />
				<Story />
			</Stand>
		),
	],
};

// eslint-disable-next-line import/no-default-export -- storybook expects default
export default preview;
