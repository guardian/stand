// Component Name
export const componentName = 'Layout';

// Layout - React sandbox example
export const componentTsx = /* javascript */ `import { Grid, Item } from '@guardian/stand/Grid';
import { AlertBanner } from '@guardian/stand/AlertBanner';
import { Layout } from '@guardian/stand/Layout';
import { TopBar, TopBarToolName } from '@guardian/stand/TopBar';

export const Component = () => (
	<Layout aria-label="Page layout">
		<Layout.AlertBanner as="div" role="status" aria-live="polite">
			<AlertBanner level="information">Layout banner message</AlertBanner>
		</Layout.AlertBanner>
		<Layout.TopBar>
			<TopBar>
				<TopBarToolName name="Layout Demo" favicon={{ letter: 'L' }} />
			</TopBar>
		</Layout.TopBar>
		<Layout.Sidebar as="nav" aria-label="Secondary navigation" layoutSmBreakpoint="above-grid">
			<div style={{ padding: '8px' }}>Sidebar content</div>
		</Layout.Sidebar>
		<Layout.Main fluid={false}>
			<Grid>
				<Item size={{ sm: 12, md: 8 }}>Main content</Item>
				<Item size={{ sm: 12, md: 4 }}>Secondary content</Item>
			</Grid>
		</Layout.Main>
	</Layout>
);
`;

// Layout - Custom component - CSS example
export const componentCss = /* css */ `
/* import the layout styles */
@import '@guardian/stand/stand.css';

/*
 * Use the TopBar and Grid/Item custom CSS examples from their respective
 * component docs to style the content placed inside these layout regions.
 */

.stand-layout {
	display: var(--stand-component-layout-layout-shared-display);
	min-height: var(--stand-component-layout-layout-shared-min-height);
	width: var(--stand-component-layout-layout-shared-width);
	grid-template-areas: var(--stand-component-layout-layout-sm-grid-template-areas);
	grid-template-columns: var(--stand-component-layout-layout-sm-grid-template-columns);
	grid-template-rows: var(--stand-component-layout-layout-sm-grid-template-rows);
}

.stand-layout-alert-banner {
	grid-area: alertbanner;
}

.stand-layout-top-bar {
	grid-area: topbar;
}

.stand-layout-sidebar {
	grid-area: sidebar;
	background: #f2f2f2;
	padding: 8px;
}

.stand-layout-main {
	grid-area: main;
	padding: 8px;
}

@media (min-width: var(--stand-semantic-breakpoints-md)) {
	.stand-layout {
		grid-template-areas: var(--stand-component-layout-layout-md-grid-template-areas);
		grid-template-columns: var(--stand-component-layout-layout-md-grid-template-columns);
		grid-template-rows: var(--stand-component-layout-layout-md-grid-template-rows);
	}

	.stand-layout-sidebar {
		display: var(--stand-component-layout-sidebar-md-display);
		width: var(--stand-component-layout-sidebar-md-width);
	}
}
`;

export const componentHtml = /* html */ `<div class="container">
	<div class="stand-layout">
		<div class="stand-layout-alert-banner">Alert banner area</div>
		<div class="stand-layout-top-bar">Top bar area</div>
		<div class="stand-layout-sidebar">Sidebar area</div>
		<div class="stand-layout-main">Main content area</div>
	</div>
</div>
`;
