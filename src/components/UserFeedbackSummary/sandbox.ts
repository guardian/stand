// Component Name
export const componentName = 'UserFeedbackSummary';

// React sandbox example
export const componentTsx = /* javascript */ `import { UserFeedbackSummary } from '@guardian/stand/UserFeedbackSummary';

export const Component = () => (
	<>
		<UserFeedbackSummary level="error" title="Please select an audience segment">
			Additional help text can be provided here
		</UserFeedbackSummary>

		<UserFeedbackSummary level="warning" title="46 characters or fewer preferred">
			Additional help text can be provided here
		</UserFeedbackSummary>

		<UserFeedbackSummary level="success" title="Email newsletter sent" />

		<UserFeedbackSummary level="information" title="Your session will expire soon">
			Additional help text can be provided here
		</UserFeedbackSummary>

		<UserFeedbackSummary level="information" title="User feedback without icon" hideIcon>
			Additional help text can be provided here
		</UserFeedbackSummary>
	</>
);
`;

// Custom component - CSS example
export const componentCss = /* css */ `
/* import the user feedback summary styles */
@import '@guardian/stand/stand.css';

/* example setup of user feedback summary style */
.stand-user-feedback-summary {
	display: flex;
	gap: var(--stand-component-user-feedback-summary-shared-gap);
	border-width: var(--stand-component-user-feedback-summary-shared-border-width);
	border-style: var(--stand-component-user-feedback-summary-shared-border-style);
	padding-top: var(--stand-component-user-feedback-summary-shared-padding-top);
	padding-right: var(--stand-component-user-feedback-summary-shared-padding-right);
	padding-bottom: var(--stand-component-user-feedback-summary-shared-padding-bottom);
	padding-left: var(--stand-component-user-feedback-summary-shared-padding-left);
	max-width: var(--stand-component-user-feedback-summary-shared-max-width);
}

.stand-user-feedback-summary__icon {
	display:  var(--stand-component-icon-shared-display);
	font-size: var(--stand-component-icon-md-size);
}

.stand-user-feedback-summary__text {
	display: flex;
	flex-direction: column;
	gap: var(--stand-base-spacing-4-rem);
	margin-top: var(--stand-base-sizing-size1-rem);
}

.stand-user-feedback-summary__title {
	font: var(--stand-semantic-typography-body-bold-sm-font);
	letter-spacing: var(--stand-semantic-typography-body-bold-sm-letter-spacing);
	font-variation-settings: "wdth" var(--stand-semantic-typography-body-bold-sm-font-width);
}

.stand-user-feedback-summary__help {
	color: var(--stand-component-user-feedback-summary-shared-color);
	font: var(--stand-semantic-typography-body-sm-font);
	letter-spacing: var(--stand-semantic-typography-body-sm-letter-spacing);
	font-variation-settings: "wdth" var(--stand-semantic-typography-body-sm-font-width);
}

.stand-user-feedback-summary--error {
	border-color: var(--stand-component-user-feedback-summary-error-border-color);
	.stand-user-feedback-summary__icon,
	.stand-user-feedback-summary__title {
		color: var(--stand-component-user-feedback-summary-error-color);
	}
}

.stand-user-feedback-summary--success {
	border-color: var(--stand-component-user-feedback-summary-success-border-color);
	.stand-user-feedback-summary__icon,
	.stand-user-feedback-summary__title {
		color: var(--stand-component-user-feedback-summary-success-color);
	}
}
`;

export const componentHtml = /* html */ `
<div class="stand-user-feedback-summary stand-user-feedback-summary--error">
	<span class="material-symbols stand-user-feedback-summary__icon">warning</span>
	<div class="stand-user-feedback-summary__text">
		<span class="stand-user-feedback-summary__title">Please select an audience segment</span>
		<span class="stand-user-feedback-summary__help">Additional help text can be provided here</span>
	</div>
</div>
<div class="stand-user-feedback-summary stand-user-feedback-summary--success">
	<span class="material-symbols stand-user-feedback-summary__icon">sentiment_satisfied_alt</span>
	<div class="stand-user-feedback-summary__text">
		<strong class="stand-user-feedback-summary__title">Email newsletter sent</strong>
	</div>
</div>
`;
