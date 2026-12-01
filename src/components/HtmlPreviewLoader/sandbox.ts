// Component Name
export const componentName = 'HtmlPreviewLoader';

// React sandbox example
export const componentTsx = /* javascript */ `import { HtmlPreviewLoader } from '@guardian/stand/HtmlPreviewLoader';

const fetchHtml = async () => {
	return '<div style="padding: 16px;">Preview content</div>';
};

export const Component = () => (
	<>
		<HtmlPreviewLoader fetchHtml={fetchHtml} />
		<HtmlPreviewLoader fetchHtml={fetchHtml} allowReloading />
		<HtmlPreviewLoader
			fetchHtml={fetchHtml}
			widthOptions={[200, 400]}
			defaultWidth={400}
		/>
	</>
);
`;

// Custom component - CSS example
export const componentCss = /* css */ `@import '@guardian/stand/component/htmlPreviewLoader.css';

.stand-html-preview-loader {
	padding-top: var(--component-html-preview-loader-padding-top);
	padding-right: var(--component-html-preview-loader-padding-right);
	padding-bottom: var(--component-html-preview-loader-padding-bottom);
	padding-left: var(--component-html-preview-loader-padding-left);
	border-width: var(--component-html-preview-loader-border-width);
	border-style: var(--component-html-preview-loader-border-style);
	border-color: var(--component-html-preview-loader-border-color);
	display: flex;
	justify-content: flex-start;
	overflow-x: auto;
	background: var(--component-html-preview-loader-shared-color-background);
	color: var(--component-html-preview-loader-shared-color-text);
}

.stand-html-preview-loader__column {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	gap: var(--component-html-preview-loader-gap);
	flex: 1 0 auto;
	width: 100%;
	min-width: fit-content;
}
`;

export const componentHtml = /* html */ `<div class="stand-html-preview-loader">
	<div class="stand-html-preview-loader__column">
		<div>Width controls</div>
		<div>Preview content</div>
	</div>
</div>`;

// Custom component - JS example
export const componentJs = /* javascript */ `import { componentHtmlPreviewLoader } from '@guardian/stand';

const styles = \`
	padding-top: \${componentHtmlPreviewLoader.paddingTop};
	padding-right: \${componentHtmlPreviewLoader.paddingRight};
	padding-bottom: \${componentHtmlPreviewLoader.paddingBottom};
	padding-left: \${componentHtmlPreviewLoader.paddingLeft};
	border-width: \${componentHtmlPreviewLoader.borderWidth};
	border-style: \${componentHtmlPreviewLoader.borderStyle};
	border-color: \${componentHtmlPreviewLoader.borderColor};
	display: flex;
	justify-content: flex-start;
	overflow-x: auto;
	background: \${componentHtmlPreviewLoader.shared.color.background};
	color: \${componentHtmlPreviewLoader.shared.color.text};
\`;

const columnStyles = \`
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	gap: \${componentHtmlPreviewLoader.gap};
	flex: 1 0 auto;
	width: 100%;
	min-width: fit-content;
\`;

document.getElementById('app').innerHTML = \`
	<div style="\${styles}">
		<div style="\${columnStyles}">
			<div>Width controls</div>
			<div>Preview content</div>
		</div>
	</div>
\`;
`;
