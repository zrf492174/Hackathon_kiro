# Design: Accessibility and safe mode

- src/core/settings.ts, src/a11y/reducedMotion.ts, src/a11y/focus.ts. Settings become data attributes on the root element.
- Verified by tests/e2e/site.spec.ts with @axe-core/playwright.
