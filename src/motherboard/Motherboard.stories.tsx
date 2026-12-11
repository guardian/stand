import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../components/Avatar/Avatar';
import { Button } from '../components/Button/Button';
import { SidebarStepperNavigation } from '../components/SidebarStepperNavigation/SidebarStepperNavigation';
import type { StepNavConfig } from '../components/SidebarStepperNavigation/types';
import { TopBar, TopBarContainerLeft } from '../components/TopBar/TopBar';
import { TopBarNavigation } from '../components/TopBar/TopBarNavigation/TopBarNavigation';
import { TopBarToolName } from '../components/TopBar/TopBarToolName/TopBarToolName';
import { Dialog } from '../Modal';
import { Radio, RadioGroup } from '../RadioGroup';
import { SegmentedControl, SegmentedControlItem } from '../SegmentedControl';
import { Option, Select } from '../Select';
import { Tabs } from '../Tabs';
import { component } from '../terrazzo/build/stand';
import { ToggleSwitch } from '../ToggleSwitch';

const meta: Meta<typeof Layout> = {
	title: 'Stand/Tools Design System',
	parameters: {},
	args: {},
} satisfies Meta<typeof Layout>;

type Story = StoryObj<typeof Layout>;

export default meta;

const sideStepNavConfig: StepNavConfig = {
	isNonLinear: true,
	steps: [
		{
			id: 'side-nav-1',
			label: 'Side navigation',
			canSkipFrom: true,
			canSkipTo: true,
			stepStatus: 'complete',
		},
		{
			id: 'side-nav-2',
			label: 'Side navigation',
			canSkipTo: true,
			stepStatus: 'optional',
		},
		{
			id: 'side-nav-3',
			label: 'Side navigation',
			canSkipTo: true,
			stepStatus: 'optional',
		},
		{
			id: 'side-nav-4',
			label: 'Side navigation',
			canSkipTo: true,
			stepStatus: 'optional',
		},
	],
};

const modalStyles = css`
	box-shadow: ${component.modal.modal.boxShadow};
	border-radius: ${component.modal.modal.borderRadius};
	width: ${component.modal.modal.width};
	max-width: ${component.modal.modal.maxWidth};
	background-color: ${component.modal.modal.backgroundColor};
	color: ${component.modal.modal.color};
	padding-top: ${component.modal.modal.padding.top};
	padding-bottom: ${component.modal.modal.padding.bottom};
	padding-left: ${component.modal.modal.padding.left};
	padding-right: ${component.modal.modal.padding.right};
`;

const Layout = () => (
	<>
		<TopBar>
			<TopBarToolName name="Stand" favicon={{ icon: 'notifications' }} />
			<TopBarContainerLeft>
				<TopBarNavigation isSelected text="Option 1" href="#" />
				<TopBarNavigation text="Option 2" href="#" />
				<TopBarNavigation text="Option 3" href="#" />
			</TopBarContainerLeft>
			<Avatar initials="MB" size="sm" />
		</TopBar>

		<div css={modalStyles}>
			<Dialog>
				<Dialog.Dismiss ariaLabel="Close Modal" />
				<Dialog.Header element="h2" variant="headingMd">
					Heading of the modal
				</Dialog.Header>
				<Dialog.Content>
					Body text of the modal. Lorem ipsum dolor sit amet, consectetur
					adipiscing elit. Ut sodales auctor enim, placerat tristique orci
					pharetra vel.
				</Dialog.Content>
				<Dialog.Buttons>
					<Button variant="tertiary" slot="close">
						Button label
					</Button>
					<Button>Button label</Button>
				</Dialog.Buttons>
			</Dialog>
		</div>

		<SidebarStepperNavigation
			currentStepId="side-nav-1"
			stepNavConfig={sideStepNavConfig}
			onPress={() => {}}
		/>

		<ToggleSwitch>Off</ToggleSwitch>
		<ToggleSwitch defaultSelected>On</ToggleSwitch>

		<RadioGroup value="option-2">
			<Radio value="option-1">Label</Radio>
			<Radio value="option-2">Label</Radio>
			<Radio value="option-3">Label</Radio>
			<Radio value="option-4">Label</Radio>
		</RadioGroup>

		<Select
			label="Category"
			selectionMode="multiple"
			defaultValue={['item-1']}
			isOpen
		>
			<Option id="item-1">Chimpanzees</Option>
			<Option id="item-2">Mandrills</Option>
		</Select>

		<SegmentedControl selectedKey="item-2">
			<SegmentedControlItem id="item-1">Label</SegmentedControlItem>
			<SegmentedControlItem id="item-2">Label</SegmentedControlItem>
			<SegmentedControlItem id="item-3">Label</SegmentedControlItem>
			<SegmentedControlItem id="item-4">Label</SegmentedControlItem>
		</SegmentedControl>

		<Tabs selectedKey="tab-2">
			<Tabs.TabList>
				<Tabs.Tab id="tab-1">Tab 1</Tabs.Tab>
				<Tabs.Tab id="tab-2">Tab 2</Tabs.Tab>
				<Tabs.Tab id="tab-3">Tab 3</Tabs.Tab>
			</Tabs.TabList>
		</Tabs>
	</>
);

export const Motherboard = {
	render: () => <Layout />,
} satisfies Story;
