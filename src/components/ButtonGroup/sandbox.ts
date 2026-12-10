// Component Name
export const componentName = 'ButtonGroup';

// React sandbox example
export const componentTsx = /* javascript */ `
import { Button } from '@guardian/stand/Button';
import { ButtonGroup } from '@guardian/stand/ButtonGroup';

export const Component = () => (
	<ButtonGroup>
		<Button variant="tertiary">Stay on this step</Button>
		<Button>Discard changes and skip</Button>
	</ButtonGroup>
);
`;

// Custom component - CSS example
export const componentCss = /* css */ `@import '@guardian/stand/stand.css';

/* shared button styles for all variants */
.stand-button {
	display: var(--stand-component-button-shared-display);
	-webkit-appearance: var(--stand-component-button-shared-webkit-appearance);
	text-align: var(--stand-component-button-shared-text-align);
	box-shadow: var(--stand-component-button-shared-box-shadow);
	text-decoration: var(--stand-component-button-shared-text-decoration);
	cursor: var(--stand-component-button-shared-cursor);
	justify-content: var(--stand-component-button-shared-justify-content);
	align-items: var(--stand-component-button-shared-align-items);
}
.stand-button:focus-visible {
	outline: var(--stand-component-button-shared-focus-visible-outline);
	outline-offset: var(--stand-component-button-shared-focus-visible-outline-offset);
}

/* example setup of button/link button style using md size and emphasised primary variant */
.stand-button-primary {
	color: var(--stand-component-button-primary-shared-color);
	background: var(
		--stand-component-button-primary-shared-background-color
	);
	height: var(--stand-component-button-primary-md-height);
	padding: var(--stand-component-button-primary-md-padding-top)
	var(--stand-component-button-primary-md-padding-right)
	var(--stand-component-button-primary-md-padding-bottom)
	var(--stand-component-button-primary-md-padding-left);
	font: var(--stand-component-button-primary-md-typography-font);
	letter-spacing: var(
		--stand-component-button-primary-md-typography-letter-spacing
	);
	font-variation-settings: "wdth"
	var(--stand-component-button-primary-md-typography-font-width);
	border: var(--stand-component-button-primary-shared-border);
	border-radius: var(
		--stand-component-button-primary-shared-border-radius
	);
}
.stand-button-primary:hover {
	background: var(
		--stand-component-button-primary-shared-hover-background-color
	);
	border: var(--stand-component-button-primary-shared-hover-border);
}
.stand-button-primary:active {
	background: var(
		--stand-component-button-primary-shared-active-background-color
	);
	border: var(--stand-component-button-primary-shared-active-border);
}

/* example setup of button group style */
.stand-button-group {
		display: var(--stand-component-button-group-display);
		flex-direction: var(--stand-component-button-group-flex-direction);
		flex-wrap: var(--stand-component-button-group-flex-wrap);
		gap: var(--stand-component-button-group-gap);
		width: var(--stand-component-button-group-width);
		justify-content: var(--stand-component-button-group-justify-content);
}

@media (min-width: 830px) {
	.stand-button-group {
		flex-direction: var(--stand-component-button-group-md-flex-direction);
	}
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-button-group">
		<button class="stand-button stand-button-primary">
			Button one
		</button>
		<button class="stand-button stand-button-primary">
			Button two
		</button>
	</div>
`;
