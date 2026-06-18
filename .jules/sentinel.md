## 2026-06-15 - Transitive Dependency Hardening in Vite 8 Environments
**Vulnerability:** High-severity vulnerabilities (RCE, DoS) in transitive dependencies like `serialize-javascript`, `fast-uri`, and `react-router`.
**Learning:** Standard `npm audit fix` fails or becomes too aggressive in projects with strict peer dependency constraints (e.g., `vite-plugin-pwa` requiring Vite < 8 while the project uses Vite 8). Forced manual `overrides` in `package.json` are necessary to surgically patch vulnerabilities without breaking the build stack.
**Prevention:** Regularly audit dependencies and use the `overrides` field for precise version pinning of vulnerable sub-dependencies that aren't updated by top-level package maintainers.
