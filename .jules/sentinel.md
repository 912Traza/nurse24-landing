## 2026-06-07 - Transitive Dependency Hardening
**Vulnerability:** High-severity RCE, DoS, Path Traversal, and XSS vulnerabilities in transitive dependencies (`serialize-javascript`, `fast-uri`, `react-router`, `postcss`).
**Learning:** Standard `npm audit fix` can fail due to complex peer dependency trees in Vite/PWA projects. Manually surgical `overrides` in `package.json` are more effective for forcing secure versions of deep dependencies.
**Prevention:** Regularly scan for transitive vulnerabilities and use `overrides` to pin secure versions of sub-dependencies while maintaining compatibility with top-level build tools.
