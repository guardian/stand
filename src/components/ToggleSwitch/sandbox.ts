export const componentName = 'ToggleSwitch';

export const componentTsx = /* javascript */ `import { ToggleSwitch } from '@guardian/stand/ToggleSwitch';

export const Component = () => (
	<>
		<ToggleSwitch description="App has an access to your camera">
			Camera access
		</ToggleSwitch>
		<ToggleSwitch defaultSelected>Notifications</ToggleSwitch>
		<ToggleSwitch size="sm">Location access</ToggleSwitch>
	</>
);
`;

export const componentCss = /* css */ `
@import "@guardian/stand/stand.css";

.stand-toggle-switch {
	display: var(--component-toggle-switch-shared-display);
	align-items: var(--component-toggle-switch-shared-align-items);
	gap: var(--component-toggle-switch-shared-gap);
	cursor: var(--component-toggle-switch-shared-cursor);
	color: var(--component-toggle-switch-shared-color);
	font: var(--component-toggle-switch-md-typography-font);
	letter-spacing: var(--component-toggle-switch-md-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-toggle-switch-md-typography-font-width);
}

.stand-toggle-switch.sm {
	font: var(--component-toggle-switch-sm-typography-font);
	letter-spacing: var(--component-toggle-switch-sm-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-toggle-switch-sm-typography-font-width);
}

.stand-toggle-switch input {
	position: absolute;
	opacity: 0;
}

.stand-toggle-switch-track {
	display: var(--component-toggle-switch-shared-track-display);
	align-items: var(--component-toggle-switch-shared-track-align-items);
	flex-shrink: 0;
	width: var(--component-toggle-switch-md-track-width);
	height: var(--component-toggle-switch-md-track-height);
	padding: var(--component-toggle-switch-shared-track-padding);
	border-radius: var(--component-toggle-switch-shared-track-border-radius);
	background-color: var(--component-toggle-switch-shared-track-background-color);
	transition: var(--component-toggle-switch-shared-track-transition);
}

.stand-toggle-switch.sm .stand-toggle-switch-track {
	width: var(--component-toggle-switch-sm-track-width);
	height: var(--component-toggle-switch-sm-track-height);
}

.stand-toggle-switch-thumb {
	display: flex;
	align-items: center;
	justify-content: center;
	width: var(--component-toggle-switch-md-thumb-size);
	height: var(--component-toggle-switch-md-thumb-size);
	border-radius: var(--component-toggle-switch-shared-thumb-border-radius);
	background-color: var(--component-toggle-switch-shared-thumb-background-color);
	color: var(--component-toggle-switch-shared-thumb-color);
	transition: var(--component-toggle-switch-shared-thumb-transition);
}

.stand-toggle-switch.sm .stand-toggle-switch-thumb {
	width: var(--component-toggle-switch-sm-thumb-size);
	height: var(--component-toggle-switch-sm-thumb-size);
}

.stand-toggle-switch-check {
	opacity: 0;
	line-height: 1;
	font-size: var(--component-toggle-switch-md-thumb-icon-size);
}

.stand-toggle-switch.sm .stand-toggle-switch-check {
	font-size: var(--component-toggle-switch-sm-thumb-icon-size);
}

.stand-toggle-switch-label {
	display: var(--component-toggle-switch-shared-label-display);
	flex-direction: var(--component-toggle-switch-shared-label-flex-direction);
	align-items: var(--component-toggle-switch-shared-label-align-items);
	padding-block: var(--component-toggle-switch-shared-label-padding-block);
}

.stand-toggle-switch-description {
	color: var(--component-toggle-switch-shared-description-color);
	font: var(--component-toggle-switch-shared-description-typography-font);
	letter-spacing: var(--component-toggle-switch-shared-description-typography-letter-spacing);
	font-variation-settings: "wdth" var(--component-toggle-switch-shared-description-typography-font-width);
}

.stand-toggle-switch input:checked + .stand-toggle-switch-track {
	background-color: var(--component-toggle-switch-shared-track-selected-background-color);
}

.stand-toggle-switch input:checked + .stand-toggle-switch-track .stand-toggle-switch-thumb {
	transform: translateX(var(--component-toggle-switch-md-thumb-translate-x));
}

.stand-toggle-switch.sm input:checked + .stand-toggle-switch-track .stand-toggle-switch-thumb {
	transform: translateX(var(--component-toggle-switch-sm-thumb-translate-x));
}

.stand-toggle-switch input:checked + .stand-toggle-switch-track .stand-toggle-switch-check {
	opacity: 1;
}

.stand-toggle-switch input:focus-visible + .stand-toggle-switch-track {
	outline: var(--component-toggle-switch-shared-track-focus-visible-outline);
	outline-offset: var(--component-toggle-switch-shared-track-focus-visible-outline-offset);
}

.stand-toggle-switch:has(input:disabled) {
	color: var(--component-toggle-switch-shared-disabled-color);
	cursor: var(--component-toggle-switch-shared-disabled-cursor);
}

.stand-toggle-switch input:disabled + .stand-toggle-switch-track {
	background-color: var(--component-toggle-switch-shared-track-disabled-background-color);
}

.stand-toggle-switch input:disabled + .stand-toggle-switch-track .stand-toggle-switch-thumb {
	color: var(--component-toggle-switch-shared-thumb-disabled-color);
}
`;

export const componentHtml = /* html */ `<div class="container flow-column">
	<label class="stand-toggle-switch">
		<input type="checkbox" />
		<span class="stand-toggle-switch-track"><span class="stand-toggle-switch-thumb"><span class="material-symbols stand-toggle-switch-check" aria-hidden="true">check</span></span></span>
		<span class="stand-toggle-switch-label">Camera access<span class="stand-toggle-switch-description">App has an access to your camera</span></span>
	</label>
	<label class="stand-toggle-switch">
		<input type="checkbox" checked />
		<span class="stand-toggle-switch-track"><span class="stand-toggle-switch-thumb"><span class="material-symbols stand-toggle-switch-check" aria-hidden="true">check</span></span></span>
		<span class="stand-toggle-switch-label">Notifications</span>
	</label>
	<label class="stand-toggle-switch sm">
		<input type="checkbox" />
		<span class="stand-toggle-switch-track"><span class="stand-toggle-switch-thumb"><span class="material-symbols stand-toggle-switch-check" aria-hidden="true">check</span></span></span>
		<span class="stand-toggle-switch-label">Location access</span>
	</label>
</div>`;
