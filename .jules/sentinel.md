## 2026-06-09 - Transitive Dependency Hardening with Overrides

**Vulnerability:** Multiple high-severity vulnerabilities in transitive dependencies, including RCE in `serialize-javascript` and `react-router`, and path traversal in `fast-uri`.

**Learning:** Standard `npm audit fix` often fails in projects with complex peer dependency constraints (e.g., between Vite and PWA plugins). The `overrides` field in `package.json` provides a surgical way to force secure versions of transitive dependencies without breaking top-level package compatibility.

**Prevention:** Regularly scan for transitive vulnerabilities and maintain a curated list of `overrides` for critical libraries that are not updated by direct dependencies. Use `engines` to ensure a compatible Node.js environment for secure library versions.
