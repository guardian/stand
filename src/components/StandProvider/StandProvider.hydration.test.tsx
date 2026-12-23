import * as React from 'react';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { act } from 'react-dom/test-utils';
import { LocalStandProvider, StandProvider } from '../../StandProvider';
import { useStandTheme } from './StandProvider';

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
	if (React.version.startsWith('17.')) {
		const reactDom = jest.requireActual<{
			hydrate: (element: ReactElement, container: Element) => void;
			unmountComponentAtNode: (container: Element) => boolean;
		}>('react-dom');
		act(() => {
			reactDom.hydrate(app, container);
		});
		return () => {
			reactDom.unmountComponentAtNode(container);
		};
	}

	const { hydrateRoot } = jest.requireActual<{
		hydrateRoot: (
			element: Element,
			children: ReactElement,
		) => { unmount: () => void };
	}>('react-dom/client');
	let hydratedRoot: { unmount: () => void } | undefined;
	act(() => {
		hydratedRoot = hydrateRoot(container, app);
	});
	return () => hydratedRoot?.unmount();
};

describe('StandProvider hydration', () => {
	test('hydrates nested scopes and inherits root attributes after hydration', () => {
		const root = document.documentElement;
		root.setAttribute('data-stand-theme', 'teal');
		root.setAttribute('data-stand-mode', 'dark');
		const container = document.createElement('div');
		document.body.appendChild(container);
		const app = (
			<StandProvider>
				<LocalStandProvider mode="light">
					<ThemeDetails />
				</LocalStandProvider>
			</StandProvider>
		);
		container.innerHTML = renderForHydration(app);
		expect(container.textContent).toBe('blue:light');
		const error = jest.spyOn(console, 'error').mockImplementation(() => {});

		const unmount = hydrate(app, container);

		const scope = container.querySelector('[data-stand-local-scope]');
		expect(container.textContent).toBe('teal:light');
		expect(scope?.getAttribute('data-stand-theme')).toBe('teal');
		expect(scope?.getAttribute('data-stand-mode')).toBe('light');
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
