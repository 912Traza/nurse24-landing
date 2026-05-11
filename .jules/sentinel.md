## 2025-05-22 - Surgical dependency patching in Vite/PWA environments
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs).
**Learning:** Standard `npm audit fix` can sometimes trigger major version upgrades of core build tools (like Rollup 2 to 4) when resolving transitive dependencies of PWA plugins, which risks breaking the build or production bundle behavior.
**Prevention:** Use the `overrides` field in `package.json` to target specific vulnerable transitive dependencies while maintaining the stability of the primary build toolchain.
