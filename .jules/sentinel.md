## 2025-05-15 - Supply Chain Hardening via Overrides

**Vulnerability:** High-severity RCE/DoS in `serialize-javascript` (transitive via `vite-plugin-pwa`) and XSS in `postcss`.

**Learning:** Upgrading `vite-plugin-pwa` to fix `serialize-javascript` would have required a breaking change (v0.19.8 to v0.20+), which might affect stable builds. Using the `overrides` field in `package.json` allows for a surgical security fix of the transitive dependency while keeping the top-level plugin version stable. Additionally, upgrading `serialize-javascript` to v7+ requires Node.js 20+.

**Prevention:** Regularly audit transitive dependencies and use `overrides` or `resolutions` to force secure versions when top-level updates are too risky or not yet available. Always verify that environment (Node version) supports the upgraded package.
