---
'@guardian/stand': minor
---

HtmlPreview, HtmlPreviewLoader: add a `blockLinks` prop (default `true`) that stops clicks and middle clicks on links inside the preview iframe from navigating it, which previously replaced the previewed content. This is a behaviour change: links in previews no longer navigate by default. Pass `blockLinks={false}` to restore the previous behaviour. Link blocking does not work in Safari/WebKit.
