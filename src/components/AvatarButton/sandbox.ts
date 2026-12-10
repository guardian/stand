// Component Name
export const componentName = 'AvatarButton';

// AvatarButton - React sandbox example
export const componentTsx = /* javascript */ `import { AvatarButton } from '@guardian/stand/AvatarButton';

export const Component = () => {
	return (
		<>
			<AvatarButton initials="AB" color="blue" />
			<AvatarButton
				src="https://uploads.guimcode.co.uk/2026/01/27/f85e2e477ce54f4c3b671faa5cd21673aa9f8072fddb5d70a73e6038dc812eec.jpg"
				alt="Mahesh Makani"
				initials="MM"
				color="blue"
				size="md"
			/>
		</>
	);
};
`;

// AvatarButton - Custom component - CSS example
export const componentCss = /* css */ `@import "@guardian/stand/stand.css";

    /* example setup of AvatarButton style using md size and blue color */
    .stand-AvatarButton {
    	display: var(--stand-component-avatar-shared-display);
    	align-items: var(--stand-component-avatar-shared-align-items);
    	justify-content: var(--stand-component-avatar-shared-justify-content);
    	overflow: var(--stand-component-avatar-shared-overflow);
    	flex-shrink: var(--stand-component-avatar-shared-flex-shrink);
    	border-radius: var(--stand-component-avatar-shared-border-radius);
    	background-color: var(--stand-component-avatar-shared-color-blue-background);
    	width: var(--stand-component-avatar-md-size);
    	height: var(--stand-component-avatar-md-size);
    	border: var(--stand-component-avatar-shared-color-blue-border);
    	color: var(--stand-component-avatar-shared-color-blue-text);
    	font: var(--stand-component-avatar-md-typography-font);
    	letter-spacing: var(--stand-component-avatar-md-typography-letter-spacing);
    	font-variation-settings: "wdth"
    	var(--stand-component-avatar-md-typography-font-width);

		border:	 var(--stand-component-avatar-shared-button-border);
		padding: var(--stand-component-avatar-shared-button-padding);
		cursor: var(--stand-component-avatar-shared-button-cursor);
    }

    /* example setup for AvatarButton image */
    .stand-AvatarButton > img {
    	width: 100%;
    	height: 100%;
    	object-fit: cover;
    }`;

export const componentHtml = /* html */ `<div class="container">
	<button href="#" class="stand-AvatarButton">AB</button>
	<button href="#" class="stand-AvatarButton">
		<img
			src="https://uploads.guimcode.co.uk/2026/01/27/f85e2e477ce54f4c3b671faa5cd21673aa9f8072fddb5d70a73e6038dc812eec.jpg"
			alt="Mahesh Makani"
		/>
	</button>
</div>`;
