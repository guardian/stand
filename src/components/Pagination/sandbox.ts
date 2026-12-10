// Component Name
export const componentName = 'Pagination';

// React sandbox example
export const componentTsx = /* javascript */ `import { useState } from 'react';
import { Pagination } from '@guardian/stand/Pagination';

export const Component = () => {
	const [currentPage, setCurrentPage] = useState(1);

	return (
		<Pagination
			currentPage={currentPage}
			pageSize={20}
			totalItems={400}
			onPageChange={setCurrentPage}
		/>
	);
};
`;

// Custom component - CSS example
export const componentCss = /* css */ `
/* import the pagination styles and icon styles for the previous/next arrows */
@import '@guardian/stand/stand.css';

.stand-pagination {
	display: var(--stand-component-pagination-shared-display);
	align-items: var(--stand-component-pagination-shared-align-items);
	gap: var(--stand-component-pagination-shared-gap);
}

.stand-pagination-list {
	display: var(--stand-component-pagination-shared-display);
	align-items: var(--stand-component-pagination-shared-align-items);
	gap: var(--stand-component-pagination-shared-gap);
	margin: 0;
	padding: 0;
	list-style: none;
}

.stand-pagination-item {
	box-sizing: border-box;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-width: var(--stand-component-pagination-item-min-width);
	height: var(--stand-component-pagination-item-height);
	padding: 0 var(--stand-component-pagination-item-padding-x);
	border-radius: var(--stand-component-pagination-item-border-radius);
	border: var(--stand-component-pagination-item-border-width)
		var(--stand-component-pagination-item-border-style)
		var(--stand-component-pagination-item-border-color);
	background-color: var(--stand-component-pagination-item-background-color);
	color: var(--stand-component-pagination-item-color);
	cursor: var(--stand-component-pagination-item-cursor);
	font: var(--stand-component-pagination-item-typography-font);
	letter-spacing: var(--stand-component-pagination-item-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-pagination-item-typography-font-width);
}

.stand-pagination-item:hover {
	background-color: var(--stand-component-pagination-item-hover-background-color);
	border-color: var(--stand-component-pagination-item-hover-border-color);
}

.stand-pagination-item[aria-current="page"] {
	background-color: var(--stand-component-pagination-item-current-background-color);
	border-color: var(--stand-component-pagination-item-current-border-color);
	color: var(--stand-component-pagination-item-current-color);
	cursor: default;
	font: var(--stand-component-pagination-item-current-typography-font);
}

/* constrain the prev/next arrow icons to the small icon size */
.stand-pagination-item .material-symbols {
	font-size: var(--stand-component-icon-sm-size);
}

.stand-pagination-ellipsis {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-width: var(--stand-component-pagination-ellipsis-min-width);
	color: var(--stand-component-pagination-ellipsis-color);
}

.stand-pagination-summary {
	margin-left: var(--stand-component-pagination-summary-margin-left);
	color: var(--stand-component-pagination-summary-color);
	font: var(--stand-component-pagination-summary-typography-font);
	letter-spacing: var(--stand-component-pagination-summary-typography-letter-spacing);
	font-variation-settings: "wdth" var(--stand-component-pagination-summary-typography-font-width);
}
`;

export const componentHtml = /* html */ `<nav class="stand-pagination" aria-label="Pagination">
	<button class="stand-pagination-item" aria-label="Go to previous page">
		<span class="material-symbols">chevron_left</span>
	</button>
	<ul class="stand-pagination-list">
		<li><button class="stand-pagination-item" aria-current="page">1</button></li>
		<li><button class="stand-pagination-item">2</button></li>
		<li><button class="stand-pagination-item">3</button></li>
		<li aria-hidden="true"><span class="stand-pagination-ellipsis">…</span></li>
		<li><button class="stand-pagination-item">20</button></li>
	</ul>
	<button class="stand-pagination-item" aria-label="Go to next page">
		<span class="material-symbols">chevron_right</span>
	</button>
	<span class="stand-pagination-summary">Results: 1–20 of 400</span>
</nav>
`;
