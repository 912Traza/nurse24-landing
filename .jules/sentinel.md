## 2025-05-15 - Dependency Vulnerability Remediation
**Vulnerability:** Multiple high-severity vulnerabilities were found in transitive dependencies: `serialize-javascript` (RCE/DoS), `fast-uri` (path traversal), `@babel/plugin-transform-modules-systemjs` (arbitrary code), and `postcss` (XSS).
**Learning:** `npm audit fix` with `--legacy-peer-deps` was effective in updating these dependencies even when peer dependency conflicts (Vite 8 vs PWA/Tailwind plugins) initially blocked standard fixes.
**Prevention:** Regularly run `npm audit` and maintain a strict `overrides` or manual update policy for transitive dependencies that are not automatically bumped by top-level package updates.
