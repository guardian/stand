---
'@guardian/stand': major
---

BREAKING CHANGE: `HtmlPreview` / `HtmlPreviewLoader` now render only the preview panel.

- The `title` prop has been removed. Headings, descriptions and actions above the preview are now the responsibility of the consuming application.
- The `previewFrame` theme tokens have been removed. The container's `border*`, `padding*` and `gap` tokens now style the bordered preview panel.
- Width switching now uses a `SegmentedControl` (labels such as `320`, `375`) instead of radio buttons. The control is right-aligned with the centred preview iframe and moves with it when the width changes.
- `widthOptions` still defaults to `[320, 375, 425, 650]`, but `defaultWidth` now defaults to `650` (previously `425`).
