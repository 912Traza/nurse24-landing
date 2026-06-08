## 2026-06-07 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, DoS, XSS) were present in transitive dependencies like `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** `npm audit fix` often fails in complex PWA projects due to peer dependency conflicts (e.g., between `vite-plugin-pwa` and `vite`). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking top-level dependencies.
**Prevention:** Regularly audit dependencies and use the `overrides` field for forced remediation of transitive risks that aren't resolved by standard updates.
