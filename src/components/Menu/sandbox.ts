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
	overflow: var(--component-menu-popover-shared-overflow);
	max-width: var(--component-menu-popover-md-max-width);
	width: var(--component-menu-popover-md-width);
	box-shadow: var(--component-menu-popover-shared-shadow);
}

/* Menu list */
.stand-menu {
	display: var(--component-menu-menu-shared-display);
	flex-direction: var(--component-menu-menu-shared-flex-direction);
	background: var(--component-menu-menu-shared-background-color);
	border: var(--component-menu-menu-shared-border);
}

/* Menu section header */
.stand-menu-section-header {
	display: var(--component-menu-menu-section-header-shared-display);
	align-items: var(--component-menu-menu-section-header-shared-align-items);
	padding: var(--component-menu-menu-section-header-shared-padding-top)
		var(--component-menu-menu-section-header-shared-padding-right)
		var(--component-menu-menu-section-header-shared-padding-bottom)
		var(--component-menu-menu-section-header-shared-padding-left);
	height: var(--component-menu-menu-section-header-md-height);
	background: var(--component-menu-menu-section-header-shared-background-color);
	font: var(--component-menu-menu-section-header-md-typography-font);
	letter-spacing: var(--component-menu-menu-section-header-md-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-menu-menu-section-header-md-typography-font-width);
}

/* Menu item */
.stand-menu-item {
	display: var(--component-menu-menu-item-shared-display);
	grid-template-columns: var(--component-menu-menu-item-shared-grid-template-columns);
	grid-template-areas: var(--component-menu-menu-item-shared-grid-template-areas);
	gap: var(--component-menu-menu-item-shared-gap);
	align-items: var(--component-menu-menu-item-shared-align-items);
	padding: var(--component-menu-menu-item-shared-padding-top)
		var(--component-menu-menu-item-shared-padding-right)
		var(--component-menu-menu-item-shared-padding-bottom)
		var(--component-menu-menu-item-shared-padding-left);
	border-bottom: var(--component-menu-menu-item-shared-border-bottom);
	cursor: pointer;
}
.stand-menu-item-with-description {
	grid-template-areas: var(--component-menu-menu-item-shared-grid-template-areas-with-description);
}
.stand-menu-item:last-child {
	border-bottom: var(--component-menu-menu-item-shared-last-child-border-bottom);
}
.stand-menu-item:hover {
	background: var(--component-menu-menu-item-shared-hover-background-color);
}
.stand-menu-item:focus-visible {
	outline: var(--component-menu-menu-item-shared-focus-visible-outline);
	outline-offset: var(--component-menu-menu-item-shared-focus-visible-outline-offset);
	background: var(--component-menu-menu-item-shared-hover-background-color);
}

.stand-menu-item-icon {
	grid-area: var(--component-menu-menu-item-shared-icon-grid-area);
	align-self: var(--component-menu-menu-item-shared-icon-align-self);
	color: var(--component-menu-menu-item-shared-icon-color);
	font-size: var(--component-menu-menu-item-md-icon-size);
	line-height: var(--component-menu-menu-item-md-icon-line-height);
}
.stand-menu-item-label {
	grid-area: var(--component-menu-menu-item-shared-label-grid-area);
	color: var(--component-menu-menu-item-shared-label-color);
	font: var(--component-menu-menu-item-shared-label-typography-font);
	letter-spacing: var(--component-menu-menu-item-shared-label-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-menu-menu-item-shared-label-typography-font-width);
}
.stand-menu-item-description {
	grid-area: var(--component-menu-menu-item-shared-description-grid-area);
	color: var(--component-menu-menu-item-shared-description-color);
	font: var(--component-menu-menu-item-shared-description-typography-font);
	letter-spacing: var(--component-menu-menu-item-shared-description-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-menu-menu-item-shared-description-typography-font-width);
}
.stand-menu-item-aside {
	grid-area: var(--component-menu-menu-item-shared-aside-grid-area);
	justify-self: var(--component-menu-menu-item-shared-aside-justify-self);
	color: var(--component-menu-menu-item-shared-aside-color);
	font: var(--component-menu-menu-item-shared-aside-typography-font);
	letter-spacing: var(--component-menu-menu-item-shared-aside-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-menu-menu-item-shared-aside-typography-font-width);
}

/* Separator */
.stand-menu-separator {
	background-color: var(--component-menu-menu-separator-shared-background-color);
	height: var(--component-menu-menu-separator-shared-height);
	width: var(--component-menu-menu-separator-shared-width);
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
