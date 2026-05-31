## 2026-05-31 - Dependency Remediation via Overrides
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs, brace-expansion, and postcss).
**Learning:** In projects with complex PWA setups (vite-plugin-pwa), transitive dependencies often lag behind security patches. Standard 'npm audit fix' may fail due to peer dependency conflicts (e.g., between vite and vite-plugin-pwa).
**Prevention:** Use the 'overrides' field in 'package.json' for surgical updates of transitive vulnerabilities without breaking the build or requiring major version jumps of top-level packages.
