// Component Name
export const componentName = 'Typography';

// React sandbox example
export const componentTsx = /* javascript */ `import { Typography } from '@guardian/stand/Typography';

export const Component = () => (
	<>
		{/* Paragraph element with default body-md preset and text children */}
		<Typography element="h2" variant="headingXl">Wow! A heading!</Typography>

		{/* Paragraph element with default body-md preset and text children */}
		<Typography>Body text here</Typography>

		{/* Div with an italic text wrapped inside */}
		<Typography element="div" variant="body-md">Some text, with <Typography element="i" variant="body-italic-md">even more text</Typography></Typography>
	</>
);

`;

// Custom component - CSS example
export const componentCss = /* css */ `@import '@guardian/stand/stand.css';

    /* shared typography styles for all variants */
    .stand-typography {
    	color: var(--stand-component-typography-color);
    }

    /* example setup of heading-xl */
    .stand-typography-heading-xl {
		font: var(--stand-semantic-typography-heading-xl-font);
		letter-spacing: var(--stand-semantic-typography-heading-xl-letter-spacing);
		font-variation-settings: "wdth" var(--stand-semantic-typography-heading-xl-font-width);
	}

    /* example setup of standard body text */
    .stand-typography-body-md {
		font: var(--stand-semantic-typography-body-md-font);
		letter-spacing: var(--stand-semantic-typography-body-md-letter-spacing);
		font-variation-settings: "wdth" var(--stand-semantic-typography-body-md-font-width);
	}

	/* example setup of italic body text */
	.stand-typography-body-italic-md {
		font: var(--stand-semantic-typography-body-italic-md-font);
		letter-spacing: var(--stand-semantic-typography-body-italic-md-letter-spacing);
		font-variation-settings: "wdth" var(--stand-semantic-typography-body-italic-md-font-width);
	}
`;

export const componentHtml = /* html */ `<div class="container flow-column">
    <h2 class="stand-typography stand-typography-heading-xl">Wow! A heading!</h2>

	<p class="stand-typography stand-typography-body-md">Body text here</p>

	<div class="stand-typography stand-typography-body-md">Some text, with <i class="stand-typography stand-typography-body-italic-md">even more text</i></div>
</div>
`;
