// Component Name
export const componentName = 'TopBarNavigation';

// TopBarNavigation - React sandbox example
export const componentTsx = /* javascript */ `import { TopBarNavigation } from '@guardian/stand/TopBar';

export const Component = () => (
	<TopBarNavigation text="Recipe" icon="yakitori" />
);
`;

// TopBarNavigation - Custom component - CSS example
export const componentCss = /* css */ `
/* import the topbarnavigation styles */
@import '@guardian/stand/stand.css';

.stand-top-bar-navigation {
	display: var(--stand-component-top-bar-navigation-shared-display);
	align-items: var(--stand-component-top-bar-navigation-shared-align-items);
	color: var(--stand-component-top-bar-navigation-unselected-color);
	height: var(--stand-component-top-bar-navigation-shared-height);
	padding-top: var(--stand-component-top-bar-navigation-shared-padding-top);
	padding-right: var(--stand-component-top-bar-navigation-shared-padding-right);
	padding-bottom: var(--stand-component-top-bar-navigation-shared-padding-bottom);
	padding-left: var(--stand-component-top-bar-navigation-shared-padding-left);
	text-decoration: var(--stand-component-top-bar-navigation-shared-text-decoration);

	border-top: var(--stand-component-top-bar-navigation-shared-border-top);
	border-bottom: var(--stand-component-top-bar-navigation-unselected-border-bottom);

	&[data-hovered],
	&:hover {
		border-bottom: var(--stand-component-top-bar-navigation-selected-border-bottom);
		cursor: var(--stand-component-top-bar-navigation-shared-cursor);
	}

	&[data-focus-visible],
	&:focus-visible {
		outline: var(--stand-component-top-bar-navigation-shared-focus-visible-outline);
		border-bottom: var(--stand-component-top-bar-navigation-selected-border-bottom);
		outline-offset: var(--stand-component-top-bar-navigation-shared-focus-visible-outline-offset);
	}

	&[data-disabled] {
		cursor: var(--stand-component-top-bar-navigation-shared-disabled-cursor);
		color: var(--stand-component-top-bar-navigation-shared-disabled-color);
	}

	font: var(--stand-component-top-bar-navigation-md-typography-font);
	letter-spacing: var(--stand-component-top-bar-navigation-md-typography-letter-spacing);
	font-variation-settings: 'wdth'
		var(--stand-component-top-bar-navigation-md-typography-font-width);
}

.stand-navigation-text {
	margin-left: var(--stand-component-top-bar-navigation-text-margin-left);
}

.stand-expand-more {
	margin-top: var(--stand-component-top-bar-navigation-expand-more-padding-top);
	margin-left: var(--stand-component-top-bar-navigation-expand-more-padding-left);
}
`;

export const componentHtml = /* html */ `<div class="container">
	<span class="stand-top-bar-navigation">
		<span class="material-symbols " >file_upload</span>
		<span class="stand-navigation-text">Navigation</span>
		<div class="stand-expand-more">
			<span class="material-symbols" >keyboard_arrow_down</span>
		</div>
	</span>
</div>
`;
