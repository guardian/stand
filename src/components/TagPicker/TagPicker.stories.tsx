import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { useCallback, useState } from 'react';
import { semantic } from '../../terrazzo/build/stand';
import { Icon } from '../Icon/Icon';
import type { TagManagerObjectRow } from './storybookUtils';
import {
	allTagTypeFilters,
	mappedExampleTags,
	proposeWithoutRationalBasis,
	simulateSearchAsyncSearch,
	tagMatching,
} from './storybookUtils';
import { TagPicker } from './TagPicker';

type StoryArgs = ComponentProps<typeof TagPicker<TagManagerObjectRow>> & {
	intialTags: TagManagerObjectRow[];
	intialProposedTags: TagManagerObjectRow[];
	searchWillFail: boolean;
	getProposals?: { (tags: TagManagerObjectRow[]): TagManagerObjectRow[] };
};
type Story = StoryObj<StoryArgs>;

const meta: Meta<StoryArgs> = {
	title: 'Stand/Shareable non-Design System Components/TagPicker/TagPicker',
	component: TagPicker,
	args: {
		// story options
		intialTags: mappedExampleTags.filter((tag) =>
			[
				'williamgibson',
				'lifeandstyle',
				'world',
				'chicken',
				'blogpost',
			].includes(tag.slug),
		),
		intialProposedTags: mappedExampleTags.filter((tag) =>
			['we-love', 'bolivia'].includes(tag.slug),
		),
		getProposals: proposeWithoutRationalBasis,
	},
	render: (args) => {
		const { searchWillFail, getProposals, intialProposedTags, intialTags } =
			args;

		const [selectedTags, setSelectedTags] =
			useState<TagManagerObjectRow[]>(intialTags);
		const [proposedTags, setProposedTags] =
			useState<TagManagerObjectRow[]>(intialProposedTags);
		const [options, setOptions] = useState<TagManagerObjectRow[]>([]);
		const [isLoadingResults, setIsLoadingResults] = useState(false);
		const [isOffline, setIsOffline] = useState(false);

		const search = useCallback(
			(queryText: string, filterValue?: string) => {
				if (queryText.length === 0) {
					setIsLoadingResults(false);
					setOptions([]);
					return;
				}
				setIsLoadingResults(true);
				void simulateSearchAsyncSearch(queryText, filterValue)
					.then((searchResults) => {
						if (searchWillFail) {
							setIsOffline(true);
						} else {
							setOptions(
								searchResults.filter(
									(tag) => !selectedTags.some(tagMatching(tag)),
								),
							);
						}
					})
					.finally(() => setIsLoadingResults(false));
			},
			[selectedTags, searchWillFail],
		);

		const updateProposedTags = (selectedTags: TagManagerObjectRow[]) => {
			if (getProposals) {
				setProposedTags(getProposals(selectedTags));
			}
		};

		const addTag = (tagObject: TagManagerObjectRow) => {
			if (selectedTags.some(tagMatching(tagObject))) {
				return;
			}
			const newSelectedTags = [...selectedTags, tagObject];
			setSelectedTags(newSelectedTags);
			updateProposedTags(newSelectedTags);
		};

		const removeTag = (tagObject: TagManagerObjectRow) => {
			const newSelectedTags = selectedTags.filter(
				(selectedTag) => selectedTag.internalName !== tagObject.name,
			);
			setSelectedTags(newSelectedTags);
			updateProposedTags(newSelectedTags);
		};

		return (
			<TagPicker
				{...args}
				offline={isOffline || args.offline}
				tags={selectedTags}
				addTag={addTag}
				onReorder={(tags) => setSelectedTags(tags)}
				removeTag={removeTag}
				onSearch={search}
				options={options}
				loading={isLoadingResults}
				proposedTags={proposedTags}
			/>
		);
	},
};

export default meta;
export const Default: Story = {};

export const WithTypeFilters: Story = {
	args: {
		filterOptions: allTagTypeFilters,
	},
};

export const WithRemoveIcon: Story = {
	args: {
		removeIcon: <Icon symbol="delete" />,
	},
};

