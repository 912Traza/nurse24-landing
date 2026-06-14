## 2026-06-14 - Transitive Dependency Hardening with Peer Conflicts
**Vulnerability:** High-severity vulnerabilities in transitive dependencies: `serialize-javascript` (RCE/DoS), `fast-uri` (Path Traversal/Host Confusion), `@babel/plugin-transform-modules-systemjs` (Arbitrary code generation), and `brace-expansion` (DoS).
**Learning:** Standard `npm audit fix` failed due to an `ERESOLVE` peer dependency conflict between `vite-plugin-pwa@1.2.0` and `vite@8.0.8`. This prevented automated vulnerability patching.
**Prevention:** Use manual `overrides` in `package.json` to surgically force secure versions of transitive dependencies and apply changes using `npm install --legacy-peer-deps` to bypass known, non-breaking peer conflicts.
