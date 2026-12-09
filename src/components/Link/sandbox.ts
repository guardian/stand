// Component Name
export const componentName = 'Link';

// Link - React sandbox example
export const componentTsx = /* javascript */ `import { Link } from '@guardian/stand/Link';

export const Component = () => (
	<Link href="#">Hello</Link>
);
`;

// Link - Custom component - CSS example
export const componentCss = /* css */ `
/* import the link styles */
@import '@guardian/stand/stand.css';

.stand-typography-body-sm {
	font: var(--stand-semantic-typography-body-sm-font);
	letter-spacing: var(--stand-semantic-typography-body-sm-letter-spacing);
	font-variation-settings: "wdth" var(--stand-semantic-typography-body-sm-font-width);
}
.stand-link {
	text-decoration: underline;
	text-decoration-style: solid;
	text-underline-offset: 8%;
	text-decoration-thickness: 5%;
	color: var(--stand-component-link-shared-enabled-color);
}

.stand-link[data-hovered] {
	color: var(--stand-component-link-shared-hover-color);
	cursor: var(--stand-component-link-shared-hover-cursor);
}

.stand-link[data-pressed] {
	color: var(--stand-component-link-shared-pressed-color);
}

.stand-link[data-disabled] {
	color: var(--stand-component-link-shared-disabled-color);
}

.stand-link[data-focus-visible] {
	outline: var(--stand-component-link-shared-focus-outline);
}
`;

export const componentHtml = /* html */ `<div class="container">
	<a class="stand-link stand-typography-body-sm" href="#">Default link</a></br>
	<a class="stand-link stand-typography-body-sm" href="#" data-hovered>Hovered link</a></br>
	<a class="stand-link stand-typography-body-sm" href="#" data-pressed>Pressed link</a></br>
	<a class="stand-link stand-typography-body-sm" href="#" data-disabled>Disabled link</a></br>
	<a class="stand-link stand-typography-body-sm" href="#" data-focus-visible>Focused link</a>
</div>
`;
