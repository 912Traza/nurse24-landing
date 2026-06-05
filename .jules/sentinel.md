## 2026-06-03 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (CVE-2024-47764, CVE-2024-51733, CVE-2025-27312) in transitive dependencies including `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** Standard `npm audit fix` often fails in this repository due to complex peer dependency conflicts between `vite-plugin-pwa` and newer `vite` versions. Manual `overrides` in `package.json` provide a more stable and surgical way to force secure versions without causing major breaking upgrades.
**Prevention:** Regularly scan with `npm audit` and prefer surgical `overrides` for transitive dependencies while keeping direct dependencies updated. Use `--legacy-peer-deps` during installation to manage known PWA plugin conflicts safely.
