// Component Name
export const componentName = 'TemplateComponent';

// React sandbox example
export const componentTsx = /* javascript */ `import { TemplateComponent } from '@guardian/stand/TemplateComponent';

export const Component = () => (
	<>
		{/* default example */}
		<TemplateComponent />

		{/* custom message example */}
		<TemplateComponent message="hi there" />

);

`;

// Custom component - CSS example
export const componentCss = /* css */ `
/* import the templateComponent styles */
@import '@guardian/stand/stand.css';

/* example setup of templateComponent style */
.stand-template-component {
	background-color: var(--stand-component-template-component-color-background);
	display: var(--stand-component-template-component-display);
	align-items: var(--stand-component-template-component-align-items);
	justify-content: var(--stand-component-template-component-justify-content);
	width: var(--stand-component-template-component-size);
	height: var(--stand-component-template-component-size);
	user-select: var(--stand-component-template-component-user-select);
	color: var(--stand-component-template-component-color-text);
	font: var(--stand-component-template-component-typography-font);
	letter-spacing: var(--stand-component-template-component-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-template-component-typography-font-width);
}

.stand-template-component-icon {
	display: var(--stand-component-icon-shared-display);
	user-select: var(--stand-component-icon-shared-user-select);
	font-size: var(--stand-component-icon-md-size);
}

.stand-template-component-icon-color-svg > svg {
	width: var(--stand-component-icon-md-size);
	height: var(--stand-component-icon-md-size);
	fill: var(--stand-component-template-component-color-text);
}

/* example setup for templateComponent image */
.stand-template-component > img {
	width: 100%;
	height: 100%;
	object-fit: cover;
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-template-component">C</div>
    <div class="stand-template-component">
		<span class="material-symbols stand-template-component-icon">raven</span>
    </div>
    <div class="stand-template-component">
        <span class="stand-template-component-icon stand-template-component-icon-color-svg"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"/></svg></span>
    </div>
    <div class="stand-template-component">
    	<img src="https://uploads.guimcode.co.uk/2026/01/27/f85e2e477ce54f4c3b671faa5cd21673aa9f8072fddb5d70a73e6038dc812eec.jpg" alt="Mahesh Makani" />
    </div>
</div>
`;
