---
name: create-component
description: Generate and complete a new Stand component using the repository scaffold, DTCG design tokens, React Aria, Figma design context, Storybook, sandbox, export, and release conventions. Use when adding a new component to @guardian/stand.
---

Use this skill when creating a new component for `@guardian/stand`.

## Goal

Create a complete, publishable component contribution rather than stopping at the generated scaffold. Keep the component consistent with existing Stand components, design tokens, public exports, Storybook documentation, and sandbox examples.

## Gather component context

Before scaffolding, ask the user for any missing context needed to make the component correctly:

- Component name, purpose, intended users, and whether it belongs in the Tools Design System or Shareable non-Design System Components. Follow [Choosing a collection](../../../CONTRIBUTING.md#choosing-a-collection): discuss core UI building blocks governed by the Tools Design System with the design system team; use the shareable collection for components reusable across two or more Guardian tools that do not need design system governance. If unsure, start in the shareable collection and flag placement for discussion.
- A Figma URL or node reference for the design, if one exists.
- The relevant React Aria component or API link, if the component maps to a React Aria pattern.
- Required sizes, states, variants, labels, icons, and interaction behavior.
- Any known usage constraints, peer dependencies, or related existing components to use as references.

Do not invent design or interaction requirements when this context is missing. If the user provides a Figma URL, load the Figma MCP server when needed and use its design context before implementation.

Collection membership and verification are separate. Tools Design System components may be awaiting review; design system verification is not required for the shareable collection. Inclusion in Stand, use of design tokens, or composition of design system components does not imply design system membership or verification.

## Confirm high-impact changes

Before making a large or cross-cutting change, go back to the user with the proposed scope and wait for confirmation. This includes adding or changing dependencies or peer dependency ranges, changing existing public APIs, introducing new shared design tokens, modifying existing components, changing package or release configuration, or refactoring code outside the new component. Explain the impact and relevant alternatives before proceeding.

Routine work within the new component's generated files, its documented tokens, stories, sandbox, entrypoint, and required package wiring can proceed once the component context is clear.

## Required workflow

1. Read the repository guidance before making changes:
   - Read `README.md` for installation, compatibility, token, and development commands.
   - Read `CONTRIBUTING.md` for Tools Design System versus Shareable non-Design System Components boundaries, generator follow-up steps, exports, accessibility, sandbox testing, and release requirements.
   - Treat both documents as the current repository conventions and reconcile any component-specific request with them before proceeding.

2. Run the generator:

   ```sh
   pnpm run create-component
   ```

   Enter the component name as separate words, such as `alert banner`. The generator creates the component folder, implementation templates, stories, MDX, sandbox, token source, and `src/<PascalName>.ts` entrypoint. It prints a follow-up checklist but does not update the resolver or build tokens.

3. Read the generated files and compare them with a nearby component of similar behavior. Do not assume the template's behavior, props, peer dependencies, or accessibility are sufficient.
   - The scaffold defaults to a Tools Design System story title; this is not approval or verification. Confirm the collection and update the story title and MDX metadata to match before publishing.

## Design-led component requests

When a component request names a React Aria primitive or includes a design reference, use that information as part of the implementation contract.

- Identify the matching React Aria component and read its API documentation before choosing the component's props, states, and interaction model.
- When a Figma URL is provided, load the Figma MCP server if it is not already available, then load the Figma design context before implementing the visual details. If the Figma MCP server cannot be loaded, tell the user that it is needed and do not guess at the design details. Treat the returned design as a reference to adapt to Stand's existing tokens and component patterns, not as a reason to bypass the repository's conventions.
- Capture the design requirements explicitly in the stories and tokens: sizes, supported states, selected or unselected values, disabled and focus states, and any icon or label behavior.
- Use existing Stand icon and typography patterns. For icon requirements such as Material Symbols, use the project's existing icon/font exports rather than adding a one-off icon implementation.
- Verify the design in Storybook at every documented size and state, including the React, CSS, and JavaScript sandbox examples where those examples are meaningful.

For example, a request for a ToggleSwitch based on the React Aria Switch component should include the React Aria Switch link, DTCG tokens under `src/terrazzo/tokens/local/component`, a component under `src/components`, complete types and styling, Storybook states for small/medium and on/off, and design validation against the supplied Figma reference.

4. Complete the component implementation:
   - Implement the real behavior, states, and keyboard interactions.
   - Use an appropriate `react-aria-components` primitive when the component represents a supported React Aria pattern.
   - Add accessible names, semantics, focus behavior, and announcements where applicable.
   - Add or update unit and interaction tests where the behavior warrants them.

5. Review peer dependencies in `src/<PascalName>.ts`:
   - Trace imports through helper components and utilities.
   - List the packages required by the implementation, including indirect React Aria, Emotion, ProseMirror, or date packages.
   - Keep the entrypoint helper comment accurate.
   - Remove the generated peer-dependency TODO reminder after verifying the list.
   - Keep CSS-only consumers documented as not requiring React peers when applicable.

6. Define and build design tokens:
   - New components start with local tokens in `src/terrazzo/tokens/local/component/<camelName>.json`. Keep tokens local for Shareable non-Design System Components and unverified Tools Design System components.
   - Add `{ "$ref": "./tokens/local/component/<camelName>.json" }` to `sets.component.sources` in `src/terrazzo/stand.resolver.json`, then run `pnpm run build-terrazzo`. The generated component theme will not type-check until its tokens are built.
   - Use semantic tokens to build Tools Design System UI. Do not use base tokens or hard-coded design values directly in UI; base tokens are the foundation for semantic tokens. Component tokens should reference semantic tokens.
   - If no semantic token fits the need, coordinate with the design systems team about adding one rather than using a base token or hard-coded value.
   - The shared files `base/base.json`, `semantic/semantic.json`, and `component/component.json` are managed in [Tokens Studio](https://tokens.studio/); do not edit them directly. Coordinate changes with the design systems team.
   - When an unverified Tools Design System component is verified, the design systems team moves its tokens into [Tokens Studio](https://tokens.studio/) and removes the local component token file.
   - For local token changes, run `pnpm run build-terrazzo` and review the generated CSS and TypeScript output.
   - The current manual [Tokens Studio CLI](https://documentation-v2.tokens.studio/cli/overview.html) update is `studio tokens pull` from the project root, run by the team after coordinating token changes. An automated workflow is planned; do not use the removed Figma variables pull workflow.

7. Complete the public entrypoint and package exports:
   - Use the existing uppercase subpath convention, such as `@guardian/stand/Button`.
   - Add the generated `src/<PascalName>.ts` entrypoint to `package.json` `exports` and `typesVersions`.
   - Verify the component's CSS variables are present in the combined `stand.css` output.
   - Verify its tokens are available through the root `component` object.
   - Do not expose internal implementation files as package entrypoints.

8. Complete documentation and examples:
   - Add or update the component MDX using the `update-component-mdx-file` skill.
   - Add or update the sandbox using the `update-component-sandbox-file` skill.
   - Include real props, states, and variants from the implementation and stories.
   - Use the matching Storybook title: `Stand/Tools Design System/Components/<Name>` or `Stand/Shareable non-Design System Components/<Name>`.
   - Include `MetaTable` near the component introduction. For a new, unverified Tools Design System component, use `<MetaTable designSystemTeamVerified={false} />`. Set verification to `true` only with evidence of design system team verification. For a shareable component, use `<MetaTable collection="Shareable non-Design System Components" />` without a verification flag.
   - Confirm the component appears in the relevant Storybook introduction page's automatically discovered component grid.
   - Ensure the MDX peer dependency section matches the implementation import chain.

9. Prepare the release:
   - Add a Changeset with `pnpm changeset` describing the user-facing change.
   - Review the generated changelog entry and migration implications.
   - Run the relevant Storybook, unit, E2E, typecheck, lint, formatting, build, and Knip checks.

10. Validate sandbox examples in Storybook when the canary workflow is available:

- The Changeset from the release preparation step is required before publishing a canary; the canary workflow needs it to create the snapshot version.
- If the branch can publish a canary and npm access is available, apply the repository's `🐥 Canaries` label to publish the branch snapshot to npm.
- Start Storybook against the snapshot:

  ```sh
  STORYBOOK_SANDBOX_STAND_VERSION=<version> pnpm run storybook
  ```

- Confirm React, CSS, and JavaScript examples render. For CSS and JavaScript examples, check styling similarity to the React version; functionality is not required.
- If the canary workflow or local npm access is unavailable, do not block the component on local sandbox verification. Use the available Storybook or CI checks instead and document the limitation in the PR.
- If a CSS or JavaScript sandbox is impractical, document that limitation and keep only the React example rather than adding an unrealistic example.

## Validation checklist

Before considering the component complete, verify:

- The component works with the supported React, Emotion, TypeScript, and React Aria versions.
- Peer dependencies and the entrypoint comment are accurate.
- Design-token source and generated outputs are committed and synchronized.
- Uppercase JavaScript exports, legacy `typesVersions`, CSS exports, and root token exports are correct.
- Stories cover the meaningful variants and edge cases.
- MDX props, peer dependencies, usage examples, and custom build examples match the implementation.
- Sandbox examples have been checked against a canary when available, or the inability to verify them locally is documented with the available alternative checks.
- The Changeset and release notes describe the public change.

Do not publish a component based only on the generated scaffold. The generator intentionally leaves package exports, root exports, behavior, accessibility, documentation quality, and release metadata for review.
