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
	display: flex;
	justify-content: flex-start;
	height: var(--stand-component-top-bar-height);
	border-top: var(--stand-component-top-bar-border-top);
	border-right: var(--stand-component-top-bar-border-right);
	border-bottom: var(--stand-component-top-bar-border-bottom);
	border-left: var(--stand-component-top-bar-border-left);
}

.stand-top-bar-lhs {
	display: flex;
}

.stand-top-bar-tool-name {
	display: flex;
	align-items: center;
	gap: var(--stand-component-top-bar-tool-name-gap);
	font: var(--stand-component-top-bar-tool-name-typography-font);
	letter-spacing: var(--stand-component-top-bar-tool-name-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-top-bar-tool-name-typography-font-width);
}

.stand-favicon {
		background-color: var(--stand-component-favicon-color-background);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--stand-component-favicon-size);
		height: var(--stand-component-favicon-size);
		user-select: none;
		color: var(--stand-component-favicon-color-text);
		font: var(--stand-component-favicon-typography-font);
		letter-spacing: var(--stand-component-favicon-typography-letter-spacing);
		font-variation-settings: "wdth" var(--stand-component-favicon-typography-font-width);
}

.stand-top-bar-item {
	display: flex;
	align-items: center;
	height: var(--stand-component-top-bar-item-height);
	padding: var(--stand-component-top-bar-item-sm-padding-top) var(--stand-component-top-bar-item-sm-padding-right) var(--stand-component-top-bar-item-sm-padding-bottom) var(--stand-component-top-bar-item-sm-padding-left);
	border-right: var(--stand-component-top-bar-item-border);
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
