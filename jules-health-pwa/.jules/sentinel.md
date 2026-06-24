## 2026-06-24 - Transitive Dependency Hardening
**Vulnerability:** Remote Code Execution (RCE) and Denial of Service (DoS) in `serialize-javascript` (<=7.0.4) used by `workbox-build` in PWA projects.
**Learning:** Standard `npm audit fix` with `--legacy-peer-deps` successfully resolves these transitive vulnerabilities by updating the nested dependencies in the lockfile without requiring manual `overrides` in `package.json` for this specific case.
**Prevention:** Regularly run `npm audit` and prefer surgical updates to transitive dependencies via `npm audit fix` or targeted `npm install` before resorting to broad `overrides`.
