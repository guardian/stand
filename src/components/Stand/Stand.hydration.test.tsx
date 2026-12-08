import type { ReactElement } from 'react';
import * as ReactDOM from 'react-dom';
import { renderToString } from 'react-dom/server';
import { act } from 'react-dom/test-utils';
import { Stand, useStandTheme } from './Stand';

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>{`${theme}:${mode}`}</p>;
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
		expect(container.textContent).toBe('blue:light');
		const error = jest.spyOn(console, 'error').mockImplementation(() => {});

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
});
