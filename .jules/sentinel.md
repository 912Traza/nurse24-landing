
## 2026-05-14 - Securing Transitive Dependencies in Vite/PWA Projects
**Vulnerability:** High severity vulnerabilities in transitive dependencies (`serialize-javascript`, `fast-uri`, `@babel/plugin-transform-modules-systemjs`) and direct devDependency (`postcss`).
**Learning:** Standard `npm audit fix` can fail due to complex peer dependency trees in PWA/Vite 8 environments. Targeted use of the `overrides` field in `package.json` is the most reliable way to enforce secure versions of transitive dependencies without breaking top-level plugins.
**Prevention:** Regularly audit dependencies and use `overrides` for surgical patching of high-impact transitive vulnerabilities that aren't resolved by simple updates.
