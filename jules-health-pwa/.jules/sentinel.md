## 2026-06-25 - [Transitive Dependency Hardening]
**Vulnerability:** Multiple high and moderate severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, postcss, js-yaml, @babel/core, brace-expansion).
**Learning:** Standard `npm audit fix` can be blocked by peer dependency conflicts (especially between Vite 8 and vite-plugin-pwa). Manual `overrides` in `package.json` provide a reliable way to enforce secure versions.
**Prevention:** Regularly audit dependencies and use `overrides` to surgically patch transitive vulnerabilities that aren't resolved by top-level package updates.
