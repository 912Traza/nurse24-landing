## 2026-06-08 - Transitive Dependency Hardening

**Vulnerability:** Multiple high-severity vulnerabilities were found in transitive dependencies, including RCE in `serialize-javascript`, path traversal in `fast-uri`, and arbitrary code generation in `@babel/plugin-transform-modules-systemjs`.

**Learning:** `npm audit fix` is often insufficient for PWA projects with complex peer dependency trees (like `vite-plugin-pwa` and `vite`). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking top-level compatibility.

**Prevention:** Regularly scan with `npm audit` and use the `overrides` field in `package.json` to proactively manage transitive risks that automated tools fail to resolve due to version constraints.
