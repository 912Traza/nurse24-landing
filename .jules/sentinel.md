## 2025-05-15 - Transitive Dependency Hardening
**Vulnerability:** High-severity vulnerabilities (RCE, Path Traversal, DoS) in transitive dependencies including `serialize-javascript`, `fast-uri`, and `brace-expansion`.
**Learning:** Standard `npm audit fix` often fails in this repository due to complex peer dependency trees (e.g., between `vite-plugin-pwa` and `vite`). Manual `overrides` in `package.json` provide a reliable way to force secure versions of transitive dependencies without triggering breaking major version upgrades across the entire stack.
**Prevention:** Monitor `npm audit` reports specifically for transitive chains and utilize the `overrides` field for surgical remediation.
