import type { ReactElement } from 'react';
import * as ReactDOM from 'react-dom';
import { renderToString } from 'react-dom/server';
import { act } from 'react-dom/test-utils';
import { Stand, useStandTheme } from './Stand';

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>{`${theme}:${mode}`}</p>;
};

const hydrate = (app: ReactElement, container: Element) => {
	let unmount = () => {};
	act(() => {
		if (
			'hydrate' in ReactDOM &&
			typeof ReactDOM.hydrate === 'function' &&
			'unmountComponentAtNode' in ReactDOM &&
			typeof ReactDOM.unmountComponentAtNode === 'function'
		) {
			ReactDOM.hydrate(app, container);
			const unmountComponent = ReactDOM.unmountComponentAtNode;
			unmount = () => {
				unmountComponent(container);
			};
		} else {
			const { hydrateRoot } = jest.requireActual<{
				hydrateRoot: (
					element: Element,
					children: ReactElement,
				) => { unmount: () => void };
			}>('react-dom/client');
			const hydratedRoot = hydrateRoot(container, app);
			unmount = () => hydratedRoot.unmount();
		}
	});
	return unmount;
};

describe('Stand hydration', () => {
	test('hydrates with defaults before adopting existing root attributes', () => {
		const root = document.documentElement;
		root.setAttribute('data-stand-theme', 'teal');
		root.setAttribute('data-stand-mode', 'dark');
		const container = document.createElement('div');
		document.body.appendChild(container);
		const app = (
			<Stand>
				<ThemeDetails />
			</Stand>
		);
		container.innerHTML = renderToString(app);
		expect(container.textContent).toBe('blue:system');
		const error = jest.spyOn(console, 'error').mockImplementation(() => {});

		const unmount = hydrate(app, container);

		expect(container.textContent).toBe('teal:dark');
		expect(root.getAttribute('data-stand-theme')).toBe('teal');
		expect(root.getAttribute('data-stand-mode')).toBe('dark');
		expect(
			error.mock.calls.filter(([message]) =>
				/hydration failed|did not match|error while hydrating/i.test(
					String(message),
				),
			),
		).toHaveLength(0);

		act(() => {
			unmount();
		});
		error.mockRestore();
		container.remove();
		root.removeAttribute('data-stand-theme');
		root.removeAttribute('data-stand-mode');
	});

	test('keeps system mode when hydrating without a root mode attribute', () => {
		const root = document.documentElement;
		root.removeAttribute('data-stand-theme');
		root.removeAttribute('data-stand-mode');
		const container = document.createElement('div');
		document.body.appendChild(container);
		const app = (
			<Stand>
				<ThemeDetails />
			</Stand>
		);
		container.innerHTML = renderToString(app);
		expect(container.textContent).toBe('blue:system');
		const error = jest.spyOn(console, 'error').mockImplementation(() => {});

		const unmount = hydrate(app, container);

		expect(container.textContent).toBe('blue:system');
		expect(root.getAttribute('data-stand-theme')).toBe('blue');
		expect(root.hasAttribute('data-stand-mode')).toBe(false);
		expect(
			error.mock.calls.filter(([message]) =>
				/hydration failed|did not match|error while hydrating/i.test(
					String(message),
				),
			),
		).toHaveLength(0);

		act(() => {
			unmount();
		});
		error.mockRestore();
		container.remove();
		root.removeAttribute('data-stand-theme');
		root.removeAttribute('data-stand-mode');
	});
});
