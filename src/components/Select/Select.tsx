import { css } from '@emotion/react';
import React, { useContext } from 'react';
import {
	Button,
	Popover,
	ListBox as ReactAriaListBox,
	ListBoxItem as ReactAriaListBoxItem,
	Select as ReactAriaSelect,
	SelectValue,
} from 'react-aria-components';
import { intersperse } from '../../util/intersperse';
import { mergeDeep } from '../../util/mergeDeep';
import { Checkbox } from '../Checkbox/Checkbox';
import { FormInputContainer } from '../Form/Form';
import { Icon } from '../Icon/Icon';
import { StandThemeContext } from '../Stand/Stand';
import {
	buttonStyles,
	defaultSelectTheme,
	iconStyles,
	listBoxItemStyles,
	listBoxStyles,
	popoverStyles,
	valueItemStyles,
	valueListStyles,
} from './styles';
import type { ListBoxProps, OptionProps, SelectProps } from './types';

export function Option({ children, theme = {}, id, ...props }: OptionProps) {
	const mergedTheme = mergeDeep(defaultSelectTheme, theme);
	const resolvedId = id ?? children;
	const resolvedTextValue = props.textValue ?? children;

	return (
		<ReactAriaListBoxItem
			css={listBoxItemStyles(mergedTheme)}
			id={resolvedId}
			textValue={resolvedTextValue}
			{...props}
		>
			{({ isSelected, selectionMode }) => {
				return selectionMode === 'multiple' ? (
					<Checkbox
						isSelected={isSelected}
						isReadOnly
						excludeFromTabOrder
						dangerouslyOverrideCss={css`
							cursor: auto;
						`}
					>
						{children}
					</Checkbox>
				) : (
					children
				);
			}}
		</ReactAriaListBoxItem>
	);
}

function ListBox({ children, size, theme = {} }: ListBoxProps) {
	const mergedTheme = mergeDeep(defaultSelectTheme, theme);
	const items: React.ReactElement[] = [];

	React.Children.forEach(children, (child, index) => {
		if (!React.isValidElement(child)) {
			return;
		}

		if (child.type === Option) {
			const optionChild = child as React.ReactElement<OptionProps>;
			const key = `${optionChild.props.id ?? optionChild.props.children}-${index}`;
			items.push(React.cloneElement(optionChild, { key }));
		}
	});

	return (
		<ReactAriaListBox css={listBoxStyles(mergedTheme, { size })}>
			{items}
		</ReactAriaListBox>
	);
}

export function Select({
	size = 'md',
	isInvalid = false,
	theme = {},
	placement,
	shouldFlip,
	offset = 8,
	containerPadding = 0,
	children,
	...props
}: SelectProps) {
	const mergedTheme = mergeDeep(defaultSelectTheme, theme);
	const globalTheme = useContext(StandThemeContext);

	return (
		<FormInputContainer
			as={ReactAriaSelect}
			size={size}
			isInvalid={isInvalid}
			{...props}
		>
			<Button css={buttonStyles(mergedTheme, { size, isInvalid })}>
				<SelectValue css={valueListStyles()}>
					{({ state, defaultChildren }) => {
						if (state.selectedItems.length === 0) {
							// For placeholder
							return defaultChildren;
						}

						const texts = state.selectedItems.map(({ textValue, key }) => (
							<span key={key} css={valueItemStyles()}>
								{textValue}
							</span>
						));

						const last = texts.pop();
						const elements = Array.from(
							intersperse(texts, <span>,&nbsp;</span>),
						);
						if (last) {
							if (elements.length > 0) {
								elements.push(<span>&nbsp;and&nbsp;</span>);
							}
							elements.push(last);
						}
						return elements;
					}}
				</SelectValue>
				<Icon css={iconStyles()} symbol="keyboard_arrow_down" size="lg" />
			</Button>
			<Popover
				css={popoverStyles()}
				placement={placement}
				shouldFlip={shouldFlip}
				offset={offset}
				containerPadding={containerPadding}
				data-stand-theme={globalTheme.theme}
				data-stand-mode={globalTheme.mode}
			>
				<ListBox size={size} theme={mergedTheme}>
					{children}
				</ListBox>
			</Popover>
		</FormInputContainer>
	);
}
