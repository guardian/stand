import { createContext, useContext } from 'react';
import {
	ToggleButton as RACToggleButton,
	ToggleButtonGroup as RACToggleButtonGroup,
} from 'react-aria-components';
import { mergeDeep } from '../../util/mergeDeep';
import {
	defaultSegmentedControlTheme,
	segmentedControlItemStyles,
	segmentedControlStyles,
} from './styles';
import type { SegmentedControlTheme } from './styles';
import type { SegmentedControlItemProps, SegmentedControlProps } from './types';

const SegmentedControlContext = createContext<{
	theme: SegmentedControlTheme;
	size: NonNullable<SegmentedControlProps['size']>;
}>({ theme: defaultSegmentedControlTheme, size: 'sm' });

export function SegmentedControl({
	theme = {},
	dangerouslyOverrideCss,
	size = 'sm',
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	...props
}: SegmentedControlProps) {
	const mergedTheme: SegmentedControlTheme = mergeDeep(
		defaultSegmentedControlTheme,
		theme,
	);

	return (
		<SegmentedControlContext.Provider value={{ theme: mergedTheme, size }}>
			<RACToggleButtonGroup
				{...props}
				selectionMode="single"
				orientation="horizontal"
				disallowEmptySelection
				selectedKeys={selectedKey !== undefined ? [selectedKey] : undefined}
				defaultSelectedKeys={
					defaultSelectedKey !== undefined ? [defaultSelectedKey] : undefined
				}
				onSelectionChange={(keys) => {
					const [key] = keys;
					if (key !== undefined) {
						onSelectionChange?.(key);
					}
				}}
				css={[segmentedControlStyles(mergedTheme), dangerouslyOverrideCss]}
			/>
		</SegmentedControlContext.Provider>
	);
}

export function SegmentedControlItem({
	theme = {},
	dangerouslyOverrideCss,
	...props
}: SegmentedControlItemProps) {
	const { theme: groupTheme, size } = useContext(SegmentedControlContext);
	const mergedTheme = mergeDeep(groupTheme, theme);

	return (
		<RACToggleButton
			{...props}
			css={[
				segmentedControlItemStyles(mergedTheme, { size }),
				dangerouslyOverrideCss,
			]}
		/>
	);
}
