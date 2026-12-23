/**
 * StandProvider component entry point
 *
 * Provider component to apply global styles and set default theme
 */
export { StandProvider } from './components/StandProvider/StandProvider';
export { LocalStandProvider } from './components/StandProvider/LocalStandProvider';
export type { LocalStandProviderProps } from './components/StandProvider/LocalStandProvider';
export {
	useStandTheme,
	useStandLocalScope,
} from './components/StandProvider/context';
