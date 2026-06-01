# Sentinel Journal - Jules Health PWA

This journal records critical security learnings for the Jules Health PWA project.

## 2026-06-01 - Dependency Remediation Strategy
**Vulnerability:** Multiple transitive dependencies (serialize-javascript, fast-uri, @babel/plugin-transform-modules-systemjs, brace-expansion) had high and moderate severity vulnerabilities (RCE, Path Traversal, DoS).
**Learning:** In a modern Vite/React stack, many vulnerabilities come from deep transitive dependencies that aren't easily updated via top-level packages. Standard `npm audit fix` can fail due to complex peer dependency trees (like `vite-plugin-pwa` vs `vite`).
**Prevention:** Use the `overrides` field in `package.json` for surgical updates of transitive dependencies without forcing major version bumps of the entire stack.
