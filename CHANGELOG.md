# @guardian/stand

## 3.0.0

### Major Changes

- 9652d42: # Summary
  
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

## 2.4.0

### Minor Changes

- 3ba9649: HtmlPreview, HtmlPreviewLoader: add a `blockLinks` prop (default `true`) that stops clicks and middle clicks on links inside the preview iframe from navigating it, which previously replaced the previewed content. This is a behaviour change: links in previews no longer navigate by default. Pass `blockLinks={false}` to restore the previous behaviour. Link blocking does not work in Safari/WebKit.

## 2.3.0

### Minor Changes

- 5ea4579: Add `icon` prop to `Tooltip` to customise the trigger icon (Material Symbol name or SVG element).

## 2.2.1

### Patch Changes

- 8db5e56: Checkbox: Fix missing background color in unselected state

## 2.2.0

### Minor Changes

- 08f648e: Add NumberInput, an accessible numeric input styled for Stand and built on React Aria NumberField. Supports direct entry, increment/decrement controls, bounds, step sizes, locale-aware formatting, form validation, and small and medium sizes with a default maximum width of 190px. Includes theme tokens, CSS exports, documentation and examples.
- 3926fbe: `HtmlPreview` / `HtmlPreviewLoader` now render only the preview panel, matching the updated Figma design.
  
  - The `title` prop has been removed. Headings, descriptions and actions above the preview are now the responsibility of the consuming application.
  - The `previewFrame` theme tokens (and the matching `--component-html-preview-loader-preview-frame-*` CSS variables) have been removed. The container's new `gap` token, together with its `padding*` tokens, now style the preview panel. The default `padding*` values have changed.
  - Width switching now uses a `SegmentedControl` (labels such as `320`, `375`, without `px`) instead of radio buttons. The control sits above the iframe and is pinned to the right of the panel, with the iframe centred beneath it. Frames wider than the panel scroll horizontally. The control is still hidden when `widthOptions` is `[]`.
  - `minHeight` now sets the minimum height of the whole panel rather than the preview frame.
  - Adds an `iframeRef` prop so consuming applications can access the preview iframe element (for example to scroll its content). The iframe is now sandboxed with `allow-same-origin` (scripts are still not allowed), so the parent can access its `contentWindow` and `contentDocument`. Only use this component with trusted HTML such as email templates.
  - `defaultWidth` now defaults to `650` (previously `425`). `widthOptions` still defaults to `[320, 375, 425, 650]`.
- 190ccd9: Add SegmentedControl and SegmentedControlItem (`@guardian/stand/SegmentedControl`), a connected single-selection control built on React Aria. Selection uses a single item key via `selectedKey`, `defaultSelectedKey` and `onSelectionChange`. Only the Small / Condensed text variant is currently supported.

## 2.1.0

### Minor Changes

- aaaa0ef: ### Summary
  
  Migrates Stand's shared design tokens to Tokens Studio in a like-for-like update. The generated CSS custom properties and TypeScript token exports are refreshed, but existing token values and component styling are intended to remain equivalent, so consumers should not see a visual or behavioural difference nor should they need to make any changes.
  
  ### What consumers need to do
  
  Upgrade `@guardian/stand` to this release and rebuild your application to include the refreshed token exports. No token renaming or code migration should be required.
  
  #### If something goes wrong
  
  If the upgrade causes unexpected visual or build issues check what's causing the issue, and contact the design systems team with details of the affected component and token.

## 2.0.0

### Major Changes

- 7f387ab: BREAKING CHANGE
  
  Peer dependency changes (for `Byline` component only) to fix `prosemirror-view` vulnerability:
  
  - Update `prosemirror-model` to `1.25.12`
  - Update `prosemirror-view` to `1.42.3`

## 1.1.0

### Minor Changes

- 34475fe: Table: larger column headers.
  
  **Visual change:** column headers on every `Table` now use 14px `bodyBoldSm` typography (previously 12px `headingXs`) and have a 48px minimum height (including padding) with vertically centred text. Body rows and cells are unchanged. This uses the new `columnHeader.minHeight` token.

