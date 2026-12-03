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
		display: var(--component-button-shared-display);
		-webkit-appearance: var(--component-button-shared-webkit-appearance);
		text-align: var(--component-button-shared-text-align);
		box-shadow: var(--component-button-shared-box-shadow);
		text-decoration: var(--component-button-shared-text-decoration);
		cursor: var(--component-button-shared-cursor);
		justify-content: var(--component-button-shared-justify-content);
		align-items: var(--component-button-shared-align-items);
	}
	.stand-icon-button:focus-visible {
		outline: var(--component-button-shared-focus-visible-outline);
		outline-offset: var(--component-button-shared-focus-visible-outline-offset);
	}
	.stand-icon-button:disabled {
		cursor: var(--component-button-shared-disabled-cursor);
	}

	/* example setup of button/link button style using md size and emphasised primary variant */
	.stand-icon-button-primary {
		color: var(--component-button-primary-shared-color);
		background: var(
			--component-button-primary-shared-background-color
		);
		width: var(--component-button-primary-md-icon-button-width);
		height: var(--component-button-primary-md-height);
		padding: 0;
		font: var(--component-button-primary-md-typography-font);
		letter-spacing: var(
			--component-button-primary-md-typography-letter-spacing
		);
		font-variation-settings: "wdth"
			var(--component-button-primary-md-typography-font-width);
		border: var(--component-button-primary-shared-border);
		border-radius: var(
			--component-button-primary-shared-border-radius
		);
	}
	.stand-icon-button-primary:hover {
		background: var(
			--component-button-primary-shared-hover-background-color
		);
		border: var(--component-button-primary-shared-hover-border);
	}
	.stand-icon-button-primary:active {
		background: var(
			--component-button-primary-shared-active-background-color
		);
		border: var(--component-button-primary-shared-active-border);
	}
	.stand-icon-button-primary:disabled {
		color: var(--component-button-primary-shared-disabled-color);
		background: var(
			--component-button-primary-shared-disabled-background-color
		);
		border: var(--component-button-primary-shared-disabled-border);
	}
	.stand-icon-button-primary > .material-symbols {
		font-size: var(--component-button-primary-md-icon-size);
	}

	/* example setup of button/link button style using md size and neutral secondary variant */
	.stand-icon-button-tertiary {
		color: var(--component-button-tertiary-shared-color);
		background: var(--component-button-tertiary-shared-background-color);
		width: var(--component-button-tertiary-md-icon-button-width);
		height: var(--component-button-tertiary-md-height);
		padding: 0;
		font: var(--component-button-tertiary-md-typography-font);
		letter-spacing: var(
			--component-button-tertiary-md-typography-letter-spacing
		);
		font-variation-settings: "wdth"
			var(--component-button-tertiary-md-typography-font-width);
		border: var(--component-button-tertiary-shared-border);
		border-radius: var(--component-button-tertiary-shared-border-radius);
	}
	.stand-icon-button-tertiary:hover {
		background: var(
			--component-button-tertiary-shared-hover-background-color
		);
		border: var(--component-button-tertiary-shared-hover-border);
	}
	.stand-icon-button-tertiary:active {
		background: var(
			--component-button-tertiary-shared-active-background-color
		);
		border: var(--component-button-tertiary-shared-active-border);
	}
	.stand-icon-button-tertiary:disabled, .stand-icon-button-tertiary[data-disabled] {
		color: var(--component-button-tertiary-shared-disabled-color);
		background: var(
			--component-button-tertiary-shared-disabled-background-color
		);
		border: var(--component-button-tertiary-shared-disabled-border);
	}
	.stand-icon-button-tertiary > .material-symbols {
		font-size: var(--component-button-tertiary-md-icon-size);
	}

`;

export const componentHtml = /* html */ `<div class="container">
    <button class="stand-icon-button stand-icon-button-primary" title="Summon a raven" aria-label="Summon a raven"><span class="material-symbols" aria-hidden="true">raven</span></button>
    <button class="stand-icon-button stand-icon-button-tertiary" disabled title="Consult with an owl" aria-label="Consult with an owl"><span class="material-symbols" aria-hidden="true">owl</span></button>
</div>
`;
