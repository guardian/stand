# Why use Terrazzo for design tokens?

Date: December 2026

## Status

Accepted

## Context

Stand needs to turn design tokens into assets that can be used by React components and by applications using CSS without React. The tokens describe reusable design decisions at base, semantic and component levels. Some are managed in Tokens Studio; others are maintained in this repository.

Stand previously used Style Dictionary to generate token values. We want to use DTCG-formatted tokens and a resolver, preserve relationships between tokens in CSS, and make the same design decisions available to JavaScript and TypeScript consumers. We also want to enable theming and dynamic token resolution in both CSS and JavaScript contexts.

This decision is informed by [Pulse's Terrazzo decision record](https://github.com/guardian/csnx/blob/main/libs/%40guardian/pulse/docs/decision-records/2026-08-why-terrazzo.md).

## Options

- Continue with Style Dictionary
  - An established, extensible tool with broad platform support and existing Stand configuration
  - Extremely extensible with support for custom transforms and formats
  - Continuing would require us to maintain our existing transforms and output configuration as our token format and needs evolve
- Use Terrazzo
  - Built from the ground up to support the DTCG token specification and has full support for the 2025.10 specification and the [resolver module](https://www.designtokens.org/tr/2025.10/resolver/)
  - Easily extensible via modern plugin architecture
  - Supports multiple technologies and platforms out of the box
  - Outputs references rather than raw values when generating custom properties, making it easier to handle modes and theming
  - Can import variables and styles from Figma
  - Includes token linting to help catch errors and ensure consistency
  - Relatively new project and not as widely used as Style Dictionary so fewer resources and examples
- Export directly from Tokens Studio
  - Can produce CSS and JavaScript without a separate token processor
  - Offers less control over outputs and needs to accommodate locally maintained tokens as well as shared tokens
- Build and maintain our own processor
  - Offers control over the generated outputs
  - Adds ongoing maintenance and requires us to implement token resolution and validation ourselves

## Decision

Use [Terrazzo](https://terrazzo.app/) to process Stand's token sources. The resolver combines base, semantic and component token sets, and the build generates a CSS stylesheet and JavaScript token objects with TypeScript declarations. Publish the stylesheet as `@guardian/stand/stand.css` and export the `base`, `semantic` and `component` objects from the package root.

## Theming

Terrazzo preserves token relationships as CSS custom-property references. For example, Stand's primary button background refers to the semantic accent fill, which in turn refers to a base colour. Components use the component-level variable, rather than a fixed colour. Generated JavaScript token values also reference those variables, so they can be used in CSS-in-JS without baking in a particular theme.

[Pulse's resolver](https://github.com/guardian/csnx/blob/main/libs/%40guardian/pulse/src/pulse.resolver.json) shows how Terrazzo can go further: it defines independent `theme` and `mode` modifiers, their available contexts and defaults, and their resolution order. Pulse's [CSS plugin configuration](https://github.com/guardian/csnx/blob/main/libs/%40guardian/pulse/terrazzo.config.ts) selects contexts through permutations and chooses which tokens and CSS selectors to emit. For its current core tokens, Pulse generates theme-specific declarations under selectors such as `[data-pulse-core-theme="sport"]`, and light and dark mode declarations using `:root` and a `prefers-color-scheme` media query respectively. Its theme list must be kept in sync with the resolver.

We're implementing an equivalent system for Stand, defining our own theme and mode contexts, their defaults, and resolution order, and configuring CSS permutations to generate the appropriate declarations for each context.

## Consequences

- Consumers must load the stylesheet, including when using Stand's React components, so that CSS-variable references resolve, we'll be providing a helper `Provider` component to wrap the application and supply the necessary context
- Token values exported to JavaScript refer to CSS variables rather than resolved values. Code requiring numeric or resolved values needs a different approach; media-query helpers use fixed numeric breakpoints
- CSS references preserve relationships between tokens and provide a foundation for theming, without requiring applications to use React
- Contributors must regenerate and commit the Terrazzo outputs when token sources change. The build validates tokens using configured lint rules
- Terrazzo is an additional dependency, and its plugins and generated outputs need maintenance. Stand currently transforms Tokens Studio `text` types into `string` when loading sources because terrazzo does not apply that transform automatically
- Existing consumers must migrate to using the new CSS-variable-based token exports and update any affected theme overrides accordingly. The major-release changeset documents the migration.
