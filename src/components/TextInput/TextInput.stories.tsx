import type { Meta, StoryObj } from '@storybook/react-vite';
import { semantic } from '../../terrazzo/build/stand';
import { TextInput } from './TextInput';

const meta = {
	title: 'Stand/Tools Design System/Components/TextInput',
	component: TextInput,
	parameters: {},
	args: {},
} satisfies Meta<typeof TextInput>;

type Story = StoryObj<typeof TextInput>;

export default meta;

export const Default = {
	name: 'Default - md size',
	args: {},
} satisfies Story;

export const Fluid = {
	name: 'Fluid - md size',
	args: {
		fluid: true,
	},
} satisfies Story;

export const WithLabelAndDescription = {
	name: 'With Label and Description - md size',
	args: {
		size: 'md',
		label: 'Label',
		description: 'This is a description for the text input.',
	},
} satisfies Story;

export const WithLabelValueAndDescription = {
	name: 'With Label, Value and Description - md size',
	args: {
		size: 'md',
		label: 'Label',
		description: 'This is a description for the text input.',
		defaultValue: 'Text input value',
	},
} satisfies Story;

export const WithLabelValueDescriptionAndError = {
	name: 'With Label, Value, Description and Error - md size',
	args: {
		size: 'md',
		label: 'Label',
		description: 'This is a description for the text input.',
		defaultValue: 'Text input value',
		isInvalid: true,
		error: 'This is an error message.',
	},
} satisfies Story;

export const WithLabelOnly = {
	name: 'With Label Only - md size',
	args: {
		size: 'md',
		label: 'Label',
	},
} satisfies Story;

export const WithDescriptionOnly = {
	name: 'With Description Only - md size',
	args: {
		size: 'md',
		description: 'This is a description for the text input.',
	},
} satisfies Story;

export const SmallSize = {
	name: 'Small Size - sm size',
	args: {
		size: 'sm',
		label: 'Label',
		description: 'This is a description for the text input.',
	},
} satisfies Story;

export const Disabled = {
	name: 'Disabled State',
	args: {
		size: 'md',
		label: 'Label',
		description: 'This is a description for the text input.',
		defaultValue: 'Text input value',
		isDisabled: true,
	},
} satisfies Story;

export const WithTypePassword = {
	name: 'With Type Password',
	args: {
		size: 'md',
		label: 'Password',
		description: 'Please enter your password.',
		type: 'password',
	},
} satisfies Story;

export const WithPlaceholder = {
	args: {
		size: 'md',
		label: 'Placeholder',
		description: 'With placeholder',
		placeholder: 'Placeholder',
	},
} satisfies Story;

export const WithPlaceholderDisabled = {
	args: {
		size: 'md',
		label: 'Placeholder',
		description: 'With placeholder',
		placeholder: 'Placeholder',
		isDisabled: true,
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
		size: 'md',
		label: 'Label',
		description: 'This is a description for the text input.',
		renderLabel: (label) => <LabelWithAsterisk label={label} />,
	},
} satisfies Story;
