## 2026-04-27 - Resolved High Severity Dependency Vulnerabilities
**Vulnerability:** Moderate (XSS) in `postcss` and High (RCE/DoS) in `serialize-javascript`.
**Learning:** Even if a package isn't a direct dependency, it can be brought in by others (like `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser` -> `serialize-javascript`).
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to force secure versions of transitive dependencies when direct updates aren't available.