## 1.0.0

### Major Changes

- a585f8b: - Release `1.0.0` establishes the stable public API for `@guardian/stand`
  - Update compatible version of `react-aria-components` to `>= 1.14.0 <= 1.21.1`
  - Fix attw issue: "No resolution (node10) at @guardian/stand/PickerIframeModal"
  
  ## What v1.0.0 means
  
  - Documented components, their public props and types, design-token exports, CSS entrypoints, and JavaScript package subpath exports are supported public APIs.
  - Backwards-compatible bug fixes and features will continue to use patch and minor releases. Changes that require consumer changes will use a major release and MUST include migration guidance.
  
  ## Migration notes
  
  Most consumers will not need to make changes when upgrading to v1.0.0, especially if they're using a recent v0.0.x version of stand.
  
  This release is distributed under the Apache License 2.0.

## 0.0.80

### Patch Changes

- de32885: Add multi-select support to the <Select /> component

## 0.0.79

### Patch Changes

- 0277702: Add an accessible Toast component for non-blocking notifications, with semantic levels, structured content, optional icons or thumbnails, queue-based dismissal, and design-token exports.

## 0.0.78

### Patch Changes

- acc31d6: add picker iframe
- d061c0a: Fix `Dialog.Header` crashing with react-aria-components 1.20.0 ("Invalid slot "title""). `Dialog.Header` now renders a react-aria-components `Heading` with `slot="title"`, so it also provides the dialog's accessible name on all supported react-aria-components versions. `element` is now restricted to `h1`–`h6`, and props are now `Heading` props rather than `Typography` props.

## 0.0.77

### Patch Changes

- 1c30e19: Fix TopBar and Layout landmarks by changing LayoutTopBar to default to a <header> element, and wrapping navigation links in dedicated <nav> elements with distinct ARIA labels for desktop and mobile.

## 0.0.76

### Patch Changes

- 9cda521: Update AlertBanner icon colors
- 86443cc: Update padding for the md size Button component

## 0.0.75

### Patch Changes

- 56bb7f7: Add SearchInput component

## 0.0.74

### Patch Changes

- a2e3e00: add tile component

## 0.0.73

### Patch Changes

- e983622: Correcting exports for a number of components, non breaking
- 59572c4: Add pagination component

## 0.0.72

### Patch Changes

- 7a9fbfc: Add `ToggleSwitch` component
- 991eb6b: BREAKING: Update semantic tokens, naming changed:

  - `{semantic.colors.fill.selected}` -> `{semantic.colors.fill.selectedStrong}`
    - Color has also been updated from `{base.colors.cyan.300}` to `{base.colors.cyan.400}`

  Added a number of semantic colour tokens.
  Added `{semantic.sizing.height.xxxxs}`.

## 0.0.71

### Patch Changes

- 8fb8e10: Add the accessible, responsive Table component with React Aria semantics, composable CSS Grid layouts, design tokens, and rounded corners.

## 0.0.70

### Patch Changes

- 8ea936c: Add `TextListInput` component

## 0.0.69

### Patch Changes

- 4a59ead: Support TypeScript 6

## 0.0.68

### Patch Changes

- dcaa35a: Fix - `Typography` - Allow `element` prop to be any string, also inherit autocomplete list from `JSX.IntrinsicElements`

## 0.0.67

### Patch Changes

- 0a00eb2: Add React Aria 1.20.0 to peer dependency range
- a0082b4: Add `SidebarStepperNavigation` for presenting and navigating multi-step workflows

## 0.0.66

### Patch Changes

- 6f24c77: Adds the Badge component to Stand

## 0.0.65

### Patch Changes

- 502e9d6: Add `size` prop and small variant to `Select` component

## 0.0.64

### Patch Changes

- 2d1a2ea: Add `UserFeedbackSummary` component
- 622180a: Updates to design tokens issued in 22 July 2026

## 0.0.63

### Patch Changes

