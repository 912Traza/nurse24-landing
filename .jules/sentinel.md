# Sentinel's Journal - Critical Security Learnings

## 2025-05-18 - Supply Chain Vulnerability Remediation
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies: `serialize-javascript` (RCE), `fast-uri` (Path Traversal), `@babel/plugin-transform-modules-systemjs` (Arbitrary Code), and `postcss` (XSS).
**Learning:** Modern PWA templates often pull in a deep tree of dependencies where vulnerabilities can persist in transitive packages even if top-level ones are updated.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when direct updates are not available or sufficient.
