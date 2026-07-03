## 2026-07-03 - [Dependency Hardening and CSP Implementation]
**Vulnerability:** Multiple high-severity transitive vulnerabilities (RCE in react-router/serialize-javascript, Path Traversal in fast-uri, etc.) and potential XSS risks.
**Learning:** Manual `overrides` in `package.json` are essential for securing deep transitive dependencies when `npm audit fix` is blocked by peer dependency conflicts (e.g., Vite 8 vs. vite-plugin-pwa). Pinned versions are preferred over ranges in `overrides` to ensure deterministic security posture.
**Prevention:** Regularly audit transitive dependencies and use `overrides` to enforce secure versions. Implement a restrictive CSP early in development to provide defense-in-depth against injection attacks.
