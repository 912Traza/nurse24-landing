## 2026-06-29 - Transitive Dependency Hardening
**Vulnerability:** Multiple high-severity vulnerabilities including RCE in react-router/serialize-javascript, path traversal in fast-uri, and XSS in postcss.
**Learning:** Standard 'npm audit fix' is blocked by peer dependency conflicts between Vite 8 and vite-plugin-pwa. Manual 'overrides' are necessary to force secure versions.
**Prevention:** Regularly scan with 'npm audit' and use 'overrides' for deep transitive remediation when direct updates are blocked by peer conflicts.
