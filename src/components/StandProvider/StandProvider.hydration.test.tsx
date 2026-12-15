import type { ReactElement } from 'react';
import * as ReactDOM from 'react-dom';
import { renderToString } from 'react-dom/server';
import { act } from 'react-dom/test-utils';
import { StandProvider, useStandTheme } from './StandProvider';

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>{`${theme}:${mode}`}</p>;
};

const renderForHydration = (app: ReactElement) => {
	const originalError = console.error.bind(console);
	// Emotion takes its browser path in jsdom even during renderToString.
	const error = jest
		.spyOn(console, 'error')
		.mockImplementation((message, ...args: unknown[]) => {
			if (
				typeof message === 'string' &&
				message.startsWith(
					'Warning: useLayoutEffect does nothing on the server',
				) &&
				args.some(
					(arg) => typeof arg === 'string' && arg.includes('@emotion/react'),
				)
			) {
				return;
			}
			originalError(message, ...args);
		});
	try {
		return renderToString(app);
	} finally {
		error.mockRestore();
	}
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

describe('StandProvider hydration', () => {
	test('hydrates with defaults before adopting existing root attributes', () => {
		const root = document.documentElement;
		root.setAttribute('data-stand-theme', 'teal');
		root.setAttribute('data-stand-mode', 'dark');
		const container = document.createElement('div');
		document.body.appendChild(container);
		const app = (
			<StandProvider>
				<ThemeDetails />
			</StandProvider>
		);
		container.innerHTML = renderForHydration(app);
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
			<StandProvider>
				<ThemeDetails />
			</StandProvider>
		);
		container.innerHTML = renderForHydration(app);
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
