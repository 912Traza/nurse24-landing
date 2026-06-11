## 2026-06-08 - Transitive Dependency Hardening
**Vulnerability:** High-severity vulnerabilities (RCE, path traversal) in transitive dependencies (serialize-javascript, fast-uri, react-router).
**Learning:** Standard `npm audit fix` can be insufficient or too aggressive for PWA projects with complex peer dependencies. Manual `overrides` in `package.json` provide surgical precision for security patching without breaking main package compatibility.
**Prevention:** Regularly audit transitive dependencies and use the `overrides` field in `package.json` to force secure versions of nested packages that aren't directly managed.
