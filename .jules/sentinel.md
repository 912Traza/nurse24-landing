# Sentinel Journal - Critical Security Learnings

## 2026-06-12 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (e.g., `serialize-javascript`, `fast-uri`, `@babel/plugin-transform-modules-systemjs`) that standard `npm audit fix` may not resolve due to complex peer dependency trees in PWA projects.
**Learning:** Manual `overrides` in `package.json` provide a surgical way to force secure versions of transitive dependencies without breaking top-level package compatibility.
**Prevention:** Regularly audit dependencies and use `overrides` or `resolutions` to explicitly pin secure versions of vulnerable sub-dependencies when direct updates are blocked.
