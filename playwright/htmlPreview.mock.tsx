import { useState } from 'react';
import { HtmlPreview } from '../src/HtmlPreviewLoader';

const linkHtml = (id: string) =>
	`<!doctype html><html><body><a id="${id}" href="https://example.com/${id}"><span id="${id}-child">${id} link</span></a></body></html>`;

export function SwitchableHtmlPreview({
	blockLinks,
}: {
	blockLinks?: boolean;
}) {
	const [html, setHtml] = useState(linkHtml('one'));
	return (
		<>
			<button onClick={() => setHtml(linkHtml('two'))}>Load second</button>
			<HtmlPreview html={html} blockLinks={blockLinks} minHeight={0} />
		</>
	);
}
