export const componentName = 'NumberInput';

export const componentTsx = /* javascript */ `import { NumberInput } from '@guardian/stand/NumberInput';

export const Component = () => (
	<>
		<NumberInput
			label="Quantity"
			description="Choose a quantity between 0 and 10."
			defaultValue={4}
			minValue={0}
			maxValue={10}
		/>
		<NumberInput
			label="Distance"
			size="sm"
			defaultValue={1.5}
			step={0.5}
			formatOptions={{ maximumFractionDigits: 1 }}
		/>
	</>
);
`;

export const componentCss = /* css */ `@import '@guardian/stand/stand.css';

.number-input-label {
	color: var(--stand-component-form-input-shared-label-color);
	font: var(--stand-component-form-input-md-label-typography-font);
}
.number-input {
	box-sizing: border-box;
	display: flex;
	align-items: center;
	max-width: var(--stand-component-number-input-shared-max-width);
	height: var(--stand-component-number-input-md-height);
	margin-top: var(--stand-component-number-input-shared-margin-top);
	background: var(--stand-component-number-input-shared-background-color);
	border: var(--stand-component-number-input-shared-border);
	border-radius: var(--stand-component-number-input-shared-border-radius);
	color: var(--stand-component-number-input-shared-color);
}
.number-input:focus-within {
	outline: var(--stand-component-number-input-shared-focused-outline);
}
.number-input input {
	box-sizing: border-box;
	flex: 1;
	width: 100%;
	min-width: 0;
	height: 100%;
	padding: 0 var(--stand-component-number-input-shared-padding-inline);
	background: transparent;
	border: 0;
	outline: none;
	color: inherit;
	font: var(--stand-component-number-input-md-typography-font);
	font-variation-settings: "wdth" var(--stand-component-number-input-md-typography-font-width);
	letter-spacing: var(--stand-component-number-input-md-typography-letter-spacing);
	appearance: textfield;
}
.number-input input::-webkit-inner-spin-button,
.number-input input::-webkit-outer-spin-button {
	appearance: none;
	margin: 0;
}
.number-input button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	align-self: stretch;
	flex: 0 0 var(--stand-component-number-input-md-button-width);
	padding: 0;
	background: transparent;
	border: 0;
	color: var(--stand-component-number-input-shared-button-color);
	cursor: pointer;
}
.number-input button:hover {
	background: var(--stand-component-number-input-shared-button-hovered-background-color);
}
.number-input button:active {
	background: var(--stand-component-number-input-shared-button-pressed-background-color);
}
.number-input button:focus-visible {
	outline: var(--stand-component-number-input-shared-focused-outline);
}
.number-input-divider {
	flex: 0 0 var(--stand-component-number-input-shared-divider-width);
	height: var(--stand-component-number-input-md-divider-height);
	background: var(--stand-component-number-input-shared-divider-color);
}
`;

export const componentHtml = /* html */ `<label class="number-input-label" for="quantity">Quantity</label>
<div class="number-input">
	<input id="quantity" type="number" value="4" min="0" max="10" />
	<button type="button" aria-label="Decrement quantity">
		<span class="material-symbols" aria-hidden="true">remove</span>
	</button>
	<span class="number-input-divider" aria-hidden="true"></span>
	<button type="button" aria-label="Increment quantity">
		<span class="material-symbols" aria-hidden="true">add</span>
	</button>
</div>`;
