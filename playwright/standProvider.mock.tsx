import { Component, type ComponentProps, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
	StandProvider,
	useStandTheme,
} from '../src/components/StandProvider/StandProvider';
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
	includeStandCss,
	includeResetCss,
	includeOpenSansFont,
	includeGuardianHeadlineFont,
	includeGuardianTextEgyptianFont,
	includeIconsFont,
	setRootBackgroundColor,
	setRootTextColor,
	nested = false,
}: {
	theme?: Theme;
	mode?: Mode;
	includeStandCss?: boolean;
	includeResetCss?: boolean;
	setRootBackgroundColor?: boolean;
	setRootTextColor?: boolean;
	nested?: boolean;
} & Pick<
	ComponentProps<typeof StandProvider>,
	'includeOpenSansFont' | 'includeGuardianHeadlineFont' | 'includeGuardianTextEgyptianFont' | 'includeIconsFont'
>) => (
	<ErrorBoundary>
		<StandProvider
			theme={theme}
			mode={mode}
			includeStandCss={includeStandCss}
			includeResetCss={includeResetCss}
			includeOpenSansFont={includeOpenSansFont}
			includeGuardianHeadlineFont={includeGuardianHeadlineFont}
			includeGuardianTextEgyptianFont={includeGuardianTextEgyptianFont}
			includeIconsFont={includeIconsFont}
			setRootBackgroundColor={setRootBackgroundColor}
			setRootTextColor={setRootTextColor}
		>
			<ThemeDetails />
			{createPortal(<ThemeDetails />, document.body)}
			{nested && (
				<StandProvider theme="magenta" mode="dark">
					Nested provider
				</StandProvider>
			)}
		</StandProvider>
	</ErrorBoundary>
);
