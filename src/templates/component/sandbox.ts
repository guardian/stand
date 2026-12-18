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
	</>
);

`;

// Custom component - CSS example
export const componentCss = /* css */ `
@import '@guardian/stand/stand.css';

/* Example custom component styles */
.stand-template-component {
	background-color: var(--stand-component-template-component-color-background);
	color: var(--stand-component-template-component-color-text);
}
`;

export const componentHtml = /* html */ `<div class="stand-template-component">
	<p>template component</p>
	<p>hello world</p>
</div>`;
