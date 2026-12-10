// Component Name
export const componentName = 'TextArea';

// TextArea - React sandbox example
export const componentTsx = /* javascript */ `import { TextArea } from '@guardian/stand/TextArea';

export const Component = () => (
	<TextArea
			label="Description"
			description="This is a description for the text area."
		/>
);
`;

// TextArea - Custom component - CSS example
export const componentCss = /* css */ `
/* import the textarea, form and inline message styles */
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

.stand-text-area {
	display: var(--stand-component-textArea-shared-display);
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

/* text area styles */

.stand-text-area {
	background-color: var(--stand-component-text-area-shared-background-color);
	border-radius: var(--stand-component-text-area-shared-border-radius);
	border: var(--stand-component-text-area-shared-border);
	color: var(--stand-component-text-area-shared-color);
	cursor: var(--stand-component-text-area-shared-cursor);
	margin-top: var(--stand-component-text-area-shared-margin-top);
	padding-top: var(--stand-component-text-area-shared-padding-top);
	padding-right: var(--stand-component-text-area-shared-padding-right);
	padding-bottom: var(--stand-component-text-area-shared-padding-bottom);
	padding-left: var(--stand-component-text-area-shared-padding-left);
}

.stand-text-area[disabled] {
	background-color: var(--stand-component-text-area-shared-disabled-background-color);
	border: var(--stand-component-text-area-shared-disabled-border);
	color: var(--stand-component-text-area-shared-disabled-color);
	cursor: var(--stand-component-text-area-shared-disabled-cursor);
}

.stand-text-area[data-invalid] {
	border: var(--stand-component-text-area-shared-error-border);
}

.stand-text-area.md {
	height: var(--stand-component-text-area-shared-height);
	font: var(--stand-component-text-area-md-typography-font);
	letter-spacing: var(--stand-component-text-area-md-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-text-area-md-typography-font-width);
}

.stand-text-area.sm {
	height: var(--stand-component-text-area-shared-height);
	font: var(--stand-component-text-area-sm-typography-font);
	letter-spacing: var(--stand-component-text-area-sm-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-text-area-sm-typography-font-width);
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-form-input-container md">
		<label for="name">Name</label>
		<span class="description">This is a description for the text area.</span>
		<textarea id="name" class="stand-text-area md" type="text"></textarea>
	</div>
	<div class="stand-form-input-container sm">
		<label for="story">Tell us a story</label>
		<textarea
			id="story"
			class="stand-text-area sm"
			type="text"
			data-invalid
		>It was a dark and stormy night...</textarea>
		<span class="stand-inline-message stand-inline-message-error"><span class="material-symbols">warning</span> Story is below character count</span>
	</div>
	<div class="stand-form-input-container md" data-disabled>
		<label for="notes">Notes</label>
		<textarea
			id="notes"
			class="stand-text-area md"
			type="text"
			disabled
		></textarea>
	</div>
</div>
`;
