import type { Ref } from 'react';

const blockedEvents = ['click', 'auxclick'] as const;

const preventLinkNavigation = (event: Event) => {
	// the target belongs to the iframe's realm, so `instanceof Element` is unreliable
	const target = event.target as Partial<Element> | null;
	if (typeof target?.closest === 'function' && target.closest('a')) {
		event.preventDefault();
	}
};

/**
 * Stops clicks (including middle clicks) on links inside the iframe from
 * navigating it. Each `srcDoc` creates a new document, so the listeners are
 * re-attached on every `load`, and immediately if a document is already loaded.
 *
 * @returns a function that removes all listeners
 */
export const blockIframeLinks = (iframe: HTMLIFrameElement): (() => void) => {
	let attachedTo: Document | undefined;

	const detach = () => {
		blockedEvents.forEach((type) =>
			attachedTo?.removeEventListener(type, preventLinkNavigation),
		);
		attachedTo = undefined;
	};

	const attach = () => {
		detach();
		const doc = iframe.contentDocument;
		if (!doc) {
			return;
		}
		blockedEvents.forEach((type) =>
			doc.addEventListener(type, preventLinkNavigation),
		);
		attachedTo = doc;
	};

	iframe.addEventListener('load', attach);
	if (iframe.contentDocument?.readyState === 'complete') {
		attach();
	}

	return () => {
		iframe.removeEventListener('load', attach);
		detach();
	};
};

export const assignRef = <T>(ref: Ref<T> | undefined, value: T | null) => {
	if (typeof ref === 'function') {
		ref(value);
	} else if (ref) {
		(ref as { current: T | null }).current = value;
	}
};
