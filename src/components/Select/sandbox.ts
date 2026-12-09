// Component Name
export const componentName = 'Select';

// Select - React sandbox example
export const componentTsx = /* javascript */ `import { Option, Select } from '@guardian/stand/Select';

export const Component = () => (
	<>
		<div className="container">
			<p><code>id</code> prop as the selection value</p>
			<Select label="Select" onChange={(value) => console.log('Selected value:', value)}>
				<Option id="opt-1">Option 1</Option>
				<Option id="opt-2">Option 2</Option>
				<Option id="opt-3">Option 3</Option>
			</Select>
		</div>
		<div className="container">
			<p><code>children</code> as the selection value</p>
			<Select label="Select" onChange={(value) => console.log('Selected value:', value)}>
				<Option>Option 1</Option>
				<Option>Option 2</Option>
				<Option>Option 3</Option>
			</Select>
		</div>
	</>
);
`;

// Select - Custom component - CSS example
export const componentCss = /* css */ `
/* import the select styles */
@import '@guardian/stand/stand.css';

.stand-select-container {
	display: var(--stand-component-form-input-shared-container-display);
	flex-direction: var(--stand-component-form-input-shared-container-flex-direction);
	gap: var(--stand-component-form-input-shared-container-gap);
	width: var(--stand-component-form-input-shared-container-width);
}

.stand-select-container > label {
	color: var(--stand-component-form-input-shared-label-color);
	font: var(--stand-component-form-input-md-label-typography-font);
	letter-spacing: var(--stand-component-form-input-md-label-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-form-input-md-label-typography-font-width);
}

.stand-select-container > span.description {
	color: var(--stand-component-form-input-shared-description-color);
	font: var(--stand-component-form-input-shared-description-typography-font);
	letter-spacing: var(--stand-component-form-input-shared-description-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-form-input-shared-description-typography-font-width);
}

.stand-select {
		display: var(--stand-component-select-shared-button-display);
		justify-content: var(--stand-component-select-shared-button-justify-content);
		align-items: var(--stand-component-select-shared-button-align-items);
		background-color: var(--stand-component-select-shared-button-background-color);
		border: var(--stand-component-select-shared-button-border);
		border-radius: var(--stand-component-select-shared-button-border-radius);
		height: var(--stand-component-select-md-height);
		padding-left: var(--stand-component-select-shared-button-padding-left);
		padding-right: var(--stand-component-select-shared-button-padding-right);
		margin-top: var(--stand-component-select-shared-button-margin-top);
		color: var(--stand-component-select-shared-button-color);

		font: var(--stand-component-select-md-typography-font);
		letter-spacing: var(--stand-component-select-md-typography-letter-spacing);
		font-variation-settings: "wdth" var(--stand-component-select-md-typography-font-width);

		&:hover {
			background: var(--stand-component-select-shared-hover-background-color);
		}

		&:active {
			background: var(--stand-component-select-shared-active-background-color);
		}

		&:focus-visible {
			outline: var(--stand-component-select-button-focused-outline);
			outline-offset: var(--stand-component-select-button-focused-outline-offset);
		}

		&:disabled {
			cursor: var(--stand-component-select-button-disabled-cursor);
			background-color: var(--stand-component-select-button-disabled-background-color);
			color: var(--stand-component-select-button-disabled-color);
			border: var(--stand-component-select-button-disabled-border);
		}
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-select-container">
		<label>Select</label>
		<select class="stand-select">
			<option>Option 1</option>
			<option>Option 2</option>
		</select>
	</div>
</div>
`;
