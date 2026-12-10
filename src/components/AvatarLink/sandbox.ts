// Component Name
export const componentName = 'AvatarLink';

// AvatarLink - React sandbox example
export const componentTsx = /* javascript */ `import { AvatarLink } from '@guardian/stand/AvatarLink';

export const Component = () => {
	return (
		<>
			<AvatarLink initials="AB" color="blue" />
			<AvatarLink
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

// AvatarLink - Custom component - CSS example
export const componentCss = /* css */ `@import "@guardian/stand/stand.css";

    /* example setup of AvatarLink style using md size and blue color */
    .stand-AvatarLink {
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

		text-decoration: var(--stand-component-avatar-shared-link-text-decoration);
    }

    /* example setup for AvatarLink image */
    .stand-AvatarLink > img {
    	width: 100%;
    	height: 100%;
    	object-fit: cover;
    }`;

export const componentHtml = /* html */ `<div class="container">
	<a href="#" class="stand-AvatarLink">AB</a>
	<a href="#" class="stand-AvatarLink">
		<img
			src="https://uploads.guimcode.co.uk/2026/01/27/f85e2e477ce54f4c3b671faa5cd21673aa9f8072fddb5d70a73e6038dc812eec.jpg"
			alt="Mahesh Makani"
		/>
	</a>
</div>`;
