import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { IntendedAudienceSignifier } from './IntendedAudienceSignifier';

const meta = {
	title:
		'Stand/Shareable non-Design System Components/IntendedAudienceSignifier',
	component: IntendedAudienceSignifier,
	parameters: {},
	args: {},
} satisfies Meta<typeof IntendedAudienceSignifier>;

type Story = StoryObj<typeof IntendedAudienceSignifier>;

export default meta;

export const DomesticForGlobalUk = {
	name: 'DomesticForGlobalUk',
	args: { source: 'uk', target: 'global' },
} satisfies Story;

export const DomesticForGlobalUs = {
	name: 'DomesticForGlobalUs',
	args: { source: 'us', target: 'global' },
} satisfies Story;

export const DomesticForGlobalAus = {
	name: 'DomesticForGlobalAus',
	args: { source: 'au', target: 'global' },
} satisfies Story;

export const DomesticForDomesticUk = {
	name: 'DomesticForDomesticUk',
	args: { source: 'uk', target: 'uk' },
} satisfies Story;

export const DomesticForDomesticUs = {
	name: 'DomesticForDomesticUs',
	args: { source: 'us', target: 'us' },
} satisfies Story;

export const DomesticForDomesticAus = {
	name: 'DomesticForDomesticAus',
	args: { source: 'au', target: 'au' },
} satisfies Story;

export const GlobalForGlobal = {
	name: 'GlobalForGlobal',
	args: {
		source: 'global',
		target: 'global',
	},
} satisfies Story;

export const UKAndGlobalStoryWithCustomTheme = {
	name: 'UKandGlobalWithCustomTheme',
	args: {
		source: 'uk',
		target: 'global',
		theme: {
			borderRadius: '20%',
			borderStyle: 'inset',
			borderColor: semantic.colors.border.information,
			borderWidth: '4px',
			gap: '12px',
			paddingY: '.2em',
			chevron: {
				fill: semantic.colors.icon.blue,
			},
		},
	},
} satisfies Story;

export const AUSAndGlobalWithDangerouslyOverrideCss = {
	name: 'AUSAndGlobalWithDangerouslyOverrideCss',
	args: {
		source: 'au',
		target: 'global',
		dangerouslyOverrideCss: css`
			border-color: ${semantic.colors.border.information};
			background-color: ${semantic.colors.fill.magentaWeak};
		`,
	},
} satisfies Story;

export const DontKnowStory = {
	name: 'DontKnow',
	args: {},
} satisfies Story;

export const UKAndUSStory = {
	name: 'UKAndUSStory',
	args: { source: 'uk', target: 'us' },
} satisfies Story;

export const USAndUKStory = {
	name: 'USAndUKStory',
	args: { source: 'us', target: 'uk' },
} satisfies Story;

const largeIconTheme = {
	svg: {
		width: '40px',
		height: '28px',
	},
	paddingY: '4px',
};

export const DontKnowStoryAUSLargeIconTheme = {
	name: 'DontKnowStoryAUSLargeIconTheme',
	args: {
		source: 'au',
		theme: largeIconTheme,
		dangerouslyOverrideCss: css`
			font-size: 28px;
		`,
	},
} satisfies Story;

export const UKAndUSStoryLargeIconTheme = {
	name: 'UKAndUSStoryLargeIconTheme',
	args: {
		source: 'uk',
		target: 'us',
		theme: largeIconTheme,
	},
} satisfies Story;

export const GlobalUSStoryLargeIconTheme = {
	name: 'GlobalUSStoryLargeIconTheme',
	args: {
		source: 'us',
		target: 'global',
		theme: largeIconTheme,
	},
} satisfies Story;
