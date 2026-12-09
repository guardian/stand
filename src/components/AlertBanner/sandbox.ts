// Component Name
export const componentName = 'AlertBanner';

// AlertBanner - React sandbox example
export const componentTsx = /* javascript */ `import { AlertBanner } from '@guardian/stand/AlertBanner';

export const Component = () => (
	<>
		<AlertBanner level="information">
			You are working in the CODE Environment
		</AlertBanner>
		<AlertBanner level="success" showIcon>
			Your changes have been published.
		</AlertBanner>
		<AlertBanner
			level="error"
			showIcon
			closeButtonProps={{ onPress: () => alert('Dismissed') }}
		>
			Unable to save changes.
		</AlertBanner>
	</>
);
`;

// AlertBanner - Custom component - CSS example
export const componentCss = /* css */ `
/* import the alertbanner styles */
@import '@guardian/stand/stand.css';

.stand-alert-banner {
	display: var(--stand-component-alert-banner-shared-display);
	align-items: var(--stand-component-alert-banner-shared-align-items);
	justify-content: var(--stand-component-alert-banner-shared-justify-content);
	padding: var(--stand-component-alert-banner-shared-padding-top)
		var(--stand-component-alert-banner-shared-padding-right)
		var(--stand-component-alert-banner-shared-padding-bottom)
		var(--stand-component-alert-banner-shared-padding-left);
	width: var(--stand-component-alert-banner-shared-width);
	height: var(--stand-component-alert-banner-shared-height);
}

.stand-alert-banner-content {
	display: var(--stand-component-alert-banner-shared-content-display);
	justify-content: var(--stand-component-alert-banner-shared-content-justify-content);
	gap: var(--stand-component-alert-banner-shared-content-gap);
	flex: var(--stand-component-alert-banner-shared-content-flex);
	height: var(--stand-component-alert-banner-shared-content-height);
	align-items: var(--stand-component-alert-banner-shared-content-align-items);
	color: var(--stand-component-alert-banner-shared-content-color);
	font: var(--stand-component-alert-banner-shared-content-typography-font);
	letter-spacing: var(--stand-component-alert-banner-shared-content-typography-letter-spacing);
	font-variation-settings: 'wdth'
		var(--stand-component-alert-banner-shared-content-typography-font-width);
}

.stand-alert-banner-content > .material-symbols {
	font-size: 1rem;
}

.stand-alert-banner-information .material-symbols {
	color: var(--stand-component-alert-banner-information-icon-color);
}

.stand-alert-banner-success .material-symbols {
	color: var(--stand-component-alert-banner-success-icon-color);
}

.stand-alert-banner-warning .material-symbols {
	color: var(--stand-component-alert-banner-warning-icon-color);
}

.stand-alert-banner-error .material-symbols {
	color: var(--stand-component-alert-banner-error-icon-color);
}

.stand-alert-banner-information {
	background-color: var(--stand-component-alert-banner-information-background-color);
}

.stand-alert-banner-success {
	background-color: var(--stand-component-alert-banner-success-background-color);
}

.stand-alert-banner-warning {
	background-color: var(--stand-component-alert-banner-warning-background-color);
}

.stand-alert-banner-error {
	background-color: var(--stand-component-alert-banner-error-background-color);
}

/* see IconButton for example of styling close button */
.stand-alert-banner-close {
	border: 0;
	background: transparent;
	cursor: pointer;
	padding: 0.125rem;
}
`;

export const componentHtml = /* html */ `<div class="container flow-column">
	<div class="stand-alert-banner stand-alert-banner-information">
		<div class="stand-alert-banner-content">
			You are working in the CODE Environment
		</div>
	</div>

	<div class="stand-alert-banner stand-alert-banner-success">
		<div class="stand-alert-banner-content">
			<span class="material-symbols">sentiment_satisfied</span>
			Your changes have been published.
		</div>
	</div>

	<div class="stand-alert-banner stand-alert-banner-error">
		<div class="stand-alert-banner-content">
			<span class="material-symbols">warning</span>
			Unable to save changes.
		</div>
		<button class="stand-alert-banner-close" aria-label="Close alert banner">x</button>
	</div>
</div>
`;