- 433b909: Updates to design tokens.

  Added:

  - `semantic.colors.fill.selectedWeaker`
  - `semantic.colors.fill.selectedHoverWeaker`
  - `semantic.colors.fill.selectedPressedWeaker`

  Removed:

  - `semantic.colors.fill.selectedHoverStrong`
  - `semantic.colors.fill.selectedPressedStrong`

  Updated:

  - `semantic.colors.fill.selectedHoverWeak`
  - `semantic.colors.fill.selectedPressedWeak`

## 0.0.62

### Patch Changes

- 1c3a483: Add `Tooltip` component

## 0.0.61

### Patch Changes

- 90af947: Fix HtmlPreviewLoader `node10` export

## 0.0.60

### Patch Changes

- 10c8079: add html preview loader
  add skills files for component docs

## 0.0.59

### Patch Changes

- 50e15bd: Updates design tokens to add `semantic.colors.text.link` and `semantic.colors.fill.errorWeaker`
- 8c2c589: Reduces top margin of `TextInput` and `TextArea` to make consistent with `Select` component

## 0.0.58

### Patch Changes

- 494e4ee: Add `orientation` prop to `RadioGroup`

## 0.0.57

### Patch Changes

- 2825eda: Add Tabs component
- ccc9804: BREAKING: update `react-aria-components` peer dependency range from `>= 1.13.0 <= 1.18.0` to `>= 1.14.0 <= 1.19.0`

## 0.0.56

### Patch Changes

- 487126c: Add `ButtonGroup` component

## 0.0.55

### Patch Changes

- af4a3d5: Updates design tokens
  - `base.colors.cyan.800` - changed from `#b8d8e7` to `#c5dfec`
  - Add `semantic.colors.fill.selectedWeak`,`semantic.colors.fill.selectedHoverWeak`, `semantic.colors.fill.selectedPressedWeak`, `semantic.colors.fill.selectedHoverStrong`, `semantic.colors.fill.selectedPressedStrong`
  - Add `semantic.sizing.floatingUi.maxWidthPx`

## 0.0.54

### Patch Changes

- 77ada78: add enhancements to tag picker and tag table

## 0.0.53

### Patch Changes

- cba8453: Fix: `TopBarNavigation` should only have margin-left applied on text when there is also an icon present

## 0.0.52

### Patch Changes

- 6887e50: Add `Modal` component
- fce23c5: Update `Typography` component to be based on react-aria-components `Text` component for better compatibility with other react aria based components. This change also adds `react-aria-components` as a peer dependency to the component.

## 0.0.51

### Patch Changes

- f0b1903: - add opinated TagPicker component
  - remove the TagAutocomplete

## 0.0.50

### Patch Changes

- acfd083: Adjust title of intended audience signifier to be simpler when source and target are the same

## 0.0.49

### Patch Changes

- df5a35c: - BREAKING: Form input components, e.g. Select, TextArea, TextInput etc., now set a max width of 450px by default. To use previous behaviour, i.e fluid (100% container) width, apply the `fluid` prop on the corresponding input field
- c7f8b00: pass the theme for the Select down to the listbox
- 3b66378: - Add new design tokens
  - Colours
  - Semantic max width for input fields
  - Properly remove typography from IntendedAudienceSignifier

## 0.0.48

### Patch Changes

- 3101d52: `Select`/`Option`: Fix popover alignment, now uses correct offset and padding
  `Select`/`Option`: Fix popover width to match the select trigger width
- 58b5049: `Select`/`Option`: Fix selection value

## 0.0.47

### Patch Changes

- 15a5788: Allow downstream projects to install Prosemirror packages that match same major version

## 0.0.46

### Patch Changes

- 9cbdb96: Update peer deps compatible range for `react-aria-components` to `>= 1.13.0 <= 1.18.0`
- f0b6538: Source / target props for IntendedAudience now match with expected values in tag paths

  Font has been removed from IntendedAudienceSignifierTheme

  Also added mapTagsToSourceAndTarget() utility function

## 0.0.45

### Patch Changes

