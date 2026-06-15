## 2026-06-15 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (CVE-2024-47764, CVE-2024-51733, CVE-2025-27312, etc.) including RCE and Path Traversal.
**Learning:** Standard `npm audit fix` may fail due to complex peer dependency conflicts (e.g., vite vs vite-plugin-pwa). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking main package compatibility.
**Prevention:** Regularly scan with `npm audit` and use `overrides` for transitive dependencies that cannot be updated directly through root package version increments.
