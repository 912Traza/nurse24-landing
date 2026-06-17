## 2026-06-15 - Transitive Dependency Hardening
**Vulnerability:** Multiple high/critical vulnerabilities in transitive dependencies (RCE in `serialize-javascript`, path traversal in `fast-uri`, DoS in `brace-expansion`, and multiple issues in `react-router-dom`).
**Learning:** Standard `npm audit fix` is often blocked by complex peer dependency conflicts (e.g., between Vite 8 and `vite-plugin-pwa`). Manual `overrides` in `package.json` provide a surgical way to force secure versions without breaking the main build stack.
**Prevention:** Regularly monitor `npm audit` and use `overrides` for deep-seated transitive issues that direct dependency updates don't reach. Always verify PWA service worker builds when touching Babel versions, as Workbox 7 is strictly tied to Babel 7.
