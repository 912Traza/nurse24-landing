## 2025-05-15 - Transitive Dependency Hardening
**Vulnerability:** Multiple high and moderate severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs, postcss, brace-expansion).
**Learning:** `npm audit fix` can sometimes fail or cause unwanted major upgrades due to peer dependency conflicts (e.g., between `vite-plugin-pwa` and `vite`). Manual `overrides` in `package.json` provide a more surgical way to enforce secure versions of transitive dependencies without breaking the dependency tree.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to pin secure versions of transitive dependencies that are not updated by top-level package upgrades.
