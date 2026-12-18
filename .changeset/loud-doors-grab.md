---
'@guardian/stand': major
---

# Summary

Stand now supports application-wide colour themes, light and dark modes (including system preference), and normal or compact typography variants.

Configure them with the new `StandProvider` for React or CSS attributes for non-React applications.

# Changes

- Rename the CSS override prop to `dangerouslyOverrideCss` across all components. Use `theme` for component customisation where applicable, and apply layout changes to a container. Only use `dangerouslyOverrideCss` when layout changes cannot be applied to a container; overrides can break design system conventions and make components harder to maintain and update.
- Removed layout and reset properties from component tokens and updated generated CSS and TypeScript token outputs.
- Moved the affected layout and reset styles into component styles across the component library.
- Removed theme customization and theme types from `Tabs.TabList`, `Tabs.TabPanels`, and `Tabs.TabPanel`. `Tabs` and `Tabs.Tab` retain their theme props.
- Removed the container `theme` prop from `Dialog`; its subcomponents retain their supported theme props.
- Migrated component themes and styles from Style Dictionary values to Terrazzo CSS-variable references.
- Renamed the TopBar navigation theme key `_menuOpen` to `menuOpen`.
- Replaced individual token CSS entry points with `stand.css` and prefixed generated CSS custom properties with `--stand-`.
- `stand.css` supplies the blue theme by default when no theme attribute is present; explicit theme attributes continue to select other themes.
- Replaced individual `componentX`, `baseX`, and `semanticX` token exports and their generated types with the `component`, `base`, and `semantic` objects at the package root.
- Added the `StandProvider` for global styles and theme configuration. Colour mode follows the system preference by default.
- Replaced separate compact typography variants with a `compact` typography setting applied to the standard variants.
- Changed the typography helpers to accept Terrazzo's structured font tokens instead of the previous font shorthand.
- Moved popover `offset` and `containerPadding` configuration from themes to numeric props on `Select`, `DatePicker`, and `TopBar`.
- Removed semantic breakpoint tokens; import `breakpoints` from `@guardian/stand/utils` for the fixed numeric minimum widths (`sm: 0`, `md: 830`, `lg: 1056`, in pixels), or use the media-query helpers.

# Migration Guide

