## 2025-05-15 - Transitive Dependency Vulnerabilities in PWA Plugins

**Vulnerability:** Moderate (XSS) in `postcss` and High (RCE/DoS) in `serialize-javascript` (via `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser`).

**Learning:** Direct dependencies like `vite-plugin-pwa` can bring in vulnerable transitive dependencies like `serialize-javascript`. Standard `npm audit fix` might suggest breaking changes that are unnecessary if the vulnerability can be patched via surgical overrides.

**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies without forcing major upgrades of top-level plugins.
