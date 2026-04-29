## 2025-05-14 - Dependency Vulnerability Remediation
**Vulnerability:** Moderate XSS in `postcss` (<8.5.10) and High RCE/DoS in `serialize-javascript` (<=7.0.4).
**Learning:** Even with a clean initial project, transitive dependencies (like those from `vite-plugin-pwa`) can introduce significant risks. `serialize-javascript` was pulled in through `workbox-build` and `@rollup/plugin-terser`.
**Prevention:** Regular `npm audit` scans and using the `overrides` field in `package.json` to force secure versions of transitive dependencies without waiting for parent package updates.
