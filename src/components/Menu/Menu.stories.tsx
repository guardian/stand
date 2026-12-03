import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Keyboard } from 'react-aria-components';
import { IconButton } from '../../IconButton';
import { base, type component } from '../../terrazzo/build/stand';
import type { DeepPartial } from '../../util/types';
import { Menu, MenuItem, MenuSection, MenuSeparator, MenuToggle } from './Menu';

const meta = {
	title: 'Stand/Tools Design System/Components/Menu',
	component: Menu,
	parameters: {
		// Temporarily disable snapshots as component renders incorrectly due to
		// elements inserted into the DOM outside the root story container. Because
		// of this styles to set the colour theme and mode are not applied causing
		// the component to appear partially unstyled. This will be fixed with the
		// addition of the Stand provider component in a subsequent PR.
		chromatic: { disableSnapshot: true },
	},
	args: {},
} satisfies Meta<typeof Menu>;

type Story = StoryObj<typeof Menu>;

export default meta;

export const SizeMdDefault = {
	name: 'size md (default)',
	render: () => (
		<>
			<Menu>
				<MenuToggle>
					<IconButton symbol="settings" ariaLabel="Open menu" />
				</MenuToggle>
				<MenuSection name="File actions">
					<MenuItem
						icon="open_in_new"
						onAction={() => alert('open')}
						label="Long menu label which wraps in multiple lines"
						description="Another quite lengthy description that spans multiple lines too"
						aside={<Keyboard>⌘O</Keyboard>}
					/>
					{/* rename */}
					<MenuItem
						onAction={() => alert('rename')}
						icon="edit"
						label="Rename"
						description="Rename the file"
					/>
					{/* duplicate */}
					<MenuItem
						onAction={() => alert('duplicate')}
						label="Duplicate"
						aside={<Keyboard>⌘D</Keyboard>}
					/>
					{/* delete */}
					<MenuItem onAction={() => alert('delete')} label="Delete" />
				</MenuSection>
				<MenuSeparator />
				<MenuSection>
					<MenuItem id="files" label="Show files" />
					<MenuItem id="folders" label="Show folders" />
				</MenuSection>
			</Menu>
		</>
	),
} satisfies Story;

export const SizeSm = {
	name: 'size sm',
	render: () => (
		<Menu size="sm">
			<MenuToggle>
				<IconButton symbol="settings" ariaLabel="Open menu" />
			</MenuToggle>
			<MenuSection name="File actions">
				<MenuItem
					icon="open_in_new"
					onAction={() => alert('open')}
					label="Long menu label which wraps in multiple lines"
					description="Another quite lengthy description that spans multiple lines too"
					aside={<Keyboard>⌘O</Keyboard>}
				/>
				{/* rename */}
				<MenuItem
					onAction={() => alert('rename')}
					icon="edit"
					label="Rename"
					description="Rename the file"
				/>
				{/* duplicate */}
				<MenuItem
					onAction={() => alert('duplicate')}
					label="Duplicate"
					aside={<Keyboard>⌘D</Keyboard>}
				/>
				{/* delete */}
				<MenuItem onAction={() => alert('delete')} label="Delete" />
			</MenuSection>
			<MenuSeparator />
			<MenuSection>
				<MenuItem id="files" label="Show files" />
				<MenuItem id="folders" label="Show folders" />
			</MenuSection>
		</Menu>
	),
} satisfies Story;

export const SizeMdOpened = {
	name: 'size md - opened',
	render: () => (
		<Menu menuTriggerProps={{ isOpen: true }}>
			<MenuToggle>
				<IconButton symbol="settings" ariaLabel="Open menu" />
			</MenuToggle>
			<MenuSection name="File actions">
				<MenuItem
					icon="open_in_new"
					onAction={() => alert('open')}
					label="Long menu label which wraps in multiple lines"
					description="Another quite lengthy description that spans multiple lines too"
					aside={<Keyboard>⌘O</Keyboard>}
				/>
				{/* rename */}
				<MenuItem
					onAction={() => alert('rename')}
					icon="edit"
					label="Rename"
					description="Rename the file"
				/>
				{/* duplicate */}
				<MenuItem
					onAction={() => alert('duplicate')}
					label="Duplicate"
					aside={<Keyboard>⌘D</Keyboard>}
				/>
				{/* delete */}
				<MenuItem onAction={() => alert('delete')} label="Delete" />
			</MenuSection>
			<MenuSeparator />
			<MenuSection>
				<MenuItem id="files" label="Show files" />
				<MenuItem id="folders" label="Show folders" />
			</MenuSection>
		</Menu>
	),
} satisfies Story;

export const SizeSmOpened = {
	name: 'size sm - opened',
	render: () => (
		<Menu size="sm" menuTriggerProps={{ isOpen: true }}>
			<MenuToggle>
				<IconButton symbol="settings" ariaLabel="Open menu" />
			</MenuToggle>
			<MenuSection name="File actions">
				<MenuItem
					icon="open_in_new"
					onAction={() => alert('open')}
					label="Long menu label which wraps in multiple lines"
					description="Another quite lengthy description that spans multiple lines too"
					aside={<Keyboard>⌘O</Keyboard>}
				/>
				{/* rename */}
				<MenuItem
					onAction={() => alert('rename')}
					icon="edit"
					label="Rename"
					description="Rename the file"
				/>
				{/* duplicate */}
				<MenuItem
					onAction={() => alert('duplicate')}
					label="Duplicate"
					aside={<Keyboard>⌘D</Keyboard>}
				/>
				{/* delete */}
				<MenuItem onAction={() => alert('delete')} label="Delete" />
			</MenuSection>
			<MenuSeparator />
			<MenuSection>
				<MenuItem id="files" label="Show files" />
				<MenuItem id="folders" label="Show folders" />
			</MenuSection>
		</Menu>
	),
} satisfies Story;