- 36920eb: Autocomplete supports enter to add first option

## 0.0.44

### Patch Changes

- 5844d9e: Add new prop 'renderLabel' to form components to render a custom label.
  This is to allow the label to be rendered with links or tooltips, which is not possible with the default string label prop.

## 0.0.43

### Patch Changes

- c340b29: add additional semantic tokens for grid, radius, and spacing

## 0.0.42

### Patch Changes

- 23877a8: change props for intendedAudienceSignifier

## 0.0.41

### Patch Changes

- ad23f61: - Migrate to tsdown and rolldown
  - Automate tsdown/style dictionary configuration
  - Package validation
    - `@guardian/stand/component/tagAutocomplete.css` is now `@guardian/stand/component/autocomplete.css` as the former was a typo.
    - Fixes type resolution - [before](https://arethetypeswrong.github.io/?p=%40guardian%2Fstand%400.0.40) and [after](https://arethetypeswrong.github.io/?p=%40guardian%2Fstand%400.0.0-canary-20260521075506)

  No changes should be required, but if you encounter any issues, please report them to us.

## 0.0.40

### Patch Changes

- d81f980: Update dev dependencies

## 0.0.39

### Patch Changes

- b425115: BREAKING: Standardise tokens and styles to use camelCase. May require some minor refactoring to pick up correct styles.
- f3ad3aa: add aria label to IntendedAudienceSignifier
- 6e97450: BREAKING: React components now use PascalCase e.g `import { AlertBanner } from '@guardian/stand/alert-banner';` -> `import { AlertBanner } from '@guardian/stand/AlertBanner';`. For css, everything is now camelCase (this only affects TopBar css), i.e `import '@guardian/stand/component/TopBar.css'` -> `import '@guardian/stand/component/topBar.css'`.

## 0.0.38

### Patch Changes

- 22f9cf4: Change the layout API to export wrapper components for the slots.

## 0.0.37

### Patch Changes

- 3002dfb: correct intendedAudienceSignifier styling

## 0.0.36

### Patch Changes

- eae19e0: Add `Grid` and `Item` components
- c564261: Add `Layout` and `Sidebar` components

## 0.0.35

### Patch Changes

- e5271dc: BREAKING: Breakpoints have been simplified to `sm`, `md`, and `lg`

  New breakpoint breakdown:

  `sm` -> 0px - 830px (generally mobile)
  `md` -> 830px - 1056px (generally tablet/small desktop)
  `lg` -> 1056px+ (desktop)

## 0.0.34

### Patch Changes

- b73e53b: add intendedAudienceSignifier

## 0.0.33

### Patch Changes

- 2fd8804: Add Link component which extends the React Aria Link with additional typography variant prop and styling.

## 0.0.32

### Patch Changes

- 0f1160b: Add DatePicker component

## 0.0.31

### Patch Changes

- bcb7595: Expose collapsed menu button color and specific border sides from TopBar theme

## 0.0.30

### Patch Changes

- a32c7c5: Extract a more generic Autocomplete for export and use in TagAutocomplete

## 0.0.29

### Patch Changes

- 443d0cf: Fix TopBar responsive menu positioning

## 0.0.28

### Patch Changes

- 4466180: Form Inputs no longer set `max-width` and instead width should be defined by parent element
- 077ae9c: Add breakpoints and responsive TopBar
- c68d8a0: add new semantic colours to ts and css exports

      	'disabled-inverse'
      	'link'
      	'link-hover'
      	'link-pressed'

## 0.0.27

### Patch Changes

- e008ac7: Export Select Option correctly

## 0.0.26

### Patch Changes

- 45215c1: Add AlertBanner component
- b1340b7: Update peer deps compatible range for `react-aria-components` to `>= 1.13.0 <= 1.17.0`

## 0.0.25

### Patch Changes

- b4673bc: Apply minor fixes
- d3e9d5f: Propagate TopBar theme through its subcomponents

## 0.0.24

### Patch Changes

- f9685a0: Add TextArea component

## 0.0.23

### Patch Changes

- aef2a45: Add `Checkbox` and `CheckboxGroup` components
- b5da451: Add RadioGroup and Radio components
- 4d54595: Update figma tokens: add success-strong, success-inverse colors, xxxs height sizing
- a0e0585: Use filled icons for Material Symbols css

## 0.0.22

### Patch Changes

- f4c4a59: Make the `TopBarToolName` component a clickable link with hover text
- d269841: Add new xs and bold typography tokens

## 0.0.21

### Patch Changes

- d03f7ea: Add TextInput component
- c595ebe: Refactor `MenuItem` focus/hover styles to remove `@react-aria/focus` peer dependency

## 0.0.20

### Patch Changes

- 709ca42: Fix: Export `TopBarContainerLeft` and `TopBarContainerRight`

## 0.0.19

### Patch Changes

- 48490f5: Add Select component
- d38c18b: Fix AvatarLink and AvatarButton exports

## 0.0.18

### Patch Changes

- b32cc1b: Add InlineMessage component

## 0.0.17

### Patch Changes

- aa71fb4: Add Menu component
- 6ee081c: Add TopBarNavigation component
- 4bdb89c: Add TopBar and TopBarItem components
- c3ab553: Update menu component with styling feedback
- 178c992: Restructure color tokens, and therefore buttons - iconbutton iconlinkbutton and linkbutton.
  Add XXS height variable.

## 0.0.16

### Patch Changes

- 60e80cd: Add Menu component
- 9ed1a9f: Update component theme type exports to be partial type

## 0.0.15

### Patch Changes

- b2814a0: Add TopBar ToolName component

## 0.0.14

### Patch Changes

- b74e7c3: update peer dependencies to support range of react-aria-components
- 21a3976: BREAKING: Removes the `GlobalResetStyles` export from `index.ts`

  Instead:
  - For consumers using emotion - `import { GlobalResetStyles } from @guardian/stand/utils`
  - For consumers using css styling - `import '@guardian/stand/util/reset.css'`

## 0.0.13

### Patch Changes

- 9dad093: Add Favicon component

## 0.0.12

### Patch Changes

- 119bff5: Publish `@guardian/stand` from guardian/stand repo

## 0.0.11

### Patch Changes

- 241affd: Add `IconButton` and `LinkIconButton` components
- 21e8dc5: Add `icon` prop to `Button` and `LinkButton` components

## 0.0.10

### Patch Changes

- 53fe46c: Add `Typography` component
- 27ab298: Add `Button` and `LinkButton` components
- 26b605d: Add `Icon` component and documentation
- dd7e2c2: Add `UserMenu` editorial component

## 0.0.9

### Patch Changes

- c3da8db: Fix `css` exports
- 8322a9e: Add additional foundations design tokens
- c264d80: BREAKING: use subpath exports for components

  Old:

  ```ts
  import { Byline, TagAutocomplete, TagTable } from '@guardian/stand';
  ```

  New:

  ```ts
  import { Byline } from '@guardian/stand/byline';
  import { TagAutocomplete, TagTable } from '@guardian/stand/tag-picker';
  ```

## 0.0.8

### Patch Changes

- 0a5bf39: Use typography shorthand for style dictionary typescript build
- df3d28f: Add `base` and `semantic` tokens for `spacing`, `sizing`, and `radius`. Update some existing tokens.

## 0.0.7

### Patch Changes

- 44a43ef: Add `convertTypographyToEmotionObjectStyle` helper function if using emotion css object styles

## 0.0.6

### Patch Changes

- a287cfd:
  - Start adding design tokens, through css and js/ts, for colours and typography
  - Add TagAutocomplete and TagTable components in testing

## 0.0.5

### Patch Changes

- a315cae: Testing changesets and canaries

## 0.0.4

### Patch Changes

- 0ec4660: Attempt to use trusted publishing

## 0.0.3

### Patch Changes

- dd7d224: Fix release to only publish dist files

## 0.0.2

### Patch Changes

- cf56688: Add changesets
