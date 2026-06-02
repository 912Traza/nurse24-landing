## 2025-05-15 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (CVE-2024-47764, CVE-2024-51733, CVE-2025-27312) in transitive dependencies including `serialize-javascript`, `fast-uri`, and `@babel/plugin-transform-modules-systemjs`.
**Learning:** Standard `npm audit fix` often fails in this environment due to strict peer dependency constraints (e.g., `vite-plugin-pwa` vs `vite`). Manual `overrides` in `package.json` are necessary to force secure versions without causing a cascade of breaking major upgrades.
**Prevention:** Regularly audit dependencies and use the `overrides` field for surgical security patches to deep transitive dependencies that aren't updated by direct dependency bumps.