export const CannotRemoveKeywords: Story = {
	args: {
		filterOptions: allTagTypeFilters,
		showTagType: true,
		canRemove: (tag) => tag.type !== 'Keyword',
	},
};

export const WithTypesAndSectionNames: Story = {
	args: {
		showTagSectionName: true,
		showTagType: true,
	},
};

export const NoProposals: Story = {
	args: {
		intialProposedTags: [],
		getProposals: undefined,
	},
};

export const ReadOnly: Story = {
	args: {
		readOnly: true,
	},
};

export const Offline: Story = {
	args: {
		offline: true,
		intialTags: mappedExampleTags.filter((tag) =>
			['lifeandstyle', 'chicken'].includes(tag.slug),
		),
		intialProposedTags: [],
	},
};

export const OfflineWithRetryFunction: Story = {
	args: {
		offline: true,
		filterOptions: allTagTypeFilters,
		retryConnection: () => {},
		intialTags: mappedExampleTags.filter((tag) =>
			['lifeandstyle', 'chicken'].includes(tag.slug),
		),
		intialProposedTags: [],
	},
};

export const OfflineWithBackups: Story = {
	args: {
		offline: true,
		filterOptions: allTagTypeFilters,
		offlineBackupTags: mappedExampleTags.filter((tag) =>
			[
				'tone/reviews',
				'world/world',
				'paid-content-test',
				'australia-news/block-ads--please',
				'lifeandstyle/lifeandstyle',
			].includes(tag.path),
		),
		intialTags: mappedExampleTags.filter((tag) =>
			['lifeandstyle', 'chicken'].includes(tag.slug),
		),
		intialProposedTags: [],
	},
};

export const OfflineWithRetryFunctionAndBackups: Story = {
	args: {
		offline: true,
		filterOptions: allTagTypeFilters,
		offlineBackupTags: mappedExampleTags.filter((tag) =>
			[
				'tone/reviews',
				'world/world',
				'paid-content-test',
				'australia-news/block-ads--please',
				'lifeandstyle/lifeandstyle',
			].includes(tag.path),
		),
		retryConnection: () => {},
		intialTags: mappedExampleTags.filter((tag) =>
			['lifeandstyle', 'chicken'].includes(tag.slug),
		),
		intialProposedTags: [],
	},
};

export const WithFailingSearch: Story = {
	args: {
		...OfflineWithRetryFunctionAndBackups.args,
		offline: false,
		searchWillFail: true,
	},
};

export const ContributorSearch: Story = {
	args: {
		intialProposedTags: [],
		intialTags: mappedExampleTags
			.filter((tag) => tag.type === 'Contributor')
			.slice(0, 2),
		getProposals: undefined,
		filterOptions: [{ label: 'Contributor', filter: 'contributor' }],
		theme: {
			search: {
				width: '70%',
			},
		},
	},
	decorators: [
		(Story) => {
			return (
				<section
					css={{
						width: 670,
						padding: '15px 30px 30px',
					}}
				>
					<Story />
				</section>
			);
		},
	],
};

// hard coding for the sake of reflecting the current composer logic in the example story code
const isLiveblog = true as boolean;

