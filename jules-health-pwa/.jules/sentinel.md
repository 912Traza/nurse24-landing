## 2026-07-04 - Transitive Dependency Hardening and CSP Enhancement
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, Path Traversal) were present in transitive dependencies like `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** Even with top-level package updates, many vulnerabilities persist in deeply nested dependencies. Manual `overrides` in `package.json` provide a deterministic way to force secure versions when `npm audit fix` fails or is incomplete.
**Prevention:** Regularly audit transitive dependencies and use the `overrides` (npm) or `resolutions` (yarn) field to pin known-secure versions. Always include a CSP to mitigate risks from any remaining vulnerabilities.
