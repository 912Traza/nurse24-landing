## 2026-06-21 - [Transitive Dependency Hardening]
**Vulnerability:** Multiple high-severity vulnerabilities (RCE, Path Traversal, DoS) in transitive dependencies including `serialize-javascript`, `fast-uri`, and `postcss`.
**Learning:** Standard `npm audit fix` was blocked by peer dependency conflicts between Vite 8 and `vite-plugin-pwa`. Manual `overrides` in `package.json` were required to surgically update these packages without breaking core functionality.
**Prevention:** Regularly monitor `npm audit` and use the `overrides` field (or `resolutions` in yarn) to handle security patches that cannot be resolved through top-level package updates alone.
