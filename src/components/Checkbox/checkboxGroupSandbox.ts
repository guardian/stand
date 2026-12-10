// Component Name
export const componentName = 'CheckboxGroup';

// Checkbox - React sandbox example
export const componentTsx = /* javascript */ `import { Checkbox, CheckboxGroup } from '@guardian/stand/Checkbox';

export const Component = () => (
	<>
		<CheckboxGroup label="Notifications" description="Choose what to receive.">
			<Checkbox value="email">Email</Checkbox>
			<Checkbox value="sms">SMS</Checkbox>
			<Checkbox value="push">Push notification</Checkbox>
		</CheckboxGroup>

		<CheckboxGroup
			label="Preferences"
			size="sm"
			isInvalid
			error="Please select at least one option."
		>
			<Checkbox value="news">News</Checkbox>
			<Checkbox value="offers">Offers</Checkbox>
		</CheckboxGroup>
	</>
);
`;

// Checkbox - Custom component - CSS example
export const componentCss = /* css */ `
/* import the checkbox, form, inline message styles */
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

/* checkbox styles */

.stand-checkbox {
  display: var(--stand-component-checkbox-input-shared-display);
  position: var(--stand-component-checkbox-input-shared-position);
  align-items: var(--stand-component-checkbox-input-shared-align-items);
  gap: var(--stand-component-checkbox-input-shared-gap);
  cursor: var(--stand-component-checkbox-input-shared-cursor);
  color: var(--stand-component-checkbox-input-shared-color);
}

.stand-checkbox.md {
  font: var(--stand-component-checkbox-input-md-typography-font);
  letter-spacing: var(--stand-component-checkbox-input-md-typography-letter-spacing);
  font-variation-settings: "wdth"
    var(--stand-component-checkbox-input-md-typography-font-width);
}

.stand-checkbox.sm {
  font: var(--stand-component-checkbox-input-sm-typography-font);
  letter-spacing: var(--stand-component-checkbox-input-sm-typography-letter-spacing);
  font-variation-settings: "wdth"
	var(--stand-component-checkbox-input-sm-typography-font-width);
}

.stand-checkbox > label {
  cursor: var(--stand-component-checkbox-input-shared-cursor);
}

.stand-checkbox-indicator {
  /* Reset browser default styles for checkboxes */
  margin: 0;
  background-color: transparent;
  outline: none;

  /* component styles */
  cursor: var(--stand-component-checkbox-input-shared-cursor);
  border: var(--stand-component-checkbox-input-shared-indicator-border);
  border-radius: var(--stand-component-checkbox-input-shared-indicator-border-radius);
  accent-color: var(
    --stand-component-checkbox-input-shared-indicator-selected-background-color
  );
}

.stand-checkbox.md > .stand-checkbox-indicator {
  width: var(--stand-component-checkbox-input-md-indicator-size);
  height: var(--stand-component-checkbox-input-md-indicator-size);
}

.stand-checkbox-indicator:not(:checked):not(:indeterminate) {
  background-color: var(--stand-component-checkbox-input-shared-indicator-unselected-background-color);
}

.stand-checkbox.sm > .stand-checkbox-indicator {
  width: var(--stand-component-checkbox-input-sm-indicator-size);
  height: var(--stand-component-checkbox-input-sm-indicator-size);
}

/* CheckboxGroup styles */

.stand-checkbox-group {
	display: var(--stand-component-checkbox-group-shared-display);
	flex-direction: var(--stand-component-checkbox-group-shared-flex-direction);
}

.stand-checkbox-group.sm {
	gap: var(--stand-component-checkbox-group-sm-gap);
	margin-top: var(--stand-component-checkbox-group-sm-margin-top);
}

.stand-checkbox-group.md {
	gap: var(--stand-component-checkbox-group-md-gap);
	margin-top: var(--stand-component-checkbox-group-md-margin-top);
}
`;

export const componentHtml = /* html */ `<div class="container flow-column">
	<div>
		Checkboxes can be built with the input HTML element, but this can be difficult to style. These examples only show basic size and color customisation.
	</div>
	<div class="stand-form-input-container md">
		<label>Notifications</label>
		<span class="description">Choose what to receive.</span>
		<div class="stand-checkbox-group md">
			<div class="stand-checkbox md">
				<input class="stand-checkbox-indicator" type="checkbox" id="email" name="email" />
				<label for="email">Email</label>
			</div>
			<div class="stand-checkbox md">
				<input class="stand-checkbox-indicator" type="checkbox" id="sms" name="sms" />
				<label for="sms">SMS</label>
			</div>
			<div class="stand-checkbox md">
				<input class="stand-checkbox-indicator" type="checkbox" id="push" name="push" />
				<label for="push">Push notification</label>
			</div>
		</div>
	</div>
	<div class="stand-form-input-container sm" data-invalid>
		<label>Preferences</label>
		<span class="description">Please select at least one option.</span>
		<div class="stand-checkbox-group sm">
			<div class="stand-checkbox sm">
				<input class="stand-checkbox-indicator" type="checkbox" id="news" name="news" />
				<label for="news">News</label>
			</div>
			<div class="stand-checkbox sm">
				<input class="stand-checkbox-indicator" type="checkbox" id="offers" name="offers" />
				<label for="offers">Offers</label>
			</div>
		</div>
		<span class="stand-inline-message stand-inline-message-error"><span class="material-symbols">warning</span> Username is already taken</span>
	</div>
</div>
`;
