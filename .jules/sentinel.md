## 2026-05-01 - Dependency vulnerability resolution with overrides
**Vulnerability:** CVE-2024-51080 (XSS in PostCSS) and CVE-2024-52562/CVE-2024-52563 (RCE/DoS in serialize-javascript).
**Learning:** `npm audit fix --force` suggested breaking changes (downgrading `vite-plugin-pwa`). Using the `overrides` field in `package.json` allows for surgical updates of transitive dependencies without forcing breaking changes on direct dependencies. Also, learned that npm `overrides` do not support non-standard keys like `// Security Note` at the root of the `overrides` object, causing `EOVERRIDE` errors.
**Prevention:** Use `overrides` for transitive dependency security fixes to maintain stability. Keep `overrides` strictly to package names and versions.
