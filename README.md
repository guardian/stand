# `@guardian/stand`

_Find what you need on the (news)stand!_

A tools component library and design system

Any tool should be able to make use of the components and design system as an npm package, [`@guardian/stand`](https://www.npmjs.com/package/@guardian/stand), and developers should feel comfortable [contributing](https://guardian.github.io/stand/?path=/docs/contributing--docs).

**Stand contains two collections:** the **Tools Design System**, our core design system foundations and UI components, and **Shareable non-Design System Components**, reusable components that sit outside the design system. Both are available through `@guardian/stand`; inclusion in Stand does not imply that the component is part of the design system.

- [Tools Design System](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-introduction--docs)
  - The core design system foundations and collection of components used across the Guardian's internal tools.
  - e.g. Colour, Typography, Buttons, Forms, etc.
- [Shareable non-Design System Components](https://guardian.github.io/stand/?path=/docs/stand-shareable-non-design-system-components-introduction--docs)
  - Reusable components outside the core design system. They may use design system styles, but are not required to follow all its guidelines or be verified by the design system team.
  - e.g. Byline editor, Tag picker, etc.

Start with the Tools Design System collection for general-purpose UI building blocks. Look in the shareable components collection for more specialised reusable components. Using design tokens or composing design system components does not automatically make a component part of the design system.

Contributors should use the [component placement guide](https://guardian.github.io/stand/?path=/docs/contributing--docs#choosing-a-collection) to choose a collection on where to place a new component.

Currently maintained by the P&E Design Systems team, but open to contributions from anyone in the company. Do reach out for help or to get involved!

Find us in the [P&E Design Systems](https://chat.google.com/room/AAAAmwSkXk8) chat.

Stand is built with [React](https://reactjs.org/), [Emotion](https://emotion.sh/docs/introduction), and [TypeScript](https://www.typescriptlang.org/), but the design system is designed to be as framework-agnostic as possible in that styles can be used without these dependencies if needed.

## Contents

- [Documentation](#documentation)
- [Install](#install)
- [Usage](#usage)
- [Contributing](#contributing)
- [Tasks](#tasks)
- [Design Tokens and Terrazzo](#design-tokens-and-terrazzo)
- [Compatibility](#compatibility)
- [Documentation Site Map](#documentation-site-map)

## Documentation

All documentation is available on [Github Pages Storybook](https://guardian.github.io/stand/), which is updated with the latest changes to the library.

The npm package also includes versioned documentation sources in `dist/docs/` and `dist/src/`, including component MDX, stories, and sandbox examples. These are source references for LLM/AI/humans rather than a standalone Storybook instance.

## Install

The library is published to npm:

```bash
# With pnpm
pnpm add @guardian/stand

# or with npm
npm install @guardian/stand

# or with yarn
yarn add @guardian/stand
```

Depending on your project setup, you may also need to install [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies).

**My project uses React, Emotion, and TypeScript:**

Alongside React, Emotion and TypeScript, most projects will also need [`react-aria-components`](https://react-aria.adobe.com/), which many Stand components are built on:

```bash
pnpm add react-aria-components
```

A few components need extra dependencies:

- **DatePicker**: `@internationalized/date`
- **Byline**: `prosemirror-model`, `prosemirror-state`, `prosemirror-view`, `prosemirror-keymap`, `prosemirror-history`, `prosemirror-dropcursor` and `@guardian/prosemirror-invisibles`

Compatible version ranges are listed under [`peerDependencies`](package.json) in `package.json`.

## Usage

See the [Tools Design System](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-introduction--docs) and [Shareable non-Design System Components](https://guardian.github.io/stand/?path=/docs/stand-shareable-non-design-system-components-introduction--docs) documentation for details.

### Stand provider

For React applications, wrap your application at the top level with `StandProvider`. It applies the theme to the HTML root and provides it to descendants.

```tsx
import { StandProvider } from '@guardian/stand/StandProvider';

<StandProvider>
	<App />
</StandProvider>;
```

| Prop                              | Values                                                                  | Default    | Description                                                         |
| --------------------------------- | ----------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------- |
| `theme`                           | `blue`, `coolPurple`, `cyan`, `magenta`, `orange`, `teal`, `warmPurple` | `blue`     | Colour theme.                                                       |
| `mode`                            | `system`, `light`, `dark`                                               | `system`   | Colour mode; `system` follows the user's preferred colour scheme.   |
| `typography`                      | `normal`, `compact`                                                     | `normal`   | Typography density.                                                 |
| `includeStandCss`                 | boolean                                                                 | `true`     | Inject the design-token stylesheet.                                 |
| `includeResetCss`                 | boolean                                                                 | `true`     | Inject the global CSS reset.                                        |
| `includeOpenSansFont`             | boolean                                                                 | `true`     | Include Open Sans font faces.                                       |
| `includeGuardianHeadlineFont`     | boolean                                                                 | `false`    | Include Guardian Headline bold.                                     |
| `includeGuardianTextEgyptianFont` | boolean                                                                 | `false`    | Include Guardian Text Egyptian regular and bold, including italics. |
| `includeIconsFont`                | `outlined`, `rounded`, `sharp`, `false`                                 | `outlined` | Select a Material Symbols font style, or disable it.                |
| `setRootBackgroundColor`          | boolean                                                                 | `true`     | Apply the theme's base background colour to the HTML root.          |
| `setRootTextColor`                | boolean                                                                 | `true`     | Apply the theme's base text colour to the HTML root.                |
| `children`                        | React nodes                                                             | Required   | Application content.                                                |

For the root provider's `theme`, `mode`, and `typography`, an explicit prop takes precedence over the corresponding initial HTML root attribute (`data-stand-theme`, `data-stand-mode`, or `data-stand-typography`), followed by the defaults in the table. Invalid attribute values are ignored with a warning. The initial attributes are read after hydration and are not watched for later changes. The provider updates the root attributes when its props change; for `system` mode it removes `data-stand-mode` so the stylesheet follows the system setting.

Use `LocalStandProvider` inside `StandProvider` to theme a subtree. Omitted theme settings inherit from the nearest provider and update when it changes:

```tsx
import {
	LocalStandProvider,
	StandProvider,
} from '@guardian/stand/StandProvider';

<StandProvider theme="teal" mode="light">
	<App />
	<LocalStandProvider theme="magenta">
		<Preview />
	</LocalStandProvider>
</StandProvider>;
```

`LocalStandProvider` requires an enclosing `StandProvider` and can itself be nested. It renders a `div` with `display: contents`, so its children participate in the parent layout while inheriting scoped tokens. The `div` remains in the DOM and can affect structural selectors or be invalid in contexts such as directly inside a table. The provider does not set a background or text colour. Global stylesheet, reset, font, and root colour options belong on `StandProvider`.

#### Reading the current theme

Use `useStandTheme` to read the nearest provider's resolved `theme`, `mode`, and `typography`. This is useful when you need to adapt your component's behavior or styling based on the current theme settings within your application.

```tsx
import { useStandTheme } from '@guardian/stand/StandProvider';

function ThemeInfo() {
	const { theme, mode, typography } = useStandTheme();
	return <p>{`${theme}, ${mode}, ${typography}`}</p>;
}
```

`mode` is the configured value, so it remains `system` rather than resolving to `light` or `dark`. The returned context also includes `isRoot` (true when no provider is present) and `isLocal` (true inside a local provider). Without a provider, the theme values default to `blue`, `system`, and `normal`.

#### Reading local scope attributes

Use `useStandLocalScope` to apply the current local theme's attributes to an element. This hook returns the necessary `data-stand-*` attributes for the nearest local provider, allowing you to scope tokens correctly within that subtree. This is useful for building components that need to respect the local theme context.

```tsx
import type { ReactNode } from 'react';
import { useStandLocalScope } from '@guardian/stand/StandProvider';

function ThemedContainer({ children }: { children: ReactNode }) {
	const localScope = useStandLocalScope();
	return <div {...localScope}>{children}</div>;
}
```

Inside a local provider, the hook returns `data-stand-local-scope`, `data-stand-theme`, `data-stand-mode`, and `data-stand-typography` attributes for the nearest local theme. Outside a local provider it returns `undefined`. Applying the attributes scopes tokens but does not set a background or text colour, so you may need to handle those styles separately within the local scope e.g.

```tsx
import { semantic } from '@guardian/stand';
import { useStandLocalScope } from '@guardian/stand/StandProvider';

function LocalScopeExample() {
	const localScope = useStandLocalScope();
	return (
		<div
			{...localScope}
			style={{
				backgroundColor: semantic.colors.bg.base,
				color: semantic.colors.text.strong,
			}}
		>
			Content within the local scope
		</div>
	);
}
```

For example, to customise the theme, mode, and typography:

```tsx
<StandProvider theme="teal" mode="dark" typography="compact">
	<App />
</StandProvider>
```

For server rendering, use the same theme values on the HTML root and the provider on both the server and client. Otherwise the theme can change after hydration when the provider reads the root attributes. For example:

```html
<html
	data-stand-theme="teal"
	data-stand-mode="dark"
	data-stand-typography="compact"
></html>
```

Use the matching `<StandProvider theme="teal" mode="dark" typography="compact">` configuration from the example above. For `mode="system"`, omit `data-stand-mode` from the HTML root.

On the server and first client render, the provider uses its props or defaults; it reads existing root attributes after hydration. Ensure the provider's Emotion global styles, or a separately loaded `stand.css`, are present in the server-rendered page using your framework's CSS/Emotion SSR setup.

`StandProvider` injects the `stand.css` design tokens by default. If your application already loads them separately, disable that injection:

```tsx
import '@guardian/stand/stand.css';
import { StandProvider } from '@guardian/stand/StandProvider';

<StandProvider includeStandCss={false}>{/* Your application */}</StandProvider>;
```

The theme provider and root background styling remain active. This option does not remove the stylesheet from the JavaScript bundle.

`StandProvider` also injects the global CSS reset by default. Set `includeResetCss={false}` if you load `@guardian/stand/util/reset.css` separately or manage resets yourself. This option is independent of `includeStandCss` and does not remove the reset from the JavaScript bundle.

Set `setRootBackgroundColor={false}` and `setRootTextColor={false}` to manage the HTML root background and text colour yourself. The theme and token styles remain active. `StandProvider` sets the background with a CSS rule, so an existing inline background style can take precedence.

Font options are independent of `includeStandCss`:

```tsx
<StandProvider
	includeGuardianHeadlineFont
	includeGuardianTextEgyptianFont
	includeIconsFont="rounded"
>
	{/* Your application */}
</StandProvider>
```

Set `includeOpenSansFont={false}` and `includeIconsFont={false}` to manage those fonts yourself.

### Customisation

We recommend using one of the colour schemes included with the `StandProvider`. To customise an individual component, use its `theme` prop where available. Pass a partial theme containing only the tokens you want to change; the component merges it with its default theme. For example:

```tsx
import { semantic } from '@guardian/stand';
import { Button } from '@guardian/stand/Button';
import type { ButtonTheme } from '@guardian/stand/Button';

const buttonTheme: ButtonTheme = {
	primary: {
		shared: {
			backgroundColor: semantic.colors.fill.coolPurpleWeak,
			color: semantic.colors.text.coolPurple,
			hover: { backgroundColor: semantic.colors.fill.coolPurpleWeakHover },
			active: { backgroundColor: semantic.colors.fill.coolPurpleWeakPressed },
		},
	},
};

<Button theme={buttonTheme}>Save</Button>;
```

See each component's documentation and type definitions for its supported theme tokens and examples. For layout, prefer wrapping the component in a container and styling that container.

Use `dangerouslyOverrideCss` only when the `theme` prop cannot meet your needs and a wrapping the component in a container element cannot be used to manage the layout. CSS overrides can break design system conventions and make components harder to maintain; raise their use with the [P&E Design Systems team](https://chat.google.com/room/AAAAmwSkXk8). See the [CSS override decision record](./?path=/docs/architecture-decision-records--docs#make-arbitrary-css-overrides-an-explicit-escape-hatch) for more detail.

If you need a new colour scheme, reach out to the Design Systems team.

### Non-React usage

**My project doesn't (or can't) use React, Emotion, or TypeScript:**

You can still use design tokens and styles from the Tools Design System. Import [CSS variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) and/or JS design tokens directly from the package. Every component has a "Custom Component Build" section in its documentation showing how to do this.

Without the `StandProvider`, load the token stylesheet. The default theme is blue; set attributes on the HTML root to choose other settings:

```css
@import '@guardian/stand/stand.css';
```

```html
<html data-stand-theme="blue" data-stand-mode="light"></html>
```

Omit `data-stand-mode` to follow the system colour scheme, or set it to `dark`. Set `data-stand-typography="compact"` for compact typography; the default is `normal`. Without the provider, configure any reset, fonts, and root colours your application needs.

To apply different tokens within a DOM subtree, set all three theme attributes on a local scope:

```html
<div
	data-stand-local-scope
	data-stand-theme="teal"
	data-stand-mode="dark"
	data-stand-typography="compact"
>
	<!-- Content using Stand tokens -->
</div>
```

Use `data-stand-mode="system"` on a local scope to follow the system colour scheme. Scopes can be nested; provide all three attributes on each scope rather than relying on their inheritance. This scopes tokens, not global resets, fonts, background or text colour.

Import Terrazzo tokens from the package root:

```ts
import { base, component, semantic } from '@guardian/stand';

const buttonTokens = component.button;
```

These token objects replace the individual `componentX`, `baseX` and `semanticX` exports and use CSS-variable references rather than resolved values. CSS custom properties use the `--stand-` prefix. See the [Design Tokens documentation](https://guardian.github.io/stand/?path=/docs/design-tokens--docs) for local overrides.

**My project doesn't use JavaScript at all:**

You can import CSS variables from the package, provided your build process supports importing CSS from `node_modules`. See the "Custom Component Build" section in each component's documentation. Not every component supports an interactive custom build, but the CSS variables are available if you only need the styles.

### Fonts

The `StandProvider` includes **Open Sans** by default. Most applications also need **Guardian Headline**; enable it with `includeGuardianHeadlineFont`. Enable **Guardian Text Egyptian** with `includeGuardianTextEgyptianFont` if you use the `article-body-*` typography tokens. Font files are hosted on the Guardian CDN.

If you don't use the `StandProvider`, or set `includeOpenSansFont={false}`, you can load Open Sans with CSS `@import`, an HTML `<link>`, or from the package if your bundler supports CSS imports:

```css
@import url('https://assets.guim.co.uk/fonts/open-sans/OpenSans.css');
```

```html
<link
	rel="stylesheet"
	href="https://assets.guim.co.uk/fonts/open-sans/OpenSans.css"
/>
```

```ts
import '@guardian/stand/fonts/OpenSans.css';
```

The design system only uses the bold (700) weight of Guardian Headline:

```css
@font-face {
	font-family: 'GH Guardian Headline';
	src: url('https://assets.guim.co.uk/static/frontend/fonts/guardian-headline/full-not-hinted/GHGuardianHeadline-Bold.woff2')
		format('woff2');
	font-weight: 700;
	font-style: normal;
	font-display: swap;
}
```

For the Guardian Text Egyptian `@font-face` declarations and other options, see the [Semantic Typography](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-semantic-typography--docs) documentation and the [guardian/fonts](https://github.com/guardian/fonts) repo.

### Icons

Components that take a `symbol` or string `icon` prop use the [Material Symbols](https://developers.google.com/fonts/docs/material_symbols) font, which is hosted on the Guardian CDN. The `StandProvider` includes the Outlined style by default; use `includeIconsFont="rounded"` or `includeIconsFont="sharp"` for another style, or `includeIconsFont={false}` to provide it yourself. Without the `StandProvider`, you can load the recommended Outlined style:

```css
@import url('https://assets.guim.co.uk/fonts/material-symbols/MaterialSymbolsOutlined.css');
```

```html
<link
	rel="stylesheet"
	href="https://assets.guim.co.uk/fonts/material-symbols/MaterialSymbolsOutlined.css"
/>
```

```ts
import '@guardian/stand/fonts/MaterialSymbolsOutlined.css';
```

Rounded and Sharp styles are also available. For those, and for using SVG icons instead, see the [Icon](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-components-icon--docs) documentation.

## Contributing

See the [Contributing guidelines](https://guardian.github.io/stand/?path=/docs/contributing--docs) for guidelines on contributing to this project. Project setup and common tasks are listed below.

## Getting Started

> If you are looking to **use Stand in your project**, see the [Tools Design System](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-introduction--docs) or [Shareable non-Design System Components](https://guardian.github.io/stand/?path=/docs/stand-shareable-non-design-system-components-introduction--docs) documentation for installation and usage instructions.

The following steps are for **developing the Stand library itself**.

1. **Install the development tools:** Install [mise](https://mise.jdx.dev/getting-started.html), then from the project root run:

   ```bash
   mise install
   ```

   Mise reads the Node version from `.nvmrc` and the pnpm version from the `packageManager` field in `package.json`, as CI does. Activate mise in your shell as described in its [installation guide](https://mise.jdx.dev/getting-started.html#activate-mise), or prefix commands with `mise exec --` (for example, `mise exec -- pnpm install`).

2. **Install dependencies:**

   ```bash
   # With pnpm
   pnpm install
   ```

3. **Run Storybook**: Most development is done within Storybook, which provides a live environment for building and testing components in isolation:

   ```bash
   pnpm storybook
   ```

   This will start Storybook at `http://localhost:6007`. See the [contributing guidelines](https://guardian.github.io/stand/?path=/docs/contributing--docs) for how to add new components and stories.

4. **Build** the package for publishing:

   ```bash
   pnpm build
   ```

   To regenerate Terrazzo design token outputs after changing any token files (see [Design Tokens and Terrazzo](#design-tokens-and-terrazzo)):

   ```bash
   pnpm build-terrazzo
   ```

5. **Test:**

   ```bash
   pnpm test                 # unit tests (Jest)
   pnpm test:e2e             # end-to-end tests (Playwright)
   pnpm test:react-matrix    # compatibility matrix tests (see Compatibility)
   pnpm tsc                  # TypeScript type checking
   pnpm tsc6                 # TypeScript 6 type checking
   pnpm lint                 # lint (pnpm lint:fix to auto-fix)
   pnpm format:check         # formatting check (pnpm format:fix to auto-fix)
   ```

## Design Tokens and Terrazzo

The [Design Tokens](https://www.w3.org/community/design-tokens/) specification provides standards upon which products and design tools can rely for sharing stylistic pieces of a design system at scale.

The project uses [Terrazzo](https://terrazzo.app/) to generate CSS and TypeScript token outputs from `src/terrazzo/tokens/`.

The shared Tools Design System tokens under `src/terrazzo/tokens/studio/`, including base, semantic, component, theme, mode, and typography tokens, are managed in [Tokens Studio](https://tokens.studio/). Local component tokens are maintained in `src/terrazzo/tokens/local/component/`; after a component is verified, the design systems team moves its tokens to Tokens Studio and removes the local token file.

To change Tokens Studio-managed tokens, liaise with the design systems team.

For a local pull, use the [Tokens Studio CLI](https://documentation-v2.tokens.studio/cli/overview.html) from the project root, then regenerate the Terrazzo outputs:

```bash
studio tokens pull
pnpm build-terrazzo
```

Review pulled source and generated output changes before committing. Do not edit the managed files directly or pull tokens from Figma variables. For locally maintained token JSON, make changes in the project and regenerate the Terrazzo outputs:

```bash
pnpm build-terrazzo
```

See the [Design Tokens documentation](https://guardian.github.io/stand/?path=/docs/design-tokens--docs) for more details on token usage, ownership, and generated outputs.

## Compatibility

See the `peerDependencies` in `package.json` for compatible versions of React and other dependencies.

Version sets for matrix testing live in `./scripts/deps-matrix-versions.json`. The test script `./scripts/test-deps-matrix.sh` reads this file first, then applies any environment overrides. Precedence is:

1. Explicit env var (e.g. `REACT_VERSIONS="18.0.0 19.0.0"`)
2. Value from `deps-matrix-versions.json`

All four variables (`REACT_VERSIONS`, `EMOTION_VERSIONS`, `TS_VERSIONS`, `RAC_VERSIONS`) must be defined after loading; otherwise the script exits with an error.

Matrix generation in CI uses the same JSON file in the workflow `../.github/workflows/stand-component-library-deps-matrix.yml` to ensure consistency.

### Updating Supported Versions

1. Edit `./scripts/deps-matrix-versions.json` with new versions.
2. Run the matrix test locally:
   ```bash
   ./scripts/test-deps-matrix.sh
   ```
3. (Optional) Narrow the matrix with overrides:
   ```bash
   REACT_VERSIONS="18.0.0" EMOTION_VERSIONS="11.14.0" TS_VERSIONS="5.1" ./scripts/test-deps-matrix.sh
   ```
4. Review results (table output and any failures). Fix issues or adjust code.
5. Update `peerDependencies` in `package.json` to reflect the new minimum/tested range.
6. Open a PR, the CI pipeline will comment with the compatibility matrix.

### Tips

- Keep versions in ascending order for readability.
- Remove deprecated versions only after confirming no downstream tool depends on them.
- Add a new version first, then run the matrix, then adjust `peerDependencies` once green.
- Changes to `peerDependencies` are always a breaking change, as per our [recommendations](https://github.com/guardian/recommendations/blob/main/npm-packages.md#changes-to-peerdependencies-ranges-are-breaking).

## Documentation Site Map

- [Getting Started](https://guardian.github.io/stand/?path=/docs/getting-started--docs)
- [Contributing](https://guardian.github.io/stand/?path=/docs/contributing--docs)
- [Tools Design System Introduction](https://guardian.github.io/stand/?path=/docs/stand-tools-design-system-introduction--docs)
- [Shareable non-Design System Components Introduction](https://guardian.github.io/stand/?path=/docs/stand-shareable-non-design-system-components-introduction--docs)
- [Design Tokens](https://guardian.github.io/stand/?path=/docs/design-tokens--docs)
- [Architecture Decision Records](https://guardian.github.io/stand/?path=/docs/architecture-decision-records--docs)
- [Changelog](https://guardian.github.io/stand/?path=/docs/changelog--docs)
- [Vision](https://guardian.github.io/stand/?path=/docs/vision--docs)
