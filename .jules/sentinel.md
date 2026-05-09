## 2026-05-09 - Dependency Resolution Conflict in Vite 8 PWA
**Vulnerability:** Transitive dependencies with high-severity vulnerabilities (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs).
**Learning:** In projects with strict peer dependency requirements (like `vite-plugin-pwa` with `vite`), standard `npm audit fix` can fail. Using `overrides` in `package.json` combined with `npm install --legacy-peer-deps` allows for surgical security patching without forcing breaking upgrades of top-level plugins.
**Prevention:** Regularly audit dependencies and use the `overrides` field for transitive vulnerabilities that cannot be resolved through direct dependency updates due to version locks.