export const CustomTheme = {
	name: 'custom theme',
	render: () => {
		const theme: DeepPartial<typeof component.menu> = {
			menu: {
				shared: {
					border: `${base.sizing.size8Px} solid ${base.light.colors.orange[900]}`,
					backgroundColor: base.light.colors.orange[50],
				},
			},
			menuItem: {
				shared: {
					hover: {
						backgroundColor: base.light.colors.orange[100],
					},
					label: {
						color: base.light.colors.orange[900],
					},
					aside: {
						color: base.light.colors.orange[700],
					},
					icon: {
						color: base.light.colors.orange[900],
					},
					description: {
						color: base.light.colors.orange[700],
					},
				},
			},
			menuSection: {
				header: {
					shared: {
						backgroundColor: base.light.colors.orange[50],
						color: base.light.colors.orange[900],
					},
				},
			},
			menuSeparator: {
				shared: {
					backgroundColor: base.light.colors.orange[200],
				},
			},
			menuPopover: {
				shared: {
					shadow: `0 ${base.sizing.size2Px} ${base.sizing.size16Px} 0 rgb(255 165 0 / 0.3)`,
				},
			},
		};

		return (
			<>
				<Menu theme={theme.menu} popoverProps={{ theme: theme.menuPopover }}>
					<MenuToggle>
						<IconButton symbol="settings" ariaLabel="Open menu" />
					</MenuToggle>
					<MenuSection theme={theme.menuSection} name="File actions">
						<MenuItem
							theme={theme.menuItem}
							icon="open_in_new"
							onAction={() => alert('open')}
							label="Long menu label which wraps in multiple lines"
							description="Another quite lengthy description that spans multiple lines too"
							aside={<Keyboard>⌘O</Keyboard>}
						/>
						{/* rename */}
						<MenuItem
							theme={theme.menuItem}
							onAction={() => alert('rename')}
							icon="edit"
							label="Rename"
							description="Rename the file"
						/>
						{/* duplicate */}
						<MenuItem
							theme={theme.menuItem}
							onAction={() => alert('duplicate')}
							label="Duplicate"
							aside={<Keyboard>⌘D</Keyboard>}
						/>
						{/* delete */}
						<MenuItem
							theme={theme.menuItem}
							onAction={() => alert('delete')}
							label="Delete"
						/>
					</MenuSection>
					<MenuSeparator />
					<MenuSection theme={theme.menuSection}>
						<MenuItem theme={theme.menuItem} id="files" label="Show files" />
						<MenuItem
							theme={theme.menuItem}
							id="folders"
							label="Show folders"
						/>
					</MenuSection>
				</Menu>
			</>
		);
	},
} satisfies Story;

export const DangerouslyOverrideCss = {
	name: 'dangerouslyOverrideCss',
	render: () => {
		const menuStyles = css`
			padding: ${base.spacing['16Px']};
		`;

		const menuPopoverStyles = css`
			z-index: 1;
		`;

		const menuItemStyles = css`
			padding: ${base.spacing['8Px']} ${base.spacing['16Px']};
		`;

		const menuSeparatorStyles = css`
			filter: drop-shadow(0 1px 0 ${base.light.colors.blue[500]});
		`;

		return (
			<>
				<Menu
					dangerouslyOverrideCss={menuStyles}
					popoverProps={{ dangerouslyOverrideCss: menuPopoverStyles }}
				>
					<MenuToggle>
						<IconButton symbol="settings" ariaLabel="Open menu" />
					</MenuToggle>
					<MenuSection name="File actions">
						<MenuItem
							icon="open_in_new"
							onAction={() => alert('open')}
							label="Long menu label which wraps in multiple lines"
							description="Another quite lengthy description that spans multiple lines too"
							aside={<Keyboard>⌘O</Keyboard>}
							dangerouslyOverrideCss={menuItemStyles}
						/>
						{/* rename */}
						<MenuItem
							onAction={() => alert('rename')}
							icon="edit"
							label="Rename"
							description="Rename the file"
							dangerouslyOverrideCss={menuItemStyles}
						/>
						{/* duplicate */}
						<MenuItem
							onAction={() => alert('duplicate')}
							label="	Duplicate"
							dangerouslyOverrideCss={menuItemStyles}
							aside={<Keyboard>⌘D</Keyboard>}
						/>
						{/* delete */}
						<MenuItem
							onAction={() => alert('delete')}
							label="Delete"
							dangerouslyOverrideCss={menuItemStyles}
						/>
					</MenuSection>
					<MenuSeparator dangerouslyOverrideCss={menuSeparatorStyles} />
					<MenuSection>
						<MenuItem
							id="files"
							label="Show files"
							dangerouslyOverrideCss={menuItemStyles}
						/>
						<MenuItem
							id="folders"
							label="Show folders"
							dangerouslyOverrideCss={menuItemStyles}
						/>
					</MenuSection>
				</Menu>
			</>
		);
	},
} satisfies Story;
