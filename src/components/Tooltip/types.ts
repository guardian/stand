import type { DefaultPropsWithChildren } from '../../util/types';
import type { IconProps } from '../Icon/types';
import type { TooltipTheme } from './styles';

export type TooltipProps = DefaultPropsWithChildren<TooltipTheme> & {
	placement?: 'top' | 'bottom' | 'start' | 'end';

	/**
	 * Icon to be rendered within the button. Passed to the Icon component, so can be either a string (for material symbols) or an SVG element.
	 */
	icon?: IconProps['symbol'] | Exclude<IconProps['children'], string>;
};
