// Component Name
export const componentName = 'TopBarItem';

// TopBarItem - React sandbox example
export const componentTsx = /* javascript */ `import { TopBarItem } from '@guardian/stand/TopBar';

export const Component = () => (
	<TopBarItem>Hello</TopBarItem>
);
`;

// TopBarItem - Custom component - CSS example
export const componentCss = /* css */ `
/* import the topbaritem styles */
@import '@guardian/stand/stand.css';

.stand-top-bar-item {
	display: var(--stand-component-top-bar-item-display);
	align-items: var(--stand-component-top-bar-item-align-items);
	height: var(--stand-component-top-bar-item-height);
	padding: var(--stand-component-top-bar-item-sm-padding-top) var(--stand-component-top-bar-item-sm-padding-right) var(--stand-component-top-bar-item-sm-padding-bottom) var(--stand-component-top-bar-item-sm-padding-left);
	border-right: var(--stand-component-top-bar-item-border);
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-top-bar-item">Hello</div>
</div>
`;
