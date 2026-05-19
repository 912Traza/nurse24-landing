# Sentinel's Journal - Critical Security Learnings

## 2025-05-14 - Dependency Vulnerability Remediation
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies, including RCE in `serialize-javascript`, path traversal in `fast-uri`, and arbitrary code generation in `@babel/plugin-transform-modules-systemjs`.
**Learning:** Standard templates and PWA plugins can pull in outdated transitive dependencies that are not always updated by simple package-level updates.
**Prevention:** Regularly run `npm audit` and use the `overrides` field in `package.json` to enforce secure versions of transitive dependencies when direct updates to parent packages are not available or feasible.
