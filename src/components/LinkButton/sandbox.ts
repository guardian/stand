// Component Name
export const componentName = 'LinkButton';

// React sandbox example
export const componentTsx = /* javascript */ `import { LinkButton } from '@guardian/stand/LinkButton';

export const Component = () => (
	<>
		<div className="container">
			<LinkButton href="#">
          		LinkButton
			</LinkButton>
			<LinkButton isDisabled variant="secondary">
				Disabled LinkButton
			</LinkButton>
		</div>
		<div className="container">
			<LinkButton
				href="#"
				icon="raven"
			>
				LinkButton with Icon
			</LinkButton>
			<LinkButton
				isDisabled
				href="#"
				variant="tertiary"
				icon="owl"
			>
				Disabled LinkButton with Icon
			</LinkButton>
		</div>
	</>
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
    .stand-button:disabled {
    	cursor: var(--stand-component-button-shared-disabled-cursor);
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
    .stand-button-primary:disabled, .stand-button-primary[data-disabled] {
    	color: var(--stand-component-button-primary-shared-disabled-color);
    	background: var(
    		--stand-component-button-primary-shared-disabled-background-color
    	);
    	border: var(--stand-component-button-primary-shared-disabled-border);
    	}
    	.stand-button-primary > .material-symbols {
    	font-size: var(--stand-component-button-primary-md-icon-size);
    	}
    	.stand-button-primary:has(> .material-symbols) {
    	padding-left: var(
    		--stand-component-button-primary-md-padding-with-icon-icon-left-left
    	);
    	gap: var(--stand-component-button-primary-md-icon-gap);
    }

    /* example setup of button/link button style using md size and neutral secondary variant */
    .stand-button-tertiary {
    	color: var(--stand-component-button-tertiary-shared-color);
    	background: var(--stand-component-button-tertiary-shared-background-color);
    	height: var(--stand-component-button-tertiary-md-height);
    	padding: var(--stand-component-button-tertiary-md-padding-top)
    	var(--stand-component-button-tertiary-md-padding-right)
    	var(--stand-component-button-tertiary-md-padding-bottom)
    	var(--stand-component-button-tertiary-md-padding-left);
    	font: var(--stand-component-button-tertiary-md-typography-font);
    	letter-spacing: var(
    		--stand-component-button-tertiary-md-typography-letter-spacing
    	);
    	font-variation-settings: "wdth"
    	var(--stand-component-button-tertiary-md-typography-font-width);
    	border: var(--stand-component-button-tertiary-shared-border);
    	border-radius: var(--stand-component-button-tertiary-shared-border-radius);
    }
    .stand-button-tertiary:hover {
    	background: var(
    		--stand-component-button-tertiary-shared-hover-background-color
    	);
    	border: var(--stand-component-button-tertiary-shared-hover-border);
    }
    .stand-button-tertiary:active {
    	background: var(
    		--stand-component-button-tertiary-shared-active-background-color
    	);
    	border: var(--stand-component-button-tertiary-shared-active-border);
    }
    .stand-button-tertiary:disabled, .stand-button-tertiary[data-disabled] {
    	color: var(--stand-component-button-tertiary-shared-disabled-color);
    	background: var(
    		--stand-component-button-tertiary-shared-disabled-background-color
    	);
    	border: var(--stand-component-button-tertiary-shared-disabled-border);
    }
    .stand-button-tertiary > .material-symbols {
    	font-size: var(--stand-component-button-tertiary-md-icon-size);
    }
    .stand-button-tertiary:has(> .material-symbols) {
    	padding-left: var(
    		--stand-component-button-tertiary-md-padding-with-icon-icon-left-left
    	);
    	gap: var(--stand-component-button-tertiary-md-icon-gap);
    }

`;

export const componentHtml = /* html */ `<div class="container flow-column">
    <div class="container">
    	<a href="#" class="stand-button stand-button-primary">LinkButton</a>
    	<a class="stand-button stand-button-tertiary" data-disabled>Disabled LinkButton</a>
    </div>

    <div class="container">
    	<a href="#" class="stand-button stand-button-primary"><span class="material-symbols">raven</span>LinkButton with Icon</a>
    	<a class="stand-button stand-button-tertiary" data-disabled><span class="material-symbols">owl</span>Disabled LinkButton with Icon</a>
    </div>

</div>
`;
