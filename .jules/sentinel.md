# Sentinel Journal

## 2025-05-20 - Initial Security Audit
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies including RCE in `serialize-javascript`, path traversal in `fast-uri`, and arbitrary code generation in `@babel/plugin-transform-modules-systemjs`.
**Learning:** Standard `npm audit fix` fails due to peer dependency conflicts between `vite-plugin-pwa` and `vite` 8. Manual `overrides` in `package.json` are necessary to force security patches for transitive dependencies without breaking the build.
**Prevention:** Regularly monitor `npm audit` and use targeted `overrides` for transitive vulnerabilities that are not automatically resolved by the package manager due to dependency graph constraints.
