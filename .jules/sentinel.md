## 2025-05-15 - Dependency Vulnerabilities in PWA Stack
**Vulnerability:** Multiple vulnerabilities identified in transitive dependencies: RCE in `serialize-javascript` (<= 7.0.4), Path Traversal in `fast-uri` (<= 3.1.1), Arbitrary Code Execution in `@babel/plugin-transform-modules-systemjs` (7.12.0 - 7.29.0), and XSS in `postcss` (< 8.5.10).
**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between `vite-plugin-pwa` and `vite` 8. Direct `overrides` in `package.json` are necessary to force secure versions of transitive dependencies without breaking the PWA integration.
**Prevention:** Regularly audit dependencies and use the `overrides` field for surgical security patches in complex build stacks where major version jumps might cause regressions.
