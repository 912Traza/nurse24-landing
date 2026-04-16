# Sentinel Journal 🛡️

## 2025-05-15 - [CVE-2024-47872] RCE in serialize-javascript
**Vulnerability:** Serialize JavaScript was vulnerable to Remote Code Execution (RCE) via `RegExp.flags` and `Date.prototype.toISOString()`.
**Learning:** Transitive dependencies like `vite-plugin-pwa` -> `workbox-build` -> `@rollup/plugin-terser` can pull in vulnerable versions of `serialize-javascript`.
**Prevention:** Use the `overrides` field in `package.json` to force a secure version of critical transitive dependencies across the entire dependency tree.
