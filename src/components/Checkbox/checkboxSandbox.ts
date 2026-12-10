// Component Name
export const componentName = 'Checkbox';

// Checkbox - React sandbox example
export const componentTsx = /* javascript */ `import { Checkbox } from '@guardian/stand/Checkbox';

export const Component = () => (
	<>
		<Checkbox>Accept terms and conditions</Checkbox>

		<Checkbox isInvalid>Required option</Checkbox>

		<Checkbox isDisabled>Unavailable option</Checkbox>

		<Checkbox size="sm" isIndeterminate isSelected>
			Select all
		</Checkbox>
	</>
);
`;

// Checkbox - Custom component - CSS example
export const componentCss = /* css */ `
/* import the checkbox styles */
@import "@guardian/stand/stand.css";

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
`;

export const componentHtml = /* html */ `<div class="container flow-column">
	<div>
		Checkboxes can be built with the input HTML element, but this can be difficult to style. These examples only show basic size and color customisation.
	</div>
	<div class="stand-checkbox md">
    	<input class="stand-checkbox-indicator" type="checkbox" id="terms" name="terms" />
    	<label for="terms">Accept terms and conditions</label>
  	</div>
	<div class="stand-checkbox sm">
    	<input class="stand-checkbox-indicator" type="checkbox" id="terms" name="terms" />
    	<label for="terms">Required option</label>
  	</div>
</div>
`;
