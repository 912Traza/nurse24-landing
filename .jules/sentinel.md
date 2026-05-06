## 2025-05-14 - Dependency chain vulnerability in PWA build tools
**Vulnerability:** High-severity RCE and DoS vulnerabilities in `serialize-javascript` (transitive dependency of `workbox-build` via `@rollup/plugin-terser`).
**Learning:** React templates often pull in complex PWA build-time dependencies that can introduce high-severity vulnerabilities deep in the dependency tree. Standard `npm audit fix` might not always reach these or might suggest breaking changes to top-level plugins.
**Prevention:** Use npm `overrides` for surgical precision when fixing transitive vulnerabilities in build tools, ensuring the fix is applied without forcing unnecessary major version upgrades of the primary plugins. Always verify the required Node.js version for the upgraded dependency.
