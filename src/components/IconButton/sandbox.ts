// Component Name
export const componentName = 'IconButton';

// React sandbox example
export const componentTsx = /* javascript */ `import { IconButton } from "@guardian/stand/IconButton";

export const Component = () => (
	<>
		<IconButton
          onPress={() => alert("You summoned a raven!")}
          symbol="raven"
          ariaLabel="Summon a raven"
        />
        <IconButton
          isDisabled
          onPress={() => alert("You consulted with an owl!")}
          symbol="owl"
          ariaLabel="Consult with an owl"
		  variant="tertiary"
        />
	</>
);

`;

// Custom component - CSS example
export const componentCss = /* css */ `@import '@guardian/stand/stand.css';

    /* shared button styles for all variants */
	.stand-icon-button {
		display: var(--stand-component-button-shared-display);
		-webkit-appearance: var(--stand-component-button-shared-webkit-appearance);
		text-align: var(--stand-component-button-shared-text-align);
		box-shadow: var(--stand-component-button-shared-box-shadow);
		text-decoration: var(--stand-component-button-shared-text-decoration);
		cursor: var(--stand-component-button-shared-cursor);
		justify-content: var(--stand-component-button-shared-justify-content);
		align-items: var(--stand-component-button-shared-align-items);
	}
	.stand-icon-button:focus-visible {
		outline: var(--stand-component-button-shared-focus-visible-outline);
		outline-offset: var(--stand-component-button-shared-focus-visible-outline-offset);
	}
	.stand-icon-button:disabled {
		cursor: var(--stand-component-button-shared-disabled-cursor);
	}

	/* example setup of button/link button style using md size and emphasised primary variant */
	.stand-icon-button-primary {
		color: var(--stand-component-button-primary-shared-color);
		background: var(
			--stand-component-button-primary-shared-background-color
		);
		width: var(--stand-component-button-primary-md-icon-button-width);
		height: var(--stand-component-button-primary-md-height);
		padding: 0;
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
	.stand-icon-button-primary:hover {
		background: var(
			--stand-component-button-primary-shared-hover-background-color
		);
		border: var(--stand-component-button-primary-shared-hover-border);
	}
	.stand-icon-button-primary:active {
		background: var(
			--stand-component-button-primary-shared-active-background-color
		);
		border: var(--stand-component-button-primary-shared-active-border);
	}
	.stand-icon-button-primary:disabled {
		color: var(--stand-component-button-primary-shared-disabled-color);
		background: var(
			--stand-component-button-primary-shared-disabled-background-color
		);
		border: var(--stand-component-button-primary-shared-disabled-border);
	}
	.stand-icon-button-primary > .material-symbols {
		font-size: var(--stand-component-button-primary-md-icon-size);
	}

	/* example setup of button/link button style using md size and neutral secondary variant */
	.stand-icon-button-tertiary {
		color: var(--stand-component-button-tertiary-shared-color);
		background: var(--stand-component-button-tertiary-shared-background-color);
		width: var(--stand-component-button-tertiary-md-icon-button-width);
		height: var(--stand-component-button-tertiary-md-height);
		padding: 0;
		font: var(--stand-component-button-tertiary-md-typography-font);
		letter-spacing: var(
			--stand-component-button-tertiary-md-typography-letter-spacing
		);
		font-variation-settings: "wdth"
			var(--stand-component-button-tertiary-md-typography-font-width);
		border: var(--stand-component-button-tertiary-shared-border);
		border-radius: var(--stand-component-button-tertiary-shared-border-radius);
	}
	.stand-icon-button-tertiary:hover {
		background: var(
			--stand-component-button-tertiary-shared-hover-background-color
		);
		border: var(--stand-component-button-tertiary-shared-hover-border);
	}
	.stand-icon-button-tertiary:active {
		background: var(
			--stand-component-button-tertiary-shared-active-background-color
		);
		border: var(--stand-component-button-tertiary-shared-active-border);
	}
	.stand-icon-button-tertiary:disabled, .stand-icon-button-tertiary[data-disabled] {
		color: var(--stand-component-button-tertiary-shared-disabled-color);
		background: var(
			--stand-component-button-tertiary-shared-disabled-background-color
		);
		border: var(--stand-component-button-tertiary-shared-disabled-border);
	}
	.stand-icon-button-tertiary > .material-symbols {
		font-size: var(--stand-component-button-tertiary-md-icon-size);
	}

`;

export const componentHtml = /* html */ `<div class="container">
    <button class="stand-icon-button stand-icon-button-primary" title="Summon a raven" aria-label="Summon a raven"><span class="material-symbols" aria-hidden="true">raven</span></button>
    <button class="stand-icon-button stand-icon-button-tertiary" disabled title="Consult with an owl" aria-label="Consult with an owl"><span class="material-symbols" aria-hidden="true">owl</span></button>
</div>
`;
