// Component Name
export const componentName = 'TopBarToolName';

// TopBarToolName - React sandbox example
export const componentTsx = /* javascript */ `import { TopBarToolName } from '@guardian/stand/TopBar';

export const Component = () => {
	return (
		<>
			<TopBarToolName
				name="Songwriter"
				favicon={{ type: 'letter', letter: 'S' }}
				subsection="Article"
				subsectionIcon="menu"
			/>
		</>
	);
};
`;

// Toolname - Custom component - CSS example
export const componentCss = /* css */ `@import "@guardian/stand/stand.css";

    /* example setup of tool name */
    .stand-topbar-toolname {
		display: var(--stand-component-top-bar-tool-name-display);
		align-items: var(--stand-component-top-bar-tool-name-align-items);
		gap: var(--stand-component-top-bar-tool-name-gap);
		font: var(--stand-component-top-bar-tool-name-typography-font);
		letter-spacing: var(--stand-component-top-bar-tool-name-typography-letter-spacing);
		font-variation-settings: "wdth" var(--stand-component-top-bar-tool-name-typography-font-width);
    }

	.stand-topbar-toolname-divider {
		border-right: var(--stand-component-top-bar-tool-name-divider-border);
		height: var(--stand-component-top-bar-tool-name-divider-height);
	}

	.stand-topbar-toolname-subsection {
		display: var(--stand-component-top-bar-tool-name-display);
		align-items: var(--stand-component-top-bar-tool-name-align-items);
		gap: var(--stand-component-top-bar-tool-name-subsection-gap);
		font: var(--stand-component-top-bar-tool-name-subsection-typography-font);
		letter-spacing: var(--stand-component-top-bar-tool-name-subsection-typography-letter-spacing);
		font-variation-settings: "wdth" var(--stand-component-top-bar-tool-name-subsection-typography-font-width)
	}

	.stand-favicon {
		background-color: var(--stand-component-favicon-color-background);
		display: var(--stand-component-favicon-display);
		align-items: var(--stand-component-favicon-align-items);
		justify-content: var(--stand-component-favicon-justify-content);
		width: var(--stand-component-favicon-size);
		height: var(--stand-component-favicon-size);
		user-select: var(--stand-component-favicon-user-select);
		color: var(--stand-component-favicon-color-text);
		font: var(--stand-component-favicon-typography-font);
		letter-spacing: var(--stand-component-favicon-typography-letter-spacing);
		font-variation-settings: "wdth" var(--stand-component-favicon-typography-font-width);
	}

`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-topbar-toolname">
		<div class="stand-favicon">S</div>
		<div>Songwriter</div>
		<div class="stand-topbar-toolname-divider">&nbsp;</div>
		 <div class="stand-topbar-toolname-subsection">
			 <div><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"></path></svg></div>
			 <div>Article</div>
		</div>
	</div>
</div>`;
