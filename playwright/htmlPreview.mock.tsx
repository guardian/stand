import { useEffect, useRef, useState } from 'react';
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

export function HtmlPreviewWithObjectRef() {
	const ref = useRef<HTMLIFrameElement>(null);
	const [hasRef, setHasRef] = useState(false);
	useEffect(() => setHasRef(ref.current?.tagName === 'IFRAME'), []);
	return (
		<>
			<output data-testid="has-ref">{String(hasRef)}</output>
			<HtmlPreview html={linkHtml('one')} iframeRef={ref} minHeight={0} />
		</>
	);
}

export function HtmlPreviewWithCallbackRef() {
	const [hasRef, setHasRef] = useState(false);
	return (
		<>
			<output data-testid="has-ref">{String(hasRef)}</output>
			<HtmlPreview
				html={linkHtml('one')}
				iframeRef={(element) => setHasRef(element?.tagName === 'IFRAME')}
				minHeight={0}
			/>
		</>
	);
}
