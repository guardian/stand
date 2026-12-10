import { css } from '@emotion/react';
import { CalendarDate } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { DatePicker } from './DatePicker';

const meta = {
	title: 'Stand/Tools Design System/Components/DatePicker',
	component: DatePicker,
	parameters: {},
	args: {},
} satisfies Meta<typeof DatePicker>;

type Story = StoryObj<typeof DatePicker>;

export default meta;

export const Default = {
	name: 'Default',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const Fluid = {
	name: 'Fluid',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		fluid: true,
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const UseMonthTextInputFalse = {
	name: 'useMonthTextInput - false',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		useMonthTextInput: false,
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const Disabled = {
	name: 'Disabled',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		isDisabled: true,
	},
} satisfies Story;

export const MinMaxDate = {
	name: 'Min and Max Date',
	args: {
		label: 'Select a date',
		description:
			'Please select a date between the 12th of January and 12th of December this year',
		minValue: new CalendarDate(new Date().getFullYear(), 1, 12), // January 12, of current year
		maxValue: new CalendarDate(new Date().getFullYear(), 12, 12), // December 12, of current year
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const SelectedDate = {
	name: 'Selected Date',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		value: new CalendarDate(2026, 4, 15), // April 15, 2026
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const Invalid = {
	name: 'Invalid',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		isInvalid: true,
		error: 'The selected date is invalid. Please choose a valid date.',
		value: new CalendarDate(2026, 4, 15), // April 15, 2026
		onChange: (value) => {
			console.log('Selected date:', value);
		},
	},
} satisfies Story;

export const CustomTheme = {
	name: 'Custom Theme',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		theme: {
			picker: {
				shared: {
					border: `0.0625rem solid ${semantic.colors.border.strong}`,
					borderRadius: '0.5rem',
				},
			},
		},
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	name: 'dangerouslyOverrideCss',
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar',
		dangerouslyOverrideCss: css`
			border: 0.125rem solid ${semantic.colors.border.strong};
			border-radius: 0.5rem;
		`,
	},
} satisfies Story;

const LabelWithAsterisk = ({ label }: { label: string }) => (
	<span>
		{label}{' '}
		<span style={{ color: semantic.colors.text.error, marginLeft: 4 }}>*</span>
	</span>
);

export const RenderWithAsterisk = {
	args: {
		label: 'Select a date',
		description: 'Please select a date from the calendar.',
		renderLabel: (label) => <LabelWithAsterisk label={label} />,
	},
} satisfies Story;
