# Sentinel Journal

## 2026-06-07 - Transitive Dependency Hardening
**Vulnerability:** Deeply nested dependencies (serialize-javascript, fast-uri, etc.) with high-severity RCE and path traversal vulnerabilities.
**Learning:** Standard `npm audit fix` can be insufficient or too aggressive for PWA projects with complex peer dependencies. Manual `overrides` in `package.json` provide surgical precision for security patching without breaking main package compatibility.
**Prevention:** Regularly scan with `npm audit` and use `overrides` for transitive dependencies that cannot be updated via top-level package bumps.
