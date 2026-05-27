## 2025-05-15 - [Dependency Hardening via Overrides]
**Vulnerability:** Multiple high-priority vulnerabilities in transitive dependencies (serialize-javascript RCE, fast-uri Path Traversal).
**Learning:** Standard `npm audit fix` fails in this repository due to ERESOLVE peer dependency conflicts between `vite-plugin-pwa` and `vite` v8.
**Prevention:** Use the `overrides` field in `package.json` combined with `npm install --legacy-peer-deps` to surgically patch transitive vulnerabilities without triggering breaking peer dependency resolutions.
