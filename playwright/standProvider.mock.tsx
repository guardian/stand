import type { ComponentProps } from 'react';
import { createPortal } from 'react-dom';
import { Button as ReactAriaButton } from 'react-aria-components';
import { LocalStandProvider, StandProvider } from '../src/StandProvider';
import { DatePicker } from '../src/components/DatePicker/DatePicker';
import { Menu, MenuItem, MenuToggle } from '../src/components/Menu/Menu';
import { Option, Select } from '../src/components/Select/Select';
import { useStandTheme } from '../src/components/StandProvider/StandProvider';
import { Autocomplete } from '../src/components/TagPicker/Autocomplete';
import { TopBar, TopBarContainerLeft } from '../src/components/TopBar/TopBar';
import { TopBarNavigation } from '../src/components/TopBar/TopBarNavigation/TopBarNavigation';
import type { Mode, Theme, Typography } from '../src/terrazzo/themes';

const ThemeDetails = () => {
	const { theme, mode } = useStandTheme();
	return <p>Theme: {theme}, mode: {mode}</p>;
};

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
}: {
	theme?: Theme;
	mode?: Mode;
	includeStandCss?: boolean;
	includeResetCss?: boolean;
	setRootBackgroundColor?: boolean;
	setRootTextColor?: boolean;
} & Pick<
	ComponentProps<typeof StandProvider>,
	'includeOpenSansFont' | 'includeGuardianHeadlineFont' | 'includeGuardianTextEgyptianFont' | 'includeIconsFont'
>) => (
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
	</StandProvider>
);

export const StandNestedExample = ({
	theme,
	mode,
	typography,
	nestedTheme,
	nestedMode,
	nestedTypography,
}: {
	theme: Theme;
	mode: Mode;
	typography: Typography;
	nestedTheme?: Theme;
	nestedMode?: Mode;
	nestedTypography?: Typography;
}) => (
	<StandProvider theme={theme} mode={mode} typography={typography}>
		<div data-testid="outer">
			<ThemeDetails />
		</div>
		<LocalStandProvider
			theme={nestedTheme}
			mode={nestedMode}
			typography={nestedTypography}
		>
			<div
				data-testid="nested"
				style={{
					backgroundColor:
						'var(--stand-component-button-primary-shared-background-color)',
				}}
			>
				<ThemeDetails />
				<LocalStandProvider mode="system">
					<div data-testid="deep">
						<ThemeDetails />
					</div>
				</LocalStandProvider>
			</div>
		</LocalStandProvider>
	</StandProvider>
);

export const StandLayoutExample = ({ layout }: { layout: 'flex' | 'grid' }) => (
	<StandProvider theme="teal" mode="light">
		<div
			data-testid="layout"
			style={{
				display: layout,
				gridTemplateColumns: 'repeat(3, 20px)',
			}}
		>
			<LocalStandProvider theme="magenta">
				<div data-testid="first" style={{ width: 20, height: 20 }} />
				<div data-testid="second" style={{ width: 20, height: 20 }} />
			</LocalStandProvider>
			<div data-testid="third" style={{ width: 20, height: 20 }} />
		</div>
	</StandProvider>
);

export const StandPopoverExample = ({
	popover,
	scope,
	theme = 'magenta',
	mode = 'dark',
	typography = 'compact',
}: {
	popover: 'date' | 'menu' | 'select' | 'autocomplete' | 'topbar';
	scope: 'local' | 'root' | 'none';
	theme?: Theme;
	mode?: Mode;
	typography?: Typography;
}) => {
	const content = {
		date: <DatePicker label="Choose date" />,
		menu: (
			<Menu>
				<MenuToggle>
					<ReactAriaButton>Open menu</ReactAriaButton>
				</MenuToggle>
				<MenuItem label="Menu option" />
			</Menu>
		),
		select: (
			<Select label="Choose option">
				<Option>Option 1</Option>
			</Select>
		),
		autocomplete: (
			<Autocomplete
				label="Choose fruit"
				placeholder="Choose fruit"
				options={[{ id: 1, name: 'Apple' }]}
				value=""
				disabled={false}
				loading={false}
				onTextInputChange={() => {}}
				addSelection={() => {}}
			/>
		),
		topbar: (
			<TopBar>
				<TopBarContainerLeft>
					<TopBarNavigation text="Navigation" href="#" />
				</TopBarContainerLeft>
			</TopBar>
		),
	}[popover];

	if (scope === 'none') return content;

	return (
		<StandProvider theme="teal" mode="light" typography="normal">
			{scope === 'local' ? (
				<LocalStandProvider theme={theme} mode={mode} typography={typography}>
					{content}
				</LocalStandProvider>
			) : (
				content
			)}
		</StandProvider>
	);
};
