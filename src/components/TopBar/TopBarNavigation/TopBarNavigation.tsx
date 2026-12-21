import { Link, Pressable } from 'react-aria-components';
import { mergeDeep } from '../../../util/mergeDeep';
import { Icon } from '../../Icon/Icon';
import type { MaterialSymbol } from '../../Icon/types';
import { Menu, MenuToggle } from '../../Menu/Menu';
import {
	defaultTopBarNavigationTheme,
	topBarMenuIndicatorStyles,
	topBarNavigationDividerStyles,
	topBarNavigationStyles,
	topBarNavigationTextStyles,
	topBarNavigationTypographyStyles,
} from './styles';
import type { TopBarNavigationProps } from './types';

const menuIndicator: MaterialSymbol = 'keyboard_arrow_down';

export function TopBarNavigation({
	text,
	size = 'md',
	variant = 'neutral',
	isSelected = false,
	icon,
	menuChildren,
	href,
	onPress,
	isDisabled,
	alignment = 'left',
	theme = {},
	dangerouslyOverrideCss,
	className,
	_menuOpen,
	...props
}: TopBarNavigationProps) {
	const mergedTheme = mergeDeep(defaultTopBarNavigationTheme, theme);
	const iconSize = size === 'md' ? 'lg' : 'sm';

	return (
		<div
			css={topBarNavigationDividerStyles(mergedTheme, { alignment }, _menuOpen)}
		>
			{menuChildren ? (
				<Menu
					popoverProps={{
						placement: _menuOpen ? 'end' : undefined,
					}}
					size={_menuOpen ? 'sm' : undefined}
				>
					<MenuToggle>
						<Pressable isDisabled={isDisabled}>
							<span
								role="button"
								data-disabled={isDisabled ? true : undefined}
								css={[
									topBarNavigationStyles(
										mergedTheme,
										{ variant },
										isSelected,
										_menuOpen,
									),
									topBarNavigationTypographyStyles(mergedTheme, size),
									dangerouslyOverrideCss,
								]}
								className={className}
								{...props}
							>
								<Icon size={iconSize}>{icon}</Icon>
								<span
									css={topBarNavigationTextStyles(mergedTheme, {
										hasIcon: !!icon,
									})}
								>
									{text}
								</span>
								<div css={topBarMenuIndicatorStyles(mergedTheme)}>
									<Icon size={iconSize}>{menuIndicator}</Icon>
								</div>
							</span>
						</Pressable>
					</MenuToggle>
					{menuChildren}
				</Menu>
			) : (
				<Link
					css={[
						topBarNavigationStyles(
							mergedTheme,
							{ variant },
							isSelected,
							_menuOpen,
						),
						topBarNavigationTypographyStyles(mergedTheme, size),
						dangerouslyOverrideCss,
					]}
					href={href}
					onPress={onPress}
					className={className}
					isDisabled={isDisabled}
					{...props}
				>
					<Icon size={iconSize}>{icon}</Icon>
					<span
						css={topBarNavigationTextStyles(mergedTheme, { hasIcon: !!icon })}
					>
						{text}
					</span>
				</Link>
			)}
		</div>
	);
}
