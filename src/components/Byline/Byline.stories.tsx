import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { Byline } from './Byline';
import { contributors } from './contributorsFixture';
import type { TaggedContributor } from './lib';

const searchContributors = (
	selectedText: string,
): Promise<TaggedContributor[]> => {
	return new Promise<TaggedContributor[]>((resolve) => {
		const results = contributors
			.filter((name) => name.toLowerCase().includes(selectedText.toLowerCase()))
			.map((name, index) => ({
				path: `profile/${name.toLowerCase().replace(/\s/g, '-')}`,
				label: name,
				type: 'Contributor',
				tagId: `${index + 1}`,
				// show internal label for every 5th contributor for testing internalLabel
				internalLabel: index % 5 === 0 ? `${name} (internal)` : undefined,
			}))
			.slice(0, 20);

		return resolve(results);
	});
};

const disableSnapshot = {
	parameters: {
		chromatic: { disableSnapshot: true },
	},
};

const meta = {
	title: 'Stand/Shareable non-Design System Components/Byline',
	component: Byline,
	parameters: {},
	args: {
		handleSave: () => {},
		initialValue: [],
		searchContributors,
		enablePreview: true,
	},
} satisfies Meta<typeof Byline>;

type Story = StoryObj<typeof Byline>;

export const Default = {} satisfies Story;

export const WithTheme = {
	args: {
		allowUntaggedContributors: true,
		searchContributors,
		theme: {
			invisiblesColor: semantic.colors.icon.information,
			color: semantic.colors.text.strong,
			backgroundColor: semantic.colors.bg.raisedLevel1,
			borderColor: semantic.colors.border.information,
			borderWidth: '1px',
			borderStyle: 'solid',
			chip: {
				color: semantic.colors.text.strong,
				taggedBackgroundColor: semantic.colors.fill.blueWeak,
				borderColor: semantic.colors.border.information,
				borderWidth: '1px',
				borderStyle: 'solid',
				borderRadius: '3px',
				paddingX: '7px',
				paddingY: '5.5px',
				untaggedColor: semantic.colors.text.strong,
			},
			dropdown: {
				backgroundColor: semantic.colors.bg.raisedLevel2,
				li: {
					color: semantic.colors.text.strong,
					borderBottomStyle: 'none',
					selectedColor: semantic.colors.text.strong,
					selectedBackgroundColor: semantic.colors.fill.coolPurpleWeak,
				},
			},
		},
	},
} satisfies Story;

export const WithUntaggedContributors = {
	args: {
		allowUntaggedContributors: true,
	},
	...disableSnapshot,
} satisfies Story;

export const WithInitialValue = {
	args: {
		allowUntaggedContributors: true,
		initialValue: [
			{
				type: 'contributor',
				value: 'Joe Bloggs',
				tagId: '1',
				path: 'profile/joebloggs',
			},
			{
				type: 'text',
				value: ' in London, ',
			},
			{
				type: 'contributor',
				value: 'Jane Doe',
			},
			{
				type: 'text',
				value: ' in New York',
			},
		],
	},
} satisfies Story;

export const WithNoSearch = {
	args: {
		allowUntaggedContributors: true,
		searchContributors: undefined,
	},
	...disableSnapshot,
} satisfies Story;

export const WithNoSearchAndNoUntagged = {
	args: {
		allowUntaggedContributors: false,
		searchContributors: undefined,
	},
	...disableSnapshot,
} satisfies Story;

export const WithCustomPlaceholder = {
	args: {
		allowUntaggedContributors: true,
		placeholder: 'A custom placeholder...',
	},
} satisfies Story;

export const WithContributorLimit = {
	args: { contributorLimit: 1 },
	...disableSnapshot,
} satisfies Story;

export const WithoutPreview = {
	args: {
		allowUntaggedContributors: true,
		enablePreview: false,
	},
	...disableSnapshot,
} satisfies Story;

export const ReadOnly = {
	args: {
		readOnly: true,
		allowUntaggedContributors: true,
		enablePreview: true,
		initialValue: [
			{
				type: 'contributor',
				value: 'Joe Bloggs',
				tagId: '1',
				path: 'profile/joebloggs',
			},
			{
				type: 'text',
				value: ' in London and ',
			},
			{
				type: 'contributor',
				value: 'Jane Doe',
			},
			{
				type: 'text',
				value: ' in New York',
			},
		],
	},
} satisfies Story;

export default meta;
