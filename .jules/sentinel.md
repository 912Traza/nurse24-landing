## 2025-05-01 - [Surgical Dependency Overrides]
**Vulnerability:** Transitive dependencies (like `serialize-javascript`) with RCE/DoS vulnerabilities (CVE-2024-52562/3).
**Learning:** Using `npm audit fix --force` can cause breaking changes in top-level plugins (e.g., downgrading `vite-plugin-pwa`). The `overrides` field in `package.json` allows for targeted security updates of transitive dependencies without affecting peer dependencies or causing regressions in unrelated tools.
**Prevention:** Always check if a transitive vulnerability can be resolved via `overrides` before resorting to `--force` fixes that might destabilize the project's build pipeline.
