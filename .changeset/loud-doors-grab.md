---
'@guardian/stand': major
---

# Summary

TODO: Next major update branch. Update this with the relevant summary of changes for the next major release.

Stand now uses Terrazzo-generated CSS variables for design tokens, CSS variables now correctly use references. Layout and reset styles are no longer exposed as design tokens; component CSS owns these implementation defaults.

# Changes

TODO: List all the changes included in this major update and PRs.

- Rename the CSS override prop to `dangerouslyOverrideCss` across all components. Prefer `theme` for customisation; CSS overrides make components harder to maintain and update, and may break design system conventions.
- Removed layout and reset properties from component tokens and updated generated CSS and TypeScript token outputs.
- Moved the affected layout and reset styles into component styles across the component library.
- Removed theme customization and theme types from `Tabs.TabList`, `Tabs.TabPanels`, and `Tabs.TabPanel`. `Tabs` and `Tabs.Tab` retain their theme props.
- Migrated component themes and styles from Style Dictionary values to Terrazzo CSS-variable references.
- Replaced individual `componentX`, `baseX`, and `semanticX` token exports and their generated types with the `component`, `base`, and `semantic` objects at the package root.
- Changed the typography helpers to accept Terrazzo's structured font tokens instead of the previous font shorthand.
- Moved popover `offset` and `containerPadding` configuration from themes to numeric props on `Select`, `DatePicker`, and `TopBar`.
- Removed semantic breakpoint tokens; the media-query helpers use fixed `sm`, `md`, and `lg` breakpoints.

# Migration Guide

> TODO: List all the steps required to migrate from the previous major version to this one.
> TODO: Review this section for accuracy and completeness, ensuring all breaking changes and migration steps are covered before publishing.

- Replace existing `cssOverrides` prop name with `dangerouslyOverrideCss`, including nested component props. The previous prop name is no longer supported. Where possible, move custom styling into the component's `theme` prop instead.
- Remove references to deleted layout and reset properties from custom component themes and direct token imports; those properties are no longer part of the generated token API.
- Remove references to layout and reset values from token overrides; these implementation defaults are no longer part of the token customization API.
- Remove `theme` props and `TabListTheme`, `TabPanelsTheme`, and `TabPanelTheme` type imports from Tabs sub-components. Use `theme` on `Tabs` or `Tabs.Tab` for supported design-token customization.

## Design tokens and themes

Replace individual token imports from the root or component entry points with the corresponding objects from the root:

```ts
// Before
import { baseColors, semanticColors } from '@guardian/stand';
import { componentButton } from '@guardian/stand/Button';

// After
import { base, component, semantic } from '@guardian/stand';

const color = base.colors.blue['500'];
const textColor = semantic.colors.text.strong;
const buttonTokens = component.button;
```

Replace removed generated token types such as `ComponentButton`, `BaseColors`, and `SemanticColors` with types derived from these objects, for example `typeof component.button`. For component `theme` props, continue to use the component's exported theme type, such as `ButtonTheme` from `@guardian/stand/Button`.

Token values are now CSS-variable references rather than resolved values. Ensure the `stand.css` stylesheet is loaded globally, including when using React components, and update any code that parses, compares, or performs arithmetic on token values. Review custom theme overrides for changed token shapes and types; for example, numeric token values may now be CSS strings.

Import the stylesheet once in your application entry point:

```ts
import '@guardian/stand/stand.css';
```

## Typography helpers

`convertTypographyToEmotionStringStyle` and `convertTypographyToEmotionObjectStyle` still come from `@guardian/stand/utils`, but now accept structured typography tokens. Replace custom inputs containing a `font` shorthand and numeric `fontWidth` with a `font` object containing `fontFamily`, `fontSize`, `fontStyle`, `fontWeight`, and `lineHeight`, plus string `letterSpacing` and `fontWidth`. The object helper now returns individual font properties rather than a `font` shorthand.

```ts
import { semantic } from '@guardian/stand';
import { convertTypographyToEmotionStringStyle } from '@guardian/stand/utils';

const styles = convertTypographyToEmotionStringStyle(
	semantic.typography.bodySm,
);
```

## Popover positioning

Move custom `offset` and `containerPadding` values from `theme.shared` on `Select`, `theme.popover.shared` on `DatePicker`, or `theme.collapsedNavMenu.popover` on `TopBar` to the corresponding component props. Values are numbers in pixels:

```tsx
<Select label="Options" offset={8} containerPadding={0}>
	<Option id="one">One</Option>
</Select>
```

Defaults are `offset={8}` for `Select` and `DatePicker`, `offset={1}` for `TopBar`, and `containerPadding={0}` for all three.
