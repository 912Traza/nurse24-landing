## 2026-07-05 - [Transitive Dependency Hardening]
**Vulnerability:** Multiple high-severity vulnerabilities (RCE in `serialize-javascript` and `react-router`, Path Traversal in `fast-uri`, DoS in `js-yaml`) were found in transitive dependencies.
**Learning:** `npm audit fix` was unable to resolve these due to peer dependency conflicts between Vite 8 and `vite-plugin-pwa`. Manual `overrides` in `package.json` are required to force secure versions of deeply nested dependencies in this project's environment.
**Prevention:** Regularly audit dependencies and use the `overrides` (or `resolutions` in yarn/pnpm) field to pin secure versions when top-level updates are blocked by peer dependency constraints.
