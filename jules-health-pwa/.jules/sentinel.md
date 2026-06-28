## 2026-06-27 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities including RCE in `serialize-javascript` (GHSA-5c6j-r48x-rmvq), Path Traversal in `fast-uri` (GHSA-q3j6-qgpj-74h6), and RCE/DoS in `react-router` (GHSA-49rj-9fvp-4h2h).
**Learning:** `npm audit fix` can be insufficient for PWA projects with complex peer dependencies (like Vite 8 and `vite-plugin-pwa`). Manual `overrides` provide surgical precision for security patching without breaking compatibility.
**Prevention:** Regularly scan dependencies with `npm audit` and enforce secure versions of transitive dependencies using the `overrides` field in `package.json`.
