## 2025-05-14 - Dependency Vulnerability Remediation
**Vulnerability:** Moderate and High severity vulnerabilities in `postcss` (XSS) and `serialize-javascript` (RCE/DoS) via transitive dependencies.
**Learning:** Even when top-level dependencies are kept up to date, transitive dependencies can lag behind. In this case, `vite-plugin-pwa` was pulling in a vulnerable version of `serialize-javascript` via `@rollup/plugin-terser`.
**Prevention:** Use the `overrides` field in `package.json` to force secure versions of transitive dependencies when the parent package hasn't updated its requirements yet. Regularly run `npm audit` to catch these issues.
