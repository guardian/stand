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
	display: inline-flex;
	-webkit-appearance: none;
	text-align: inherit;
	box-shadow: none;
	text-decoration: none;
	cursor: pointer;
	justify-content: center;
	align-items: center;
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
		display: flex;
		flex-direction: column;
		flex-wrap: wrap;
		gap: var(--stand-component-button-group-gap);
		width: var(--stand-component-button-group-width);
		justify-content: flex-start;
}

@media (min-width: 830px) {
	.stand-button-group {
		flex-direction: row;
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
