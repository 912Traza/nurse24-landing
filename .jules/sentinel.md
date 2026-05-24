## 2025-05-24 - Targeted dependency overrides for security

**Vulnerability:** Multiple vulnerabilities (High severity RCE in `serialize-javascript`, Path Traversal in `fast-uri`, and Arbitrary Code Generation in `@babel/plugin-transform-modules-systemjs`).

**Learning:** Standard `npm audit fix` may fail or introduce breaking changes in complex stacks (like Vite 8 + PWA). Using the `overrides` field in `package.json` allows for surgical updates of transitive dependencies without forcing a full upgrade of top-level plugins that might have strict peer dependency requirements. Specifically, nesting `brace-expansion` under `glob` was necessary to avoid breaking ESLint components that required an older version of `brace-expansion` (1.x).

**Prevention:** Regularly run `npm audit` and prefer targeted `overrides` for transitive vulnerabilities. Always verify with `npm run lint` and `npm run build` after overriding dependencies to catch peer dependency or runtime issues early.
