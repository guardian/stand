// Component Name
export const componentName = 'TextInput';

// TextInput - React sandbox example
export const componentTsx = /* javascript */ `import { TextInput } from '@guardian/stand/TextInput';

export const Component = () => (
	<>
		<TextInput
			label="Name"
			description="This is a description for the text input."
		/>

		<TextInput
			size="sm"
			label="Username"
			isInvalid
			defaultValue="guardian_user"
			error="Username is already taken"
		/>

		<TextInput
			label="Password"
			description="Showing a different type"
			type="password"
		/>

		<TextInput label="Notes" isDisabled defaultValue="Read only content" />
	</>
);
`;

// TextInput - Custom component - CSS example
export const componentCss = /* css */ `
/* import the text input, form, inline message styles */
@import '@guardian/stand/stand.css';

/* inline message styles - error */
.stand-inline-message {
  display: var(--stand-component-inline-message-shared-display);
  align-items: var(--stand-component-inline-message-shared-align-items);
  gap: var(--stand-component-inline-message-shared-gap);
  font: var(--stand-component-inline-message-shared-typography-font);
  letter-spacing: var(
    --stand-component-inline-message-shared-typography-letter-spacing
  );
  font-variation-settings: "wdth"
    var(--stand-component-inline-message-shared-typography-font-width);
}

.stand-inline-message > .material-symbols {
  font-size: var(--stand-component-inline-message-shared-icon-size);
}

.stand-inline-message > svg {
  width: var(--stand-component-inline-message-shared-icon-size);
  height: var(--stand-component-inline-message-shared-icon-size);
}

.stand-inline-message-error {
  color: var(--stand-component-inline-message-error-color);
  fill: var(--stand-component-inline-message-error-color);
}

/* form input container styles */

.stand-form-input-container {
	display: var(--stand-component-form-input-shared-container-display);
	flex-direction: var(--stand-component-form-input-shared-container-flex-direction);
	gap: var(--stand-component-form-input-shared-container-gap);
	width: var(--stand-component-form-input-shared-container-width);
}

.stand-form-input-container > label {
	color: var(--stand-component-form-input-shared-label-color);
	font: var(--stand-component-form-input-md-label-typography-font);
	letter-spacing: var(--stand-component-form-input-md-label-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-form-input-md-label-typography-font-width);
}

.stand-form-input-container[data-disabled] > label {
	color: var(--stand-component-form-input-shared-label-disabled-color);
}

.stand-form-input-container > span.description {
	color: var(--stand-component-form-input-shared-description-color);
	font: var(--stand-component-form-input-shared-description-typography-font);
	letter-spacing: var(--stand-component-form-input-shared-description-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-form-input-shared-description-typography-font-width);
}

.stand-form-input-container[data-disabled] > span.description {
	color: var(--stand-component-form-input-shared-description-disabled-color);
}

/* text input styles */

.stand-text-input {
	background-color: var(--stand-component-text-input-shared-background-color);
	border-radius: var(--stand-component-text-input-shared-border-radius);
	border: var(--stand-component-text-input-shared-border);
	color: var(--stand-component-text-input-shared-color);
	cursor: var(--stand-component-text-input-shared-cursor);
	margin-top: var(--stand-component-text-input-shared-margin-top);
	padding-top: var(--stand-component-text-input-shared-padding-top);
	padding-right: var(--stand-component-text-input-shared-padding-right);
	padding-bottom: var(--stand-component-text-input-shared-padding-bottom);
	padding-left: var(--stand-component-text-input-shared-padding-left);
}

.stand-text-input[disabled] {
	background-color: var(--stand-component-text-input-shared-disabled-background-color);
	border: var(--stand-component-text-input-shared-disabled-border);
	color: var(--stand-component-text-input-shared-disabled-color);
	cursor: var(--stand-component-text-input-shared-disabled-cursor);
}

.stand-text-input[data-invalid] {
	border: var(--stand-component-text-input-shared-error-border);
}

.stand-text-input.md {
	height: var(--stand-component-text-input-md-height);
	font: var(--stand-component-text-input-md-typography-font);
	letter-spacing: var(--stand-component-text-input-md-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-text-input-md-typography-font-width);
}

.stand-text-input.sm {
	height: var(--stand-component-text-input-sm-height);
	font: var(--stand-component-text-input-sm-typography-font);
	letter-spacing: var(--stand-component-text-input-sm-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-text-input-sm-typography-font-width);
}
`;

export const componentHtml = /* html */ `<div class="container flow-column">
	<div class="stand-form-input-container md">
		<label for="name">Name</label>
		<span class="description">This is a description for the text input.</span>
		<input id="name" class="stand-text-input md" type="text" />
	</div>
	<div class="stand-form-input-container sm">
		<label for="username">Username</label>
		<input
			id="username"
			class="stand-text-input sm"
			type="text"
			value="guardian_user"
			data-invalid
		/>
		<span class="stand-inline-message stand-inline-message-error"><span class="material-symbols">warning</span> Username is already taken</span>
	</div>
	<div class="stand-form-input-container md">
		<label for="password">Password</label>
		<span class="description">Showing a different type</span>
		<input id="password" class="stand-text-input md" type="password" />
	</div>
	<div class="stand-form-input-container md" data-disabled>
		<label for="notes">Notes</label>
		<input
			id="notes"
			class="stand-text-input md"
			type="text"
			value="Read only content"
			disabled
		/>
	</div>
</div>
`;
