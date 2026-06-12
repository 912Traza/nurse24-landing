## 2026-06-12 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, Path Traversal, DoS) in transitive dependencies like `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** Standard `npm audit fix` can fail due to complex peer dependency conflicts (e.g., between `vite@8` and `vite-plugin-pwa@1.2.0`). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking main package compatibility.
**Prevention:** Regularly audit dependencies and use the `overrides` field (for npm) or `resolutions` (for yarn/pnpm) to remediate transitive risks that direct updates cannot reach.
