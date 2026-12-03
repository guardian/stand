// Component Name
export const componentName = 'TopBar';

// TopBar - React sandbox example
export const componentTsx = /* javascript */ `import { TopBar, TopBarToolName } from '@guardian/stand/TopBar';

export const Component = () => (
	<TopBar><TopBarToolName name="Composer" favicon={{ letter: "C" }} /></TopBar>
);
`;

//Custom component - CSS example
export const componentCss = /* css */ `
/* import the styles */
@import '@guardian/stand/stand.css';

.stand-top-bar {
	display: var(--component-top-bar-display);
	justify-content: var(--component-top-bar-justify-content);
	height: var(--component-top-bar-height);
	border: var(--component-top-bar-border);
}

.stand-top-bar-lhs {
	display: var(--component-top-bar-display);
}

.stand-top-bar-tool-name {
	display: var(--component-top-bar-tool-name-display);
	align-items: var(--component-top-bar-tool-name-align-items);
	gap: var(--component-top-bar-tool-name-gap);
	font: var(--component-top-bar-tool-name-typography-font);
	letter-spacing: var(--component-top-bar-tool-name-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-top-bar-tool-name-typography-font-width);
}

.stand-favicon {
		background-color: var(--component-favicon-color-background);
		display: var(--component-favicon-display);
		align-items: var(--component-favicon-align-items);
		justify-content: var(--component-favicon-justify-content);
		width: var(--component-favicon-size);
		height: var(--component-favicon-size);
		user-select: var(--component-favicon-user-select);
		color: var(--component-favicon-color-text);
		font: var(--component-favicon-typography-font);
		letter-spacing: var(--component-favicon-typography-letter-spacing);
		font-variation-settings: "wdth" var(--component-favicon-typography-font-width);
}

.stand-top-bar-item {
	display: var(--component-top-bar-item-display);
	align-items: var(--component-top-bar-item-align-items);
	height: var(--component-top-bar-item-height);
	padding: var(--component-top-bar-item-sm-padding-top) var(--component-top-bar-item-sm-padding-right) var(--component-top-bar-item-sm-padding-bottom) var(--component-top-bar-item-sm-padding-left);
	border-right: var(--component-top-bar-item-border);
}

`;

export const componentHtml = /* html */ `
	<div class="stand-top-bar">
		<div class="stand-top-bar-lhs">
			<div class="stand-top-bar-tool-name stand-top-bar-item">
				<div class="stand-favicon">C</div>
				<div>Composer</div>
			</div>
			<div class="stand-top-bar-item">Item 1</div>
		</div>
	</div>
`;
