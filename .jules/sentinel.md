## 2026-06-03 - Transitive Dependency Hardening
**Vulnerability:** Transitive dependencies (serialize-javascript, fast-uri, etc.) with high-severity vulnerabilities (RCE, DoS, Path Traversal) were identified via `npm audit`.
**Learning:** Even when top-level dependencies are up-to-date, their nested dependencies can harbor vulnerabilities that `npm audit fix` cannot always resolve automatically due to version conflicts or lock file pinning.
**Prevention:** Use the `overrides` field in `package.json` to surgically force secure versions of transitive dependencies without waiting for parent packages to update or performing risky major version upgrades across the entire stack.
