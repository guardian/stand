// Component Name
export const componentName = 'Badge';

// React sandbox example
export const componentTsx = /* javascript */ `import { Badge } from '@guardian/stand/Badge';

export const Component = () => (
	<>
		{/* default example */}
		<Badge color="green" size="md" weight="strong">
			This is the default badge
		</Badge>

		{/* styled example */}
		<Badge color="red" weight="light">
			This is a lightweight red badge
		</Badge>
	</>
);
`;

// Custom component - CSS example
export const componentCss = /* css */ `
/* import the badge styles */
@import '@guardian/stand/stand.css';

/* example setup of badge style */
.stand-badge {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding-top: var(--stand-component-badge-size-md-padding-top);
	padding-right: var(--stand-component-badge-size-md-padding-right);
	padding-bottom: var(--stand-component-badge-size-md-padding-bottom);
	padding-left: var(--stand-component-badge-size-md-padding-left);
	font: var(--stand-component-badge-size-md-weight-strong-typography-font);
	letter-spacing: var(--stand-component-badge-size-md-weight-strong-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-badge-size-md-weight-strong-typography-font-width);
	background: var(--stand-component-badge-color-green-weight-strong-background);
	color: var(--stand-component-badge-color-green-weight-strong-color);
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-badge">Vanilla CSS Badge</div>
</div>
`;
