## 2025-05-13 - [Dependency Security & Transitive Vulnerabilities]
**Vulnerability:** High-severity vulnerabilities in transitive dependencies: `serialize-javascript` (RCE/DoS), `fast-uri` (Path Traversal/Host Confusion), and `@babel/plugin-transform-modules-systemjs` (Arbitrary Code Execution).
**Learning:** Even if direct dependencies are up to date, their own dependencies (transitive) can harbor critical risks. Standard `npm audit fix` may fail due to peer dependency conflicts (e.g., Vite 8 vs PWA plugins).
**Prevention:** Use the `overrides` field in `package.json` to surgically update vulnerable transitive dependencies to secure versions without forcing breaking changes on the entire dependency tree. Always verify with `npm audit` and full build/lint cycles after such overrides.
