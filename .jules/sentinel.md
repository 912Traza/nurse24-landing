# Sentinel Journal

This journal documents critical security learnings for the Jules Health PWA project.

## 2026-06-03 - Transitive Dependency Hardening
**Vulnerability:** Transitive dependencies (e.g., `serialize-javascript`, `fast-uri`, `react-router`) with critical and high severity vulnerabilities including RCE, Path Traversal, and DoS.
**Learning:** Standard `npm audit fix` may not resolve vulnerabilities in transitive dependencies if they are locked by other packages or if peer dependency conflicts exist (like `vite-plugin-pwa` vs `vite`). Manual `overrides` in `package.json` are more reliable for forcing secure versions of these dependencies.
**Prevention:** Regularly audit dependencies and use the `overrides` field in `package.json` to pin secure versions of transitive dependencies that aren't being updated by the root packages.
