# Sentinel Journal - Jules Health PWA

## 2025-05-15 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (RCE in `react-router` and `serialize-javascript`, Path Traversal in `fast-uri`).
**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between Vite 8 and `vite-plugin-pwa`. Manual `overrides` provide a precise way to enforce secure versions without breaking top-level compatibility.
**Prevention:** Regularly audit dependencies and use `overrides` to bypass limitations in automated fix tools when peer dependency conflicts occur.
