# Sentinel Security Journal

## 2025-05-22 - Transitive Vulnerability Mitigation in Vite PWA
**Vulnerability:** High severity RCE (CVE-2024-52562) and DoS (CVE-2024-52563) in `serialize-javascript`, a transitive dependency of `vite-plugin-pwa`.
**Learning:** In a Vite 8 PWA environment, some critical plugins depend on older transitive versions of Workbox and Rollup plugins that haven't all updated their deep dependencies. Standard `npm audit fix` can sometimes suggest breaking changes or fail to reach deep enough without updating the primary plugins to versions that might have peer dependency conflicts.
**Prevention:** Use the `overrides` (npm) field in `package.json` to surgically upgrade specific vulnerable transitive dependencies without forcing a full, potentially breaking, upgrade of the top-level plugins. Always document these overrides in `vite.config.js` to ensure future maintainers understand why a specific version is pinned.
