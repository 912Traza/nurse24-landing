## 2026-07-04 - Transitive Dependency Hardening and CSP Enhancement
**Vulnerability:** Multiple high and moderate severity vulnerabilities in transitive dependencies (RCE in serialize-javascript, Path Traversal in fast-uri, DoS in react-router and js-yaml) and lack of XSS defense-in-depth.
**Learning:** Top-level updates (Vite 8, React Router 7) often leave vulnerable transitive dependencies due to conservative peer dependency ranges. Manual `overrides` in `package.json` are necessary for a deterministic security posture.
**Prevention:** Regularly run `npm audit` and use the `overrides` field to force secure versions of nested dependencies that `npm audit fix` cannot resolve due to peer conflicts.
