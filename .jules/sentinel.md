# Sentinel Journal - Critical Security Learnings

This journal documents critical security learnings discovered during the protection of the Jules Health PWA codebase.

## 2026-06-07 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, Path Traversal, DoS) in transitive dependencies.
**Learning:** Manual `overrides` in `package.json` are more reliable than `npm audit fix` for forcing secure versions of transitive dependencies without breaking the project's dependency graph.
**Prevention:** Regularly audit dependencies and use surgical overrides for vulnerable transitive packages.
