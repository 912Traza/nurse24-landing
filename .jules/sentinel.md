## 2025-05-09 - Transitive dependency vulnerabilities
**Vulnerability:** Several high-severity vulnerabilities were found in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs) and a moderate one in postcss.
**Learning:** Even if a project doesn't directly use a library, its dependencies (like vite-plugin-pwa or vite) might, bringing in vulnerabilities. `npm audit` is essential for discovery.
**Prevention:** Use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when the parent packages haven't updated their requirements yet.
