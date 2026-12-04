import { assignRef, blockIframeLinks } from './lib';

// jsdom doesn't implement iframe `srcdoc`, so model what it does in a browser:
// each new srcdoc swaps in a brand new document and fires `load` on the iframe.
const createIframe = () => {
	const iframe = document.createElement('iframe');
	let currentDoc: Document | null = null;
	Object.defineProperty(iframe, 'contentDocument', {
		get: () => currentDoc,
	});
	document.body.appendChild(iframe);

	const loadSrcdoc = (html: string) => {
		currentDoc = document.implementation.createHTMLDocument('');
		currentDoc.body.innerHTML = html;
		Object.defineProperty(currentDoc, 'readyState', { value: 'complete' });
		iframe.dispatchEvent(new Event('load'));
	};

	return { iframe, loadSrcdoc };
};

const linkHtml = (id: string) =>
	`<a id="${id}" href="https://example.com/${id}"><span id="${id}-child">link</span></a><p id="text">text</p>`;

const click = (
	iframe: HTMLIFrameElement,
	selector: string,
	type: 'click' | 'auxclick' = 'click',
) => {
	const target = iframe.contentDocument?.querySelector(selector);
	if (!target) {
		throw new Error(`no element matching ${selector}`);
	}
	const event = new MouseEvent(type, { bubbles: true, cancelable: true });
	target.dispatchEvent(event);
	return event;
};

describe('blockIframeLinks', () => {
	afterEach(() => {
		document.body.innerHTML = '';
	});

	it('prevents navigation from clicks on links and their descendants', () => {
		const { iframe, loadSrcdoc } = createIframe();
		loadSrcdoc(linkHtml('one'));
		blockIframeLinks(iframe);

		expect(click(iframe, '#one').defaultPrevented).toBe(true);
		expect(click(iframe, '#one-child').defaultPrevented).toBe(true);
	});

	it('also blocks auxclick (e.g. middle click)', () => {
		const { iframe, loadSrcdoc } = createIframe();
		loadSrcdoc(linkHtml('one'));
		blockIframeLinks(iframe);

		expect(click(iframe, '#one', 'auxclick').defaultPrevented).toBe(true);
	});

	it('does not interfere with clicks outside links', () => {
		const { iframe, loadSrcdoc } = createIframe();
		loadSrcdoc(linkHtml('one'));
		blockIframeLinks(iframe);

		expect(click(iframe, '#text').defaultPrevented).toBe(false);
	});

	it('re-blocks links when a new srcdoc is loaded', () => {
		const { iframe, loadSrcdoc } = createIframe();
		loadSrcdoc(linkHtml('one'));
		blockIframeLinks(iframe);

		loadSrcdoc(linkHtml('two'));

		expect(click(iframe, '#two').defaultPrevented).toBe(true);
		expect(click(iframe, '#two-child').defaultPrevented).toBe(true);
	});

	it('blocks links when attached before the first load', () => {
		const { iframe, loadSrcdoc } = createIframe();
		blockIframeLinks(iframe);

		loadSrcdoc(linkHtml('one'));

		expect(click(iframe, '#one').defaultPrevented).toBe(true);
	});

	it('stops blocking once cleaned up, including for later loads', () => {
		const { iframe, loadSrcdoc } = createIframe();
		loadSrcdoc(linkHtml('one'));
		const cleanup = blockIframeLinks(iframe);
		cleanup();

		expect(click(iframe, '#one').defaultPrevented).toBe(false);

		loadSrcdoc(linkHtml('two'));

		expect(click(iframe, '#two').defaultPrevented).toBe(false);
	});
});

describe('assignRef', () => {
	it('assigns to object refs', () => {
		const ref = { current: null as HTMLElement | null };
		const element = document.createElement('div');

		assignRef(ref, element);

		expect(ref.current).toBe(element);
	});

	it('calls callback refs', () => {
		const ref = jest.fn();
		const element = document.createElement('div');

		assignRef(ref, element);

		expect(ref).toHaveBeenCalledWith(element);
	});

	it('ignores an undefined ref', () => {
		expect(() => assignRef(undefined, null)).not.toThrow();
	});
});
