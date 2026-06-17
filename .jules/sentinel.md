## 2026-06-17 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs) and direct dependencies (react-router-dom, vite, postcss).
**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between Vite 8 and vite-plugin-pwa. Using the `overrides` field in `package.json` provides a surgical way to force secure versions of deep-nested dependencies when automatic resolution fails.
**Prevention:** Regularly audit the dependency tree and use the `overrides` field to patch transitive vulnerabilities that aren't resolved by direct dependency updates, especially in projects with complex peer dependency constraints.
