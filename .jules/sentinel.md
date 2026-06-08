# Sentinel Journal - Jules Health PWA

## 2026-06-08 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (RCE in `serialize-javascript`, path traversal in `fast-uri`, RCE in `react-router`).
**Learning:** Standard `npm audit fix` can be insufficient or too aggressive for PWA projects with complex peer dependencies. Manual `overrides` in `package.json` provide surgical precision for security patching.
**Prevention:** Regularly audit dependencies and use `overrides` to pin secure versions of sub-dependencies without breaking main package compatibility.
