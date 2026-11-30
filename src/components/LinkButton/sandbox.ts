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
    	display: var(--component-button-shared-display);
    	-webkit-appearance: var(--component-button-shared-webkit-appearance);
    	text-align: var(--component-button-shared-text-align);
    	box-shadow: var(--component-button-shared-box-shadow);
    	text-decoration: var(--component-button-shared-text-decoration);
    	cursor: var(--component-button-shared-cursor);
    	justify-content: var(--component-button-shared-justify-content);
    	align-items: var(--component-button-shared-align-items);
    }
    .stand-button:focus-visible {
    	outline: var(--component-button-shared-focus-visible-outline);
    	outline-offset: var(--component-button-shared-focus-visible-outline-offset);
    }
    .stand-button:disabled {
    	cursor: var(--component-button-shared-disabled-cursor);
    }

    /* example setup of button/link button style using md size and emphasised primary variant */
    .stand-button-primary {
    	color: var(--component-button-primary-shared-color);
    	background: var(
    		--component-button-primary-shared-background-color
    	);
    	height: var(--component-button-primary-md-height);
    	padding: var(--component-button-primary-md-padding-top)
    	var(--component-button-primary-md-padding-right)
    	var(--component-button-primary-md-padding-bottom)
    	var(--component-button-primary-md-padding-left);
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
    .stand-button-primary:hover {
    	background: var(
    		--component-button-primary-shared-hover-background-color
    	);
    	border: var(--component-button-primary-shared-hover-border);
    }
    .stand-button-primary:active {
    	background: var(
    		--component-button-primary-shared-active-background-color
    	);
    	border: var(--component-button-primary-shared-active-border);
    }
    .stand-button-primary:disabled, .stand-button-primary[data-disabled] {
    	color: var(--component-button-primary-shared-disabled-color);
    	background: var(
    		--component-button-primary-shared-disabled-background-color
    	);
    	border: var(--component-button-primary-shared-disabled-border);
    	}
    	.stand-button-primary > .material-symbols {
    	font-size: var(--component-button-primary-md-icon-size);
    	}
    	.stand-button-primary:has(> .material-symbols) {
    	padding-left: var(
    		--component-button-primary-md-padding-with-icon-icon-left-left
    	);
    	gap: var(--component-button-primary-md-icon-gap);
    }

    /* example setup of button/link button style using md size and neutral secondary variant */
    .stand-button-tertiary {
    	color: var(--component-button-tertiary-shared-color);
    	background: var(--component-button-tertiary-shared-background-color);
    	height: var(--component-button-tertiary-md-height);
    	padding: var(--component-button-tertiary-md-padding-top)
    	var(--component-button-tertiary-md-padding-right)
    	var(--component-button-tertiary-md-padding-bottom)
    	var(--component-button-tertiary-md-padding-left);
    	font: var(--component-button-tertiary-md-typography-font);
    	letter-spacing: var(
    		--component-button-tertiary-md-typography-letter-spacing
    	);
    	font-variation-settings: "wdth"
    	var(--component-button-tertiary-md-typography-font-width);
    	border: var(--component-button-tertiary-shared-border);
    	border-radius: var(--component-button-tertiary-shared-border-radius);
    }
    .stand-button-tertiary:hover {
    	background: var(
    		--component-button-tertiary-shared-hover-background-color
    	);
    	border: var(--component-button-tertiary-shared-hover-border);
    }
    .stand-button-tertiary:active {
    	background: var(
    		--component-button-tertiary-shared-active-background-color
    	);
    	border: var(--component-button-tertiary-shared-active-border);
    }
    .stand-button-tertiary:disabled, .stand-button-tertiary[data-disabled] {
    	color: var(--component-button-tertiary-shared-disabled-color);
    	background: var(
    		--component-button-tertiary-shared-disabled-background-color
    	);
    	border: var(--component-button-tertiary-shared-disabled-border);
    }
    .stand-button-tertiary > .material-symbols {
    	font-size: var(--component-button-tertiary-md-icon-size);
    }
    .stand-button-tertiary:has(> .material-symbols) {
    	padding-left: var(
    		--component-button-tertiary-md-padding-with-icon-icon-left-left
    	);
    	gap: var(--component-button-tertiary-md-icon-gap);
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