- [Set up the theme and provider](#set-up-the-theme), including [server-side rendering](#server-side-rendering-ssr) if applicable.
- Update [design tokens and themes](#design-tokens-and-themes).
- Replace `cssOverrides` with `dangerouslyOverrideCss`, including in nested component props; the previous name is no longer supported. Where applicable, use the component's `theme` prop for customisation instead. Apply layout changes to a container, and only use `dangerouslyOverrideCss` when that is not possible.
- Remove references to deleted layout and reset properties from custom component themes and direct token imports; those properties are no longer part of the generated token API. Apply layout and reset styles to a container where possible, using `dangerouslyOverrideCss` only when layout changes cannot be applied there.
- Remove references to layout and reset values from token overrides; these implementation defaults are no longer part of the token customization API.
- Migrate [typography variants](#typography-variants) and [typography helpers](#typography-helpers).
- Replace `semanticBreakpoints` from `@guardian/stand` with `breakpoints` from `@guardian/stand/utils`. Values are now numbers in pixels rather than strings with a `px` suffix (`sm: 0`, `md: 830`, `lg: 1056`); add the suffix when needed for CSS. Replace the removed `SemanticBreakpoints` type with `typeof breakpoints`.
- Remove `theme` props and `TabListTheme`, `TabPanelsTheme`, and `TabPanelTheme` type imports from Tabs sub-components. Use `theme` on `Tabs` or `Tabs.Tab` for supported design-token customization.
- Remove the container `theme` prop from `Dialog`. Its supported subcomponent themes remain available; apply layout changes to a surrounding container where possible, using `dangerouslyOverrideCss` on `Dialog` only when they cannot be applied there.
- Rename `theme.navigation.shared._menuOpen` to `theme.navigation.shared.menuOpen` in `TopBar` overrides, and `theme.shared._menuOpen` to `theme.shared.menuOpen` in `TopBarNavigation` overrides. For direct token access, use `component.topBar.navigation.shared.menuOpen` instead of `componentTopBar.navigation.shared._menuOpen`. The internal `_menuOpen` component props have not been renamed.
- Update [popover positioning](#popover-positioning).

## Set up the theme

For React applications, wrap the application once at the top level with `StandProvider`:

```tsx
import { StandProvider } from '@guardian/stand/StandProvider';

<StandProvider mode="light">
	<App />
</StandProvider>;
```

The provider defaults to the `blue` theme, `system` mode, and `normal` typography. System mode follows the user's preferred colour scheme; set `mode="light"` to keep a light appearance, or choose `mode="dark"`. Do not nest providers.

`StandProvider` injects the token stylesheet and CSS reset, Open Sans and Material Symbols Outlined font faces, and root background and text colours by default. If you already manage these, use `includeStandCss={false}`, `includeResetCss={false}`, `includeOpenSansFont={false}`, `includeIconsFont={false}`, `setRootBackgroundColor={false}`, or `setRootTextColor={false}` as appropriate. Guardian Headline and Guardian Text Egyptian fonts are opt-in. See the [provider documentation](https://github.com/guardian/stand#stand-provider) for the available options. Disabling token or reset injection does not remove those styles from the JavaScript bundle.

For example, customise the provider with a teal colour theme, dark mode, compact typography, and Guardian Headline:

```tsx
<StandProvider
	theme="teal"
	mode="dark"
	typography="compact"
	includeGuardianHeadlineFont
	includeResetCss={false}
>
	<App />
</StandProvider>
```

This example disables the provider's reset because the application manages its own.

### Server side rendering (SSR)

The provider reads initial HTML root attributes after hydration; on the server and first client render it uses props or defaults. Set matching attributes on the HTML root and pass the same values to `StandProvider` on both server and client to avoid a theme change after hydration. For the customised provider above, render:

```html
<html
	data-stand-theme="teal"
	data-stand-mode="dark"
	data-stand-typography="compact"
></html>
```

Explicit provider props take precedence over initial root attributes. For `mode="system"`, omit `data-stand-mode` so the stylesheet follows the system preference. Ensure the provider's Emotion global styles, or a separately loaded `stand.css`, are present in the server-rendered page using your framework's CSS/Emotion SSR setup. The provider updates root attributes when its props change.

If you do not use the provider, load `@guardian/stand/stand.css` globally. Accent variables default to blue; set `data-stand-theme` on the HTML root to choose another theme:

```html
<html data-stand-theme="teal" data-stand-mode="light"></html>
```

Omit `data-stand-mode` to follow the system preference, or set it to `dark`. You are also responsible for any reset, fonts, and root colours your application needs.

## Design tokens and themes

Replace individual token imports from the root or component entry points with the corresponding objects from the root:

```ts
// Before
import { baseColors, semanticColors } from '@guardian/stand';
import { componentButton } from '@guardian/stand/Button';

// After
import { base, component, semantic } from '@guardian/stand';

const color = base.light.colors.blue['500'];
const textColor = semantic.colors.text.strong;
const buttonTokens = component.button;
```

Replace removed generated token types such as `ComponentButton`, `BaseColors`, and `SemanticColors` with types derived from these objects, for example `typeof component.button`. For component `theme` props, continue to use the component's exported theme type, such as `ButtonTheme` from `@guardian/stand/Button`.

Token values are now CSS-variable references rather than resolved values. Update any code that parses, compares, or performs arithmetic on token values. Review custom theme overrides for changed token shapes and types. For example, Grid column counts are now strings:

```tsx
// Before: <Grid theme={{ sm: { columns: 12 } }} />
<Grid theme={{ sm: { columns: '12' } }} />
```

Grid's `shared.direction`, `wrap`, `justifyContent`, and `alignItems` are no longer theme tokens. Apply layout changes to a container where possible, using `dangerouslyOverrideCss` only when they cannot be applied there.

Remove individual imports such as `@guardian/stand/semantic/colors.css` or `@guardian/stand/component/button.css`; these entry points are no longer available. If you do not use the provider's stylesheet injection, replace them with a single import in your application entry point:

```ts
import '@guardian/stand/stand.css';
```

Existing CSS custom-property references and overrides also need updating to their new names, for example `--semantic-colors-bg-base` becomes `--stand-semantic-colors-bg-base`. Review token paths as well as the prefix because some token shapes and names have changed.

Component variables are defined at the root. When overriding a semantic variable locally and expecting component variables to reference it, add `data-stand-local-scope` to the same container to redeclare component variables in that scope:

```html
<div
	data-stand-local-scope
	style="--stand-semantic-colors-fill-accent-strong: rebeccapurple"
>
	<!-- Components in this scope use the local semantic value. -->
</div>
```

This redeclares all component variables in the scope; content rendered outside it, such as a portal, does not inherit the local override.

We'll be later providing guidance on how to manage local overrides for different themes and modes, ensuring that component variables correctly reference the locally scoped semantic values.

## Typography variants

The separate `*Compact*` typography variants and tokens have been removed. Use the equivalent standard variant and select compact typography with `StandProvider typography="compact"` or `data-stand-typography="compact"` on the HTML root. The default is `normal`. This setting applies to the whole application, so review other typography when switching modes.

Most consumers should just require the "normal" typography variant and only switch to "compact" for specific applications which need to match the style of Guardian Agate Sans for the default font.

| Before                                  | After                            |
| --------------------------------------- | -------------------------------- |
| `headingCompact{Xs,Sm,Md,Lg,Xl,2Xl}`    | `heading{Xs,Sm,Md,Lg,Xl,2Xl}`    |
| `bodyCompact{Xs,Sm,Md,Lg,Xl}`           | `body{Xs,Sm,Md,Lg,Xl}`           |
| `bodyCompactBold{Xs,Sm,Md,Lg,Xl}`       | `bodyBold{Xs,Sm,Md,Lg,Xl}`       |
| `bodyCompactItalic{Xs,Sm,Md,Lg,Xl}`     | `bodyItalic{Xs,Sm,Md,Lg,Xl}`     |
| `bodyCompactItalicBold{Xs,Sm,Md,Lg,Xl}` | `bodyItalicBold{Xs,Sm,Md,Lg,Xl}` |
| `helpTextFormCompactMd`                 | `helpTextFormMd`                 |
| `labelFormCompact{Sm,Md}`               | `labelForm{Sm,Md}`               |
| `labelFormInlineCompact{Sm,Md}`         | `labelFormInline{Sm,Md}`         |
| `metaCompactMd`                         | `metaMd`                         |

For example, replace `<Typography variant="bodyCompactMd">` with `<Typography variant="bodyMd">`, and replace `semanticTypography.bodyCompactMd` with `semantic.typography.bodyMd`. To keep the compact treatment, configure the application:

```tsx
import { StandProvider } from '@guardian/stand/StandProvider';
import { Typography } from '@guardian/stand/Typography';

<StandProvider typography="compact">
	<Typography element="p" variant="bodyMd">
		Compact body text
	</Typography>
</StandProvider>;
```

For CSS consumers, replace variables such as `--semantic-typography-body-compact-md-font` with `--stand-semantic-typography-body-md-font` and set `data-stand-typography="compact"` on the root. Review the rendered result: the mapping selects the corresponding preset, not a guarantee of identical values to the previous release.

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
