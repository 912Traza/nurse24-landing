# 🛡️ Sentinel Journal - Jules Health PWA

## 2025-07-02 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities were identified via `npm audit`, including:
- **RCE in `react-router`** (GHSA-49rj-9fvp-4h2h) via `turbo-stream`.
- **RCE in `serialize-javascript`** (GHSA-5c6j-r48x-rmvq) used by `workbox-build`.
- **Path Traversal in `fast-uri`** (GHSA-q3j6-qgpj-74h6) used by `ajv`.
- **XSS in `postcss`** (GHSA-qx2v-qp2m-jg93).
- **DoS in `js-yaml`** (GHSA-h67p-54hq-rp68).
- **Arbitrary File Read in `@babel/core`** (GHSA-4x5r-pxfx-6jf8).

**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between `vite` (v8) and `vite-plugin-pwa`. Transitive dependencies like `fast-uri` and `serialize-javascript` require explicit `overrides` to be patched without breaking the entire dependency tree.

**Prevention:** Use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when top-level updates are not sufficient or available. Always verify with `npm install --legacy-peer-deps` to handle inevitable peer conflicts in modern Vite/React ecosystems.
