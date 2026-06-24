## 2026-06-24 - Transitive Dependency Hardening

**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies, including RCE in `serialize-javascript` (GHSA-5c6j-r48x-rmvq), Path Traversal in `fast-uri` (GHSA-q3j6-qgpj-74h6), and RCE/DoS in `react-router` (GHSA-49rj-9fvp-4h2h).

**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between Vite 8 and `vite-plugin-pwa` 1.2.0. Manual `overrides` in `package.json` combined with the `--legacy-peer-deps` flag are necessary to surgically enforce secure versions of nested dependencies without breaking top-level compatibility.

**Prevention:** Regularly audit dependencies and use the `overrides` field to patch transitive vulnerabilities that aren't resolved by direct dependency updates. Maintain strict version pinning for critical build tools like `@babel/core` when working with PWA plugins that have narrow version requirements.
