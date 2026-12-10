// Component Name
export const componentName = 'Menu';

// Menu - React sandbox example
export const componentTsx = /* javascript */ `import {
	Menu,
	MenuToggle,
	MenuSection,
	MenuItem,
	MenuSeparator,
} from '@guardian/stand/Menu';
import { IconButton } from '@guardian/stand/IconButton';

export const Component = () => (
	<Menu>
		<MenuToggle>
			<IconButton symbol="settings" ariaLabel="Open menu" />
		</MenuToggle>

		<MenuSection name="File actions">
			<MenuItem
				icon="open_in_new"
				label="Open"
				description="Open in a new tab"
				onAction={() => alert('open')}
			/>
			<MenuItem
				icon="edit"
				label="Rename"
				description="Rename the file"
				onAction={() => alert('rename')}
			/>
			<MenuItem label="Delete" onAction={() => alert('delete')} />
		</MenuSection>

		<MenuSeparator />

		<MenuSection>
			<MenuItem id="files" label="Show files" />
			<MenuItem id="folders" label="Show folders" />
		</MenuSection>
	</Menu>
);
`;

// Menu - Custom component - CSS example
export const componentCss = /* css */ `@import '@guardian/stand/stand.css';
@import "@guardian/stand/fonts/MaterialSymbolsOutlined.css";

/* Popover container */
.stand-popover {
	overflow: var(--stand-component-menu-popover-shared-overflow);
	max-width: var(--stand-component-menu-popover-md-max-width);
	width: var(--stand-component-menu-popover-md-width);
	box-shadow: var(--stand-component-menu-popover-shared-shadow);
}

/* Menu list */
.stand-menu {
	display: var(--stand-component-menu-menu-shared-display);
	flex-direction: var(--stand-component-menu-menu-shared-flex-direction);
	background: var(--stand-component-menu-menu-shared-background-color);
	border: var(--stand-component-menu-menu-shared-border);
}

/* Menu section header */
.stand-menu-section-header {
	display: var(--stand-component-menu-menu-section-header-shared-display);
	align-items: var(--stand-component-menu-menu-section-header-shared-align-items);
	padding: var(--stand-component-menu-menu-section-header-shared-padding-top)
		var(--stand-component-menu-menu-section-header-shared-padding-right)
		var(--stand-component-menu-menu-section-header-shared-padding-bottom)
		var(--stand-component-menu-menu-section-header-shared-padding-left);
	height: var(--stand-component-menu-menu-section-header-md-height);
	background: var(--stand-component-menu-menu-section-header-shared-background-color);
	font: var(--stand-component-menu-menu-section-header-md-typography-font);
	letter-spacing: var(--stand-component-menu-menu-section-header-md-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-menu-menu-section-header-md-typography-font-width);
}

/* Menu item */
.stand-menu-item {
	display: var(--stand-component-menu-menu-item-shared-display);
	grid-template-columns: var(--stand-component-menu-menu-item-shared-grid-template-columns);
	grid-template-areas: var(--stand-component-menu-menu-item-shared-grid-template-areas);
	gap: var(--stand-component-menu-menu-item-shared-gap);
	align-items: var(--stand-component-menu-menu-item-shared-align-items);
	padding: var(--stand-component-menu-menu-item-shared-padding-top)
		var(--stand-component-menu-menu-item-shared-padding-right)
		var(--stand-component-menu-menu-item-shared-padding-bottom)
		var(--stand-component-menu-menu-item-shared-padding-left);
	border-bottom: var(--stand-component-menu-menu-item-shared-border-bottom);
	cursor: pointer;
}
.stand-menu-item-with-description {
	grid-template-areas: var(--stand-component-menu-menu-item-shared-grid-template-areas-with-description);
}
.stand-menu-item:last-child {
	border-bottom: var(--stand-component-menu-menu-item-shared-last-child-border-bottom);
}
.stand-menu-item:hover {
	background: var(--stand-component-menu-menu-item-shared-hover-background-color);
}
.stand-menu-item:focus-visible {
	outline: var(--stand-component-menu-menu-item-shared-focus-visible-outline);
	outline-offset: var(--stand-component-menu-menu-item-shared-focus-visible-outline-offset);
	background: var(--stand-component-menu-menu-item-shared-hover-background-color);
}

.stand-menu-item-icon {
	grid-area: var(--stand-component-menu-menu-item-shared-icon-grid-area);
	align-self: var(--stand-component-menu-menu-item-shared-icon-align-self);
	color: var(--stand-component-menu-menu-item-shared-icon-color);
	font-size: var(--stand-component-menu-menu-item-md-icon-size);
	line-height: var(--stand-component-menu-menu-item-md-icon-line-height);
}
.stand-menu-item-label {
	grid-area: var(--stand-component-menu-menu-item-shared-label-grid-area);
	color: var(--stand-component-menu-menu-item-shared-label-color);
	font: var(--stand-component-menu-menu-item-shared-label-typography-font);
	letter-spacing: var(--stand-component-menu-menu-item-shared-label-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-menu-menu-item-shared-label-typography-font-width);
}
.stand-menu-item-description {
	grid-area: var(--stand-component-menu-menu-item-shared-description-grid-area);
	color: var(--stand-component-menu-menu-item-shared-description-color);
	font: var(--stand-component-menu-menu-item-shared-description-typography-font);
	letter-spacing: var(--stand-component-menu-menu-item-shared-description-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-menu-menu-item-shared-description-typography-font-width);
}
.stand-menu-item-aside {
	grid-area: var(--stand-component-menu-menu-item-shared-aside-grid-area);
	justify-self: var(--stand-component-menu-menu-item-shared-aside-justify-self);
	color: var(--stand-component-menu-menu-item-shared-aside-color);
	font: var(--stand-component-menu-menu-item-shared-aside-typography-font);
	letter-spacing: var(--stand-component-menu-menu-item-shared-aside-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-menu-menu-item-shared-aside-typography-font-width);
}

/* Separator */
.stand-menu-separator {
	background-color: var(--stand-component-menu-menu-separator-shared-background-color);
	height: var(--stand-component-menu-menu-separator-shared-height);
	width: var(--stand-component-menu-menu-separator-shared-width);
}
`;

export const componentHtml = /* html */ `<div class="stand-popover">
	<div class="stand-menu">
		<div>
			<div class="stand-menu-section-header">File actions</div>
			<div class="stand-menu-item stand-menu-item-with-description" tabindex="0">
				<span class="stand-menu-item-icon material-symbols">open_in_new</span>
				<span class="stand-menu-item-label">Open</span>
				<span class="stand-menu-item-description">Open in a new tab</span>
				<span class="stand-menu-item-aside">⌘O</span>
			</div>
			<div class="stand-menu-item stand-menu-item-with-description" tabindex="0">
				<span class="stand-menu-item-label">Rename</span>
				<span class="stand-menu-item-description">Rename the file</span>
			</div>
			<div class="stand-menu-item" tabindex="0">
				<span class="stand-menu-item-label">Delete</span>
			</div>
		</div>
		<div class="stand-menu-separator"></div>
		<div>
			<div class="stand-menu-item" tabindex="0">
				<span class="stand-menu-item-label">Show files</span>
			</div>
			<div class="stand-menu-item" tabindex="0">
				<span class="stand-menu-item-label">Show folders</span>
			</div>
		</div>
	</div>
</div>
`;