export const ComposerContentTagPicker: Story = {
	args: {
		filterOptions: [
			{
				label: 'All tags',
				filter: 'keyword,tone,series,blog,paidContent,campaign',
			},
			{ label: 'Keyword', filter: 'keyword' },
			{ label: 'Tone', filter: 'tone' },
			{ label: 'Series', filter: 'series' },
			{ label: 'Blog', filter: 'blog' },
			{ label: 'Paid content', filter: 'paidContent' },
			{ label: 'Campaign', filter: 'campaign' },
		],
		searchIcon: (
			<svg
				viewBox="0 0 18 18"
				xmlns="http://www.w3.org/2000/svg"
				role="presentation"
			>
				<path
					fill={semantic.colors.icon.weak}
					d="M 6.5,0 A 6.5,6.5 0 0 0 0,6.5 6.5,6.5 0 0 0 6.5,13 6.5,6.5 0 0 0 9.90625,12.027344 L 15.878906,18 18,15.878906 12.027344,9.90625 A 6.5,6.5 0 0 0 13,6.5 6.5,6.5 0 0 0 6.5,0 Z m 0,2 A 4.5,4.5 0 0 1 11,6.5 4.5,4.5 0 0 1 6.5,11 4.5,4.5 0 0 1 2,6.5 4.5,4.5 0 0 1 6.5,2 Z"
				></path>
			</svg>
		),
		removeIcon: (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="18"
				height="18"
				viewBox="0 0 18 18"
			>
				<g fill={semantic.colors.icon.strong}>
					<polygon points="14.38,0.668 11.149,0.668 11.149,0 9.001,0 8.992,0 7.228,0 7.228,0.668 3.629,0.668 2.734,1.544 2.734,3.026 15.448,3.026 15.448,1.544 15.452,1.544"></polygon>
					<polygon points="9.001,4.125 2.548,4.125 3.623,16.941 3.641,16.941 4.699,18 8.992,18 13.29,18 14.353,16.941 14.362,16.941 14.362,16.933 14.37,16.924 14.362,16.924 15.448,4.125"></polygon>
				</g>
			</svg>
		),
		showTagSectionName: true,
		showTagType: true,
		highlightLeadingTag: true,
		proposedTagsHeading: 'Related keyword tags',
		proposedTagsSubHeading: 'Based on selected tags',
		searchPlaceholder: "Search internal tags (add '*' to match any text)",
		searchLabel: 'Search for tags',
		filterRows: (tag) => tag.type !== 'Tracking',
		canRemove: (tag) =>
			tag.type !== 'Content Type' &&
			!tag.path.startsWith('campaign/callout') &&
			!(isLiveblog && tag.path.startsWith('tone/minutebyminute')),
	},
	decorators: [
		(Story) => {
			return (
				<section
					css={{
						width: 670,
						padding: '15px 30px 30px',
					}}
				>
					<div
						css={{
							fontWeight: 700,
							marginBottom: 10,
						}}
					>
						Tags
					</div>
					<Story />
				</section>
			);
		},
	],
};

export const WithTheme: Story = {
	args: {
		filterOptions: allTagTypeFilters,

		proposedTagsSubHeading: 'based on some criteria',

		theme: {
			shared: {
				width: '800px',
				gap: '.25rem',
			},
			select: {
				flexBasis: '300px',
			},
		},

		autoCompleteTheme: {
			input: {
				backgroundColor: semantic.colors.fill.magentaWeak,
				borderColor: semantic.colors.border.error,
				borderWidth: '3px',
			},
		},

		selectTheme: {
			shared: {
				button: {
					backgroundColor: semantic.colors.fill.magentaWeak,
					border: `3px solid ${semantic.colors.border.error}`,
				},
			},
			md: {
				typography: {
					font: {
						fontStyle: 'italic',
						fontSize: '1rem',
						fontFamily: 'fantasy',
					},
				},
			},
		},

		tagTableTheme: {
			row: {
				backgroundColor: semantic.colors.fill.magentaWeak,
				backgroundHoverColor: semantic.colors.fill.magentaWeakHover,
			},
			cell: {
				borderBetweenCells: {
					borderColor: semantic.colors.border.error,
					borderStyle: 'groove',
					borderWidth: '4px',
				},
			},
		},

		proposedTagTableTheme: {
			header: {
				backgroundColor: semantic.colors.fill.magentaWeak,
			},
			heading: {
				fontWeight: '100',
				fontSize: '1.5rem',
			},
			subHeading: {
				fontWeight: '600',
				fontSize: '1.25rem',
			},
			row: {
				backgroundColor: semantic.colors.fill.blueWeak,
				backgroundHoverColor: semantic.colors.fill.blueWeakHover,
			},
		},
	},
};

export const WithDangerouslyOverrideCss: Story = {
	args: {
		dangerouslyOverrideCss: css({
			borderTop: `4px dashed ${semantic.colors.border.strong}`,
			borderBottom: `4px dashed ${semantic.colors.border.strong}`,
			padding: 5,
			fontFamily: 'cursive',
			'button, input': {
				fontFamily: 'cursive',
			},

			td: {
				backgroundColor: semantic.colors.fill.coolPurpleWeak,
				border: `2px solid ${semantic.colors.border.strong}`,
			},
		}),
	},
};
