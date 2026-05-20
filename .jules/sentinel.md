# Sentinel's Security Journal

Critical security learnings and patterns for Jules Health.

## 2026-05-20 - Transitive Dependency Vulnerabilities in Build Stack
**Vulnerability:** Multiple vulnerabilities in build-time and runtime dependencies: serialize-javascript (RCE/DoS), fast-uri (path traversal), @babel/plugin-transform-modules-systemjs (arbitrary code), and brace-expansion (DoS).
**Learning:** Standard 'npm audit fix' failed due to peer dependency conflicts between vite-plugin-pwa and vite 8. Manual overrides were required to force secure versions of transitive dependencies without breaking the primary build tools. Upgrading serialize-javascript to 7.x also requires Node.js 20.0.0+.
**Prevention:** Regularly audit dependencies and use 'overrides' in package.json to manage critical transitive vulnerabilities when automated tools fail due to dependency tree complexity.
