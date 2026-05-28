## 2025-05-15 - Dependency Vulnerability Remediation in React-Vite PWA

**Vulnerability:** Several high and moderate severity vulnerabilities were identified in transitive dependencies, including RCE in `serialize-javascript` (CVE-2024-47764), path traversal/host confusion in `fast-uri` (CVE-2024-51733), and XSS in `postcss` (CVE-2025-27312).

**Learning:** Standard `npm audit fix` can fail or be ineffective for transitive dependencies when peer dependency conflicts exist (e.g., between `vite` and `vite-plugin-pwa`). Manual overrides in `package.json` provide a surgical way to enforce secure versions without necessitating broad, potentially breaking upgrades of top-level packages.

**Prevention:** Regularly run `npm audit` and utilize the `overrides` field in `package.json` to pin secure versions of transitive dependencies. Monitor security advisories for core build tools like PostCSS and Babel, as they often have a large attack surface despite being dev dependencies.
