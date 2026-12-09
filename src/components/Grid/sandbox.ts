// Component Name
export const componentName = 'Grid';

// Grid - React sandbox example
export const componentTsx = /* javascript */ `import { Grid, Item } from '@guardian/stand/Grid';

export const Component = () => (
	<Grid>
		<Item size={{ sm: 12, md: 8, lg: 6 }}>Main content - sm:12, md:8, lg:6</Item>
		<Item size={{ sm: 12, md: 4, lg: 3 }} offset={{ md: 1, lg: 2 }}>
			More content - sm:12, md:4, lg:3, offset md:1, lg:2
		</Item>
		<Item size="auto">Auto width</Item>
		<Item size="grow">Grows to fill</Item>
	</Grid>
);
`;

// Grid - Custom component - CSS example
export const componentCss = /* css */ `
/* import the grid styles */
@import '@guardian/stand/stand.css';

.stand-grid-container {
	--gap: var(--stand-component-grid-sm-gap);
	display: var(--stand-component-grid-shared-display);
	flex-direction: var(--stand-component-grid-shared-direction);
	flex-wrap: var(--stand-component-grid-shared-wrap);
	justify-content: var(--stand-component-grid-shared-justify-content);
	align-items: var(--stand-component-grid-shared-align-items);
	gap: var(--gap);
	padding: 0 var(--stand-component-grid-sm-padding);
}

@media (min-width: 830px) {
	.stand-grid-container {
		--gap: var(--stand-component-grid-md-gap);
		padding: 0 var(--stand-component-grid-md-padding);
	}
}

@media (min-width: 1056px) {
	.stand-grid-container {
		--gap: var(--stand-component-grid-lg-gap);
		padding: 0 var(--stand-component-grid-lg-padding);
	}
}

.stand-grid-item {
	box-sizing: border-box;
	padding: 16px;
	background: #eff3ff;
	border: 1px solid #b8c9ff;
	border-radius: 6px;
	text-align: center;
}

/* 6-column span: ((100% - 11 * gap) * 6 / 12) + 5 * gap */
.stand-grid-item--main {
	flex: 0 0 calc(((100% - 11 * var(--gap)) * 6 / 12) + 5 * var(--gap));
}

/* 3-column span with 1-column offset */
.stand-grid-item--sidebar {
	flex: 0 0 calc(((100% - 11 * var(--gap)) * 3 / 12) + 2 * var(--gap));
	margin-left: calc(((100% - 11 * var(--gap)) * 1 / 12) + 1 * var(--gap));
}

.stand-grid-item--auto {
	flex: 0 0 auto;
	width: auto;
	max-width: none;
	white-space: nowrap;
}

.stand-grid-item--grow {
	flex-basis: 0;
	flex-grow: 1;
	max-width: 100%;
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-grid-container">
		<div class="stand-grid-item stand-grid-item--main">Main content</div>
		<div class="stand-grid-item stand-grid-item--sidebar">Sidebar</div>
		<div class="stand-grid-item stand-grid-item--auto">Auto width</div>
		<div class="stand-grid-item stand-grid-item--grow">Grows to fill</div>
	</div>
</div>
`;
