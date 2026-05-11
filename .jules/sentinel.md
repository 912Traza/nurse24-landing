## 2025-05-14 - Dependency Vulnerability Patching with Overrides
**Vulnerability:** Transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs) had high-severity vulnerabilities (RCE, Path Traversal, Host Confusion, Arbitrary Code Generation).
**Learning:** In a complex PWA setup with Vite and Workbox, many security vulnerabilities reside in deeply nested transitive dependencies that standard `npm update` may not reach due to peer dependency constraints or fixed version ranges in plugins.
**Prevention:** Use the `overrides` field in `package.json` to surgically enforce secure versions of transitive dependencies without forcing breaking changes on top-level plugins. Always run `npm audit` after installation to verify the fix.
