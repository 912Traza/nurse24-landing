## 2026-07-04 - [Transitive Dependency Hardening and CSP Enhancement]
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (RCE in react-router and serialize-javascript, Path Traversal in fast-uri, XSS in postcss).
**Learning:** Using the `overrides` field in `package.json` is effective for forcing secure versions of transitive dependencies when `npm audit fix` is insufficient. However, if a package is also a direct dependency (like `postcss`), its version in `devDependencies` must exactly match the pinned version in `overrides` to avoid `EOVERRIDE` conflicts.
**Prevention:** Regularly audit transitive dependencies and use `overrides` for precise control over the dependency tree. Combine with security headers like CSP in `index.html` for defense in depth.
