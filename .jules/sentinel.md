# Sentinel Journal - Critical Security Learnings

## 2026-06-03 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, Path Traversal, DoS) were present in transitive dependencies like `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** Standard `npm audit fix` often fails or introduces breaking changes in complex PWA/Vite setups due to peer dependency conflicts (e.g., between `vite-plugin-pwa` and `vite`).
**Prevention:** Use the `overrides` field in `package.json` for surgical hardening of transitive dependencies. This allows forcing secure versions without waiting for upstream package updates or risking major version breaks.
