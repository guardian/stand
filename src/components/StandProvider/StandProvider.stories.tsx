import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { Button } from '../Button/Button';
import { DatePicker } from '../DatePicker/DatePicker';
import { Typography } from '../Typography/Typography';
import { LocalStandProvider } from './LocalStandProvider';

const meta = {
	title: 'Stand/Tools Design System/Components/StandProvider',
	component: LocalStandProvider,
	args: {
		theme: 'magenta',
		mode: 'dark',
		typography: 'compact',
		children: null,
	},
	parameters: {
		layout: 'padded',
	},
} satisfies Meta<typeof LocalStandProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ThemeOverride = {
	render: ({ theme, mode, typography }, { globals }) => (
		<div
			style={{ display: 'grid', gap: 'var(--stand-semantic-spacing-stack-md)' }}
		>
			<section aria-label="Parent theme">
				<Typography element="h2" variant="headingMd">
					Parent theme: {String(globals.theme ?? 'blue')},{' '}
					{String(globals.mode ?? 'system')},{' '}
					{String(globals.typography ?? 'normal')}
				</Typography>
				<Button>Parent theme button</Button>
			</section>
			<LocalStandProvider theme={theme} mode={mode} typography={typography}>
				<section
					aria-label="Local theme"
					style={{
						backgroundColor: 'var(--stand-semantic-colors-bg-base)',
						color: 'var(--stand-semantic-colors-text-strong)',
						padding: 'var(--stand-semantic-spacing-stack-md)',
					}}
				>
					<Typography element="h2" variant="headingMd">
						Local theme override
					</Typography>
					<Typography element="p" variant="bodyMd">
						Change the theme, mode, and typography using the controls.
					</Typography>
					<div
						style={{
							display: 'grid',
							gap: 'var(--stand-semantic-spacing-stack-md)',
							justifyItems: 'start',
						}}
					>
						<Button>Local theme button</Button>
						<DatePicker label="Local theme date" />
					</div>
				</section>
			</LocalStandProvider>
		</div>
	),
	play: async ({ args, canvas, canvasElement, globals, userEvent }) => {
		const parentTheme = String(globals.theme ?? 'blue');
		const parentMode = String(globals.mode ?? 'system');
		const parentTypography = String(globals.typography ?? 'normal');
		const localTheme = args.theme ?? parentTheme;
		const localMode = args.mode ?? parentMode;
		const localTypography = args.typography ?? parentTypography;
		const parentButton = canvas.getByRole('button', {
			name: 'Parent theme button',
		});
		const localButton = canvas.getByRole('button', {
			name: 'Local theme button',
		});
		const localScope = localButton.closest('[data-stand-local-scope]');
		if (!localScope) {
			throw new Error('Local theme scope was not rendered.');
		}

		await expect(localScope).toHaveAttribute('data-stand-theme', localTheme);
		await expect(localScope).toHaveAttribute('data-stand-mode', localMode);
		await expect(localScope).toHaveAttribute(
			'data-stand-typography',
			localTypography,
		);
		if (
			parentTheme === 'blue' &&
			parentMode === 'light' &&
			localTheme === 'magenta' &&
			localMode === 'dark'
		) {
			await expect(getComputedStyle(localButton).backgroundColor).not.toBe(
				getComputedStyle(parentButton).backgroundColor,
			);
		}

		await userEvent.click(
			canvas.getByRole('button', { name: /Open Date Picker/ }),
		);
		const getPopover = () =>
			canvasElement.ownerDocument.querySelector(
				'[data-placement][data-stand-local-scope]',
			);
		await waitFor(async () => {
			const popover = getPopover();
			if (!popover) {
				throw new Error('The themed date popover did not open.');
			}
			await expect(popover).toHaveAttribute('data-stand-theme', localTheme);
			await expect(popover).toHaveAttribute('data-stand-mode', localMode);
			await expect(popover).toHaveAttribute(
				'data-stand-typography',
				localTypography,
			);
			await expect(
				getComputedStyle(popover).getPropertyValue(
					'--stand-semantic-colors-bg-base',
				),
			).toBe(
				getComputedStyle(localScope).getPropertyValue(
					'--stand-semantic-colors-bg-base',
				),
			);
		});
		await userEvent.keyboard('{Escape}');
	},
} satisfies Story;
