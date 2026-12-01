---
'@guardian/stand': minor
---

`HtmlPreview` / `HtmlPreviewLoader` now render only the preview panel, matching the updated Figma design.

- The `title` prop no longer renders a heading above the preview. It is now an optional `string` (default `'preview'`) used as the accessible title of the preview iframe. Headings, descriptions and actions above the preview are now the responsibility of the consuming application.
- The `previewFrame` theme tokens (and the matching `--component-html-preview-loader-preview-frame-*` CSS variables) have been removed. The container's new `borderColor`, `borderStyle`, `borderWidth` and `gap` tokens, together with its `padding*` tokens, now style the single bordered preview panel. The default `padding*` values have changed.
- Width switching now uses a `SegmentedControl` (labels such as `320`, `375`, without `px`) instead of radio buttons. The control sits above the iframe and is pinned to the right of the panel, with the iframe centred beneath it. Frames wider than the panel scroll horizontally. The control is still hidden when `widthOptions` is `[]`.
- `minHeight` now sets the minimum height of the whole panel rather than the preview frame.
- `defaultWidth` now defaults to `650` (previously `425`). `widthOptions` still defaults to `[320, 375, 425, 650]`.
