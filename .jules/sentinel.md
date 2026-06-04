## 2026-06-03 - Transitive Dependency Hardening with Overrides
**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies: `serialize-javascript` (RCE/DoS), `fast-uri` (Path Traversal/Host Confusion), and `brace-expansion` (DoS).
**Learning:** Forcing a global override for `brace-expansion` to version 5.0.6 caused ESLint to break because its dependency `minimatch` (v3) expected `brace-expansion` v1.x (specifically, it expected the `expand` function which was removed/changed in v5).
**Prevention:** Use nested overrides in `package.json` to target specific dependency trees (e.g., `"glob": { "brace-expansion": "5.0.6" }`) instead of global overrides when version incompatibilities exist between different parts of the dependency graph.
