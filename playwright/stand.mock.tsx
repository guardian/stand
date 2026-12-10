import { Component, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Stand, useStandTheme } from '../src/components/Stand/Stand';
import type { Mode, Theme } from '../src/terrazzo/themes';

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>Theme: {theme}, mode: {mode}</p>;
};

class ErrorBoundary extends Component<
	{ children: ReactNode },
	{ error: Error | null }
> {
	state: { error: Error | null } = { error: null };

	static getDerivedStateFromError(error: Error) {
		return { error };
	}

	render() {
		return this.state.error ? (
			<p role="alert">{this.state.error.message}</p>
		) : (
			this.props.children
		);
	}
}

export const StandExample = ({
	theme,
	mode,
	nested = false,
}: {
	theme?: Theme;
	mode?: Mode;
	nested?: boolean;
}) => (
	<ErrorBoundary>
		<Stand theme={theme} mode={mode}>
			<ThemeDetails />
			{createPortal(<ThemeDetails />, document.body)}
			{nested && (
				<Stand theme="magenta" mode="dark">
					Nested provider
				</Stand>
			)}
		</Stand>
	</ErrorBoundary>
);
