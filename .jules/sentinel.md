# Sentinel Journal - Jules Health PWA

This journal records critical security learnings for the Jules Health PWA project.

## 2026-06-08 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (RCE in react-router and serialize-javascript, Path Traversal in fast-uri, XSS in postcss).
**Learning:** `npm audit fix` can be insufficient or too aggressive for PWA projects with complex peer dependencies. Manual `overrides` provide surgical precision for security patching without breaking main package compatibility.
**Prevention:** Regularly scan with `npm audit` and use the `overrides` field in `package.json` to force secure versions of transitive dependencies that aren't updated by top-level package maintainers.
