# Sentinel Security Journal

## 2026-06-16 - Transitive Dependency Hardening & ESLint Conflicts
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies (`serialize-javascript`, `fast-uri`, `brace-expansion`).
**Learning:** Forcing a global override for `brace-expansion` to version 5.0.6 (to fix GHSA-jxxr-4gwj-5jf2) broke ESLint 9's configuration parser because some of its own dependencies (like `minimatch` 3.x) expect the older 1.x API.
**Prevention:** Use nested overrides in `package.json` (e.g., `"glob": { "brace-expansion": "5.0.6" }`) to target specific vulnerable paths without breaking tools that rely on incompatible versions of the same package.
